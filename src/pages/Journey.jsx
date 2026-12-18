import { useMemo, useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { journey, lanes, statuses, eras, linkFor, totalRepos, aiFluency } from '../data/journey';
import styles from './Journey.module.css';

/* Layout: x is time (months, widened where a month is busy), y is the lane. Inside a lane,
   labels are packed into as many rows as they need so nothing overlaps. */
const GUTTER = 176;     // room for the sticky lane labels
const AXIS_H = 62;
const ROW_H = 24;
const LANE_PAD = 9;
const STEP = 96;        // spacing between nodes of one lane in the same month
const CHAR_W = 6.6;

const statusById = Object.fromEntries(statuses.map((s) => [s.id, s]));
const laneById = Object.fromEntries(lanes.map((l) => [l.id, l]));
const monthOf = (d) => d.slice(0, 7);
const fmtDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

function monthsBetween(a, b) {
  const out = [];
  let [y, m] = a.split('-').map(Number);
  const [ey, em] = b.split('-').map(Number);
  while (y < ey || (y === ey && m <= em)) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1; if (m > 12) { m = 1; y += 1; }
  }
  return out;
}

function buildLayout() {
  const nodes = [...journey].sort((a, b) => a.date.localeCompare(b.date));
  const months = monthsBetween(eras[0].from, eras[eras.length - 1].to);

  // Busiest lane per month decides how wide that month is.
  const perLaneMonth = new Map();
  nodes.forEach((n) => {
    const k = `${n.lane}|${monthOf(n.date)}`;
    perLaneMonth.set(k, (perLaneMonth.get(k) || 0) + 1);
  });
  const monthX = new Map();
  const monthW = new Map();
  let x = GUTTER;
  months.forEach((m) => {
    const busiest = Math.max(0, ...lanes.map((l) => perLaneMonth.get(`${l.id}|${m}`) || 0));
    const w = busiest ? 30 + STEP * busiest : (m < '2025' ? 9 : 18);
    monthX.set(m, x); monthW.set(m, w);
    x += w;
  });
  const width = x + 220;

  // x per node
  const seenInLaneMonth = new Map();
  const placed = nodes.map((n) => {
    const k = `${n.lane}|${monthOf(n.date)}`;
    const i = seenInLaneMonth.get(k) || 0;
    seenInLaneMonth.set(k, i + 1);
    const labelW = n.title.length * CHAR_W + 8;
    return { ...n, x: monthX.get(monthOf(n.date)) + 18 + i * STEP, labelW };
  });

  // Pack rows per lane, then stack lanes.
  let top = AXIS_H;
  const laneBoxes = lanes.map((lane) => {
    const rows = [];
    placed.filter((n) => n.lane === lane.id).forEach((n) => {
      let r = rows.findIndex((end) => end + 14 <= n.x - 8);
      if (r === -1) { r = rows.length; rows.push(0); }
      rows[r] = n.x + 12 + n.labelW;
      n.row = r;
    });
    const h = Math.max(1, rows.length) * ROW_H + LANE_PAD * 2;
    const box = { ...lane, top, h };
    placed.filter((n) => n.lane === lane.id).forEach((n) => { n.y = top + LANE_PAD + n.row * ROW_H + ROW_H / 2; });
    top += h;
    return box;
  });

  const byId = new Map(placed.map((n) => [n.id, n]));
  const children = new Map();
  const edges = [];
  placed.forEach((n) => (n.from || []).forEach((f) => {
    if (!byId.has(f)) return;
    edges.push({ from: f, to: n.id });
    children.set(f, [...(children.get(f) || []), n.id]);
  }));

  const eraBoxes = eras.map((e) => {
    const x0 = monthX.get(e.from);
    const x1 = monthX.get(e.to) + monthW.get(e.to);
    return { ...e, x: x0, w: x1 - x0 };
  });
  const eraStarts = new Set(eras.map((e) => e.from));
  const years = months.filter((m) => m.endsWith('-01') && !eraStarts.has(m)).map((m) => ({ m, x: monthX.get(m), y: m.slice(0, 4) }));

  return { nodes: placed, byId, edges, children, laneBoxes, eraBoxes, years, width, height: top + 24 };
}

function lineageOf(id, byId, children) {
  const set = new Set([id]);
  const up = [id];
  while (up.length) (byId.get(up.pop()).from || []).forEach((f) => { if (byId.has(f) && !set.has(f)) { set.add(f); up.push(f); } });
  const down = [id];
  while (down.length) (children.get(down.pop()) || []).forEach((c) => { if (!set.has(c)) { set.add(c); down.push(c); } });
  return set;
}

const NodeMark = ({ status }) => {
  const c = statusById[status].color;
  switch (status) {
    case 'growing': return <><circle r={11} fill="none" stroke={c} strokeOpacity={0.45} strokeWidth={1.5} /><circle r={6.5} fill={c} /></>;
    case 'spawned': return <><circle r={11} fill="none" stroke={c} strokeWidth={1.5} strokeDasharray="2.5 3" /><circle r={6.5} fill={c} /></>;
    case 'pivoted': return <rect x={-6.5} y={-6.5} width={13} height={13} rx={2} fill={c} transform="rotate(45)" />;
    case 'parked':  return <circle r={5.5} fill="#0d1224" stroke={c} strokeWidth={2} />;
    case 'reps':    return <circle r={4.5} fill={c} />;
    case 'new':     return <><circle r={7} fill="none" stroke={c} className={styles.pulse} /><circle r={6} fill={c} /></>;
    default:        return <circle r={6} fill={c} />;
  }
};

const Journey = () => {
  const layout = useMemo(buildLayout, []);
  const { nodes, byId, edges, children, laneBoxes, eraBoxes, years, width, height } = layout;

  const [selected, setSelected] = useState(null);
  const [hover, setHover] = useState(null);
  const [filter, setFilter] = useState(null);
  const [playing, setPlaying] = useState(false);
  const stageRef = useRef(null);
  const drag = useRef(null);

  const focusId = hover || selected;
  const lineage = useMemo(() => (focusId ? lineageOf(focusId, byId, children) : null), [focusId, byId, children]);
  const shown = selected ? byId.get(selected) : hover ? byId.get(hover) : null;

  const counts = useMemo(() => {
    const c = {};
    journey.forEach((n) => { c[n.status] = (c[n.status] || 0) + 1; });
    return c;
  }, []);

  const scrollToX = useCallback((x, smooth = true) => {
    const el = stageRef.current;
    if (!el) return;
    el.scrollTo({ left: Math.max(0, x - el.clientWidth / 2), behavior: smooth ? 'smooth' : 'auto' });
  }, []);

  const select = useCallback((id, { scroll = false } = {}) => {
    setPlaying(false);
    setSelected((cur) => (cur === id && !scroll ? null : id));
    if (scroll && id) {
      scrollToX(byId.get(id).x + 60);
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [byId, scrollToX]);

  // "Play the journey": a slow scroll from 2018 to today. Any interaction stops it.
  useEffect(() => {
    if (!playing) return undefined;
    const el = stageRef.current;
    if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) el.scrollLeft = 0;
    let raf;
    let last = performance.now();
    const tick = (t) => {
      el.scrollLeft += (t - last) * 0.32;
      last = t;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) { setPlaying(false); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const stop = () => setPlaying(false);
    el.addEventListener('wheel', stop, { passive: true });
    el.addEventListener('touchstart', stop, { passive: true });
    return () => { cancelAnimationFrame(raf); el.removeEventListener('wheel', stop); el.removeEventListener('touchstart', stop); };
  }, [playing]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setSelected(null); setFilter(null); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Mouse drag to pan (touch and trackpads scroll natively).
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('[data-node]')) return;
    setPlaying(false);
    drag.current = { x: e.clientX, left: stageRef.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    if (Math.abs(e.clientX - d.x) > 3) d.moved = true;
    stageRef.current.scrollLeft = d.left - (e.clientX - d.x);
  };
  const onPointerUp = () => {
    if (drag.current && !drag.current.moved) setSelected(null);
    drag.current = null;
  };

  const isDim = (id, status) => (lineage ? !lineage.has(id) : filter ? status !== filter : false);
  const edgeLit = (ed) => lineage && lineage.has(ed.from) && lineage.has(ed.to);

  const growing = counts.growing || 0;
  const firstYear = eras[0].from.slice(0, 4);

  const examples = [
    { status: 'growing', title: 'Some grew up', ids: ['playground', 'sdft', 'courses'],
      text: 'A handful became the things people actually ask about. None of them looked like much on day one.' },
    { status: 'spawned', title: 'Some spawned new apps', ids: ['scripted-ot', 'physical-ai', 'agent-exp'],
      text: 'ScriptedOT led to ScriptedAI, a maritime branch and a game. Four one-day agent repos set up everything agentic after them.' },
    { status: 'pivoted', title: 'Some pivoted or merged', ids: ['maritime-splinters', 'rag-mlops', 'wildrift'],
      text: 'Four maritime repos became one site in a week. A 2024 RAG experiment came back twice, better each time.' },
    { status: 'parked', title: 'Some just stopped', ids: ['clubapp', 'rift-retail', 'gidp-core'],
      text: 'And that is fine. A stopped project still taught something, and it usually shows up again inside the next one.' },
  ];

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.kicker}>How did you build all this?</p>
        <h1 className={styles.title}>Start building.</h1>
        <p className={styles.lede}>
          That is my answer every time. Here is what it looks like from the inside: {totalRepos} public repos
          since {firstYear}, and the {journey.length} that tell the story. Some grew up, some spawned new apps,
          some pivoted, and a lot of them just stopped. Every one of them taught me something for the next.
        </p>
        <div className={styles.stats}>
          <div><strong>{totalRepos}</strong><span>repos since {firstYear}</span></div>
          <div><strong>{new Date().getFullYear() - Number(firstYear) + 1}</strong><span>years of building</span></div>
          <div><strong>{growing}</strong><span>still growing</span></div>
          <div><strong>{counts.parked || 0}</strong><span>stopped, on purpose or not</span></div>
        </div>
      </header>

      <section className={styles.graphSection} aria-label="Build history graph">
        <div className={styles.toolbar}>
          <div className={styles.eraNav} role="group" aria-label="Jump to a year">
            {eraBoxes.map((e) => (
              <button key={e.id} type="button" className={styles.eraChip} onClick={() => { setPlaying(false); scrollToX(e.x + Math.min(e.w, 900) / 2 - 40); }}>
                {e.label}
              </button>
            ))}
          </div>
          <button type="button" className={`${styles.play} ${playing ? styles.playOn : ''}`} onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>
            {playing ? '❚❚ Pause' : '▶ Play the journey'}
          </button>
        </div>

        <div className={styles.legend} role="group" aria-label="Filter by outcome">
          {statuses.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`${styles.chip} ${filter === s.id ? styles.chipOn : ''}`}
              style={{ '--c': s.color }}
              onClick={() => { setSelected(null); setFilter((f) => (f === s.id ? null : s.id)); }}
              aria-pressed={filter === s.id}
              title={s.blurb}
            >
              <svg width="22" height="22" viewBox="-11 -11 22 22" aria-hidden="true"><NodeMark status={s.id} /></svg>
              {s.label}<span className={styles.count}>{counts[s.id] || 0}</span>
            </button>
          ))}
        </div>

        <div className={styles.frame}>
          <div className={styles.laneLabels} style={{ height }} aria-hidden="true">
            {laneBoxes.map((l) => (
              <div key={l.id} className={styles.laneLabel} style={{ top: l.top, height: l.h }}>{l.label}</div>
            ))}
          </div>

          <div
            ref={stageRef}
            className={styles.stage}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={() => { drag.current = null; }}
          >
            <svg width={width} height={height} className={styles.svg} role="group" aria-label="Projects over time">
              {/* eras */}
              {eraBoxes.map((e, i) => (
                <g key={e.id}>
                  <rect x={e.x} y={0} width={e.w} height={height} className={i % 2 ? styles.eraOdd : styles.eraEven} />
                  <text x={e.x + 10} y={22} className={styles.eraYear}>{e.label}</text>
                  {e.w > 180 && <text x={e.x + 10} y={40} className={styles.eraTitle}>{e.title}</text>}
                </g>
              ))}
              {/* lanes */}
              {laneBoxes.map((l, i) => (
                <g key={l.id}>
                  {i > 0 && <line x1={0} x2={width} y1={l.top} y2={l.top} className={styles.laneRule} />}
                </g>
              ))}
              {years.map((y) => (
                <g key={y.m}>
                  <line x1={y.x} x2={y.x} y1={44} y2={height} className={styles.yearRule} />
                  <text x={y.x + 4} y={54} className={styles.yearTick}>{y.y}</text>
                </g>
              ))}

              {/* lineage */}
              {edges.map((ed) => {
                const a = byId.get(ed.from), b = byId.get(ed.to);
                const mx = (a.x + b.x) / 2;
                const lit = edgeLit(ed);
                return (
                  <path
                    key={`${ed.from}>${ed.to}`}
                    d={`M${a.x},${a.y} C${Math.max(mx, a.x + 40)},${a.y} ${Math.min(mx, b.x - 40)},${b.y} ${b.x},${b.y}`}
                    className={`${styles.edge} ${lit ? styles.edgeLit : ''} ${(lineage && !lit) || (filter && !lineage) ? styles.edgeDim : ''}`}
                    style={{ '--c': statusById[b.status].color }}
                  />
                );
              })}

              {/* nodes */}
              {nodes.map((n) => {
                const dim = isDim(n.id, n.status);
                const on = n.id === focusId;
                return (
                  <g
                    key={n.id}
                    data-node
                    transform={`translate(${n.x} ${n.y})`}
                    className={`${styles.node} ${dim ? styles.dim : ''} ${on ? styles.nodeOn : ''}`}
                    onMouseEnter={() => setHover(n.id)}
                    onMouseLeave={() => setHover((h) => (h === n.id ? null : h))}
                    onClick={() => select(n.id)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(n.id); } }}
                    onFocus={() => setHover(n.id)}
                    onBlur={() => setHover((h) => (h === n.id ? null : h))}
                    role="button"
                    tabIndex={0}
                    aria-label={`${n.title}, ${fmtDate(n.date)}, ${statusById[n.status].label}`}
                  >
                    <rect x={-12} y={-12} width={n.labelW + 28} height={24} rx={12} className={styles.hit} />
                    <NodeMark status={n.status} />
                    <text x={13} y={4} className={styles.label}>{n.title}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
        <p className={styles.hint}>Drag or scroll sideways to travel through time. Hover or tap a node to trace where it came from and what it led to.</p>

        <aside className={`${styles.panel} ${shown ? styles.panelOn : ''}`} aria-live="polite">
          {shown ? (
            <>
              <div className={styles.panelMeta}>
                <span className={styles.pill} style={{ '--c': statusById[shown.status].color }}>{statusById[shown.status].label}</span>
                <span>{fmtDate(shown.date)}</span>
                <span>·</span>
                <span>{laneById[shown.lane].label}</span>
              </div>
              <h2 className={styles.panelTitle}>{shown.title}</h2>
              <p className={styles.panelNote}>{shown.note}</p>
              <div className={styles.panelLinks}>
                {(shown.from || []).length > 0 && (
                  <div>
                    <span className={styles.panelLabel}>Grew out of</span>
                    {shown.from.map((f) => (
                      <button key={f} type="button" className={styles.rel} onClick={() => select(f, { scroll: true })}>← {byId.get(f).title}</button>
                    ))}
                  </div>
                )}
                {(children.get(shown.id) || []).length > 0 && (
                  <div>
                    <span className={styles.panelLabel}>Led to</span>
                    {children.get(shown.id).map((c) => (
                      <button key={c} type="button" className={styles.rel} onClick={() => select(c, { scroll: true })}>{byId.get(c).title} →</button>
                    ))}
                  </div>
                )}
              </div>
              <a
                className={styles.open}
                href={linkFor(shown)}
                {...(linkFor(shown).startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {shown.href ? 'Open it' : 'See the repo'} {linkFor(shown).startsWith('#') ? '→' : '↗'}
              </a>
            </>
          ) : (
            <p className={styles.panelHint}>
              Pick any node. The path lights up back to what it grew out of and forward to everything it led to.
              Try <button type="button" className={styles.inlineBtn} onClick={() => select('first-repos', { scroll: true })}>First repos</button> or
              {' '}<button type="button" className={styles.inlineBtn} onClick={() => select('sdft', { scroll: true })}>System Design Field Training</button>.
            </p>
          )}
        </aside>
      </section>

      <section className={styles.chapters} aria-labelledby="chapters-h">
        <h2 id="chapters-h" className={styles.h2}>Nine years, six chapters</h2>
        <ol className={styles.eraList}>
          {eraBoxes.map((e) => {
            const n = journey.filter((p) => p.date.slice(0, 7) >= e.from && p.date.slice(0, 7) <= e.to).length;
            return (
              <li key={e.id}>
                <button type="button" className={styles.eraCard} onClick={() => { scrollToX(e.x + Math.min(e.w, 900) / 2 - 40); stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>
                  <span className={styles.eraCardYear}>{e.label}</span>
                  <span className={styles.eraCardTitle}>{e.title}</span>
                  <span className={styles.eraCardText}>{e.text}</span>
                  <span className={styles.eraCardCount}>{n} on the map →</span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <section className={styles.patterns} aria-labelledby="patterns-h">
        <h2 id="patterns-h" className={styles.h2}>What happens when you just start</h2>
        <div className={styles.patternGrid}>
          {examples.map((ex) => (
            <article key={ex.status} className={styles.pattern} style={{ '--c': statusById[ex.status].color }}>
              <svg width="28" height="28" viewBox="-14 -14 28 28" aria-hidden="true"><NodeMark status={ex.status} /></svg>
              <h3>{ex.title}</h3>
              <p>{ex.text}</p>
              <div className={styles.exampleRow}>
                {ex.ids.map((id) => (
                  <button key={id} type="button" className={styles.rel} onClick={() => select(id, { scroll: true })}>{byId.get(id).title}</button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.fluency} aria-labelledby="fluency-h">
        <h2 id="fluency-h" className={styles.h2}>Building with AI: the 4Ds</h2>
        <p className={styles.fluencyLede}>
          Many of the recent nodes, this page included, were built with AI. The AI Fluency Framework names four competencies that
          make that work. Here is each one, shown through how this page was made.
        </p>
        <div className={styles.fluencyGrid}>
          {aiFluency.map((d) => (
            <article key={d.id} className={styles.fluencyCard}>
              <span className={styles.fluencyD} aria-hidden="true">D</span>
              <h3>{d.name}</h3>
              <p className={styles.fluencyMeans}>{d.means}</p>
              <p className={styles.fluencyHere}><span>On this page</span>{d.here}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <h2 className={styles.closingTitle}>So, how did I build all this?</h2>
        <p>
          I did not plan this map. I started one small thing, finished it, and started the next.
          Pick something you would use this week, make the repo today, and ship an ugly first version.
          Then let it grow, branch, pivot or stop. Every outcome counts.
        </p>
        <div className={styles.ctas}>
          <a className={styles.ctaMain} href="https://clarkngo.github.io/playground/" target="_blank" rel="noopener noreferrer">Open the Playground ↗</a>
          <Link className={styles.ctaAlt} to="/map">See every project on the Map →</Link>
        </div>
      </section>
    </div>
  );
};

export default Journey;
