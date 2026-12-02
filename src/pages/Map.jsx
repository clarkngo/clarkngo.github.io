import { useMemo, useRef, useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { buildGraph, sections } from '../data/graph';
import styles from './Map.module.css';

const MIN_ZOOM = 0.4;
const MAX_ZOOM = 3;

const hrefFor = (n) => (n.to ? `#${n.to}` : n.href);

const MapPage = () => {
  const { nodes, links } = useMemo(() => buildGraph(), []);
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const [focus, setFocus] = useState(null);     // section id
  const [active, setActive] = useState(null);   // project node id (hover / keyboard focus)
  const svgRef = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);

  // Frame the whole map once, based on the actual layout bounds.
  const bounds = useMemo(() => {
    const xs = nodes.map((n) => n.x), ys = nodes.map((n) => n.y);
    const pad = 90;
    return {
      x: Math.min(...xs) - pad, y: Math.min(...ys) - pad,
      w: Math.max(...xs) - Math.min(...xs) + pad * 2, h: Math.max(...ys) - Math.min(...ys) + pad * 2,
    };
  }, [nodes]);

  const zoomBy = useCallback((factor) => {
    setView((v) => ({ ...v, k: Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v.k * factor)) }));
  }, []);

  const focusSection = useCallback((id) => {
    if (!id || id === focus) { setFocus(null); setView({ x: 0, y: 0, k: 1 }); return; }
    const hub = byId.get(`hub:${id}`);
    const cx = bounds.x + bounds.w / 2, cy = bounds.y + bounds.h / 2;
    setFocus(id);
    setView({ x: (cx - hub.x) * 1.8, y: (cy - hub.y) * 1.8, k: 1.8 });
  }, [focus, byId, bounds]);

  // Wheel zoom (non-passive so the page doesn't scroll underneath).
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return undefined;
    const onWheel = (e) => { e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12); };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomBy]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setFocus(null); setView({ x: 0, y: 0, k: 1 }); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scale = () => {
    const r = svgRef.current.getBoundingClientRect();
    return Math.max(bounds.w / r.width, bounds.h / r.height);
  };
  const onPointerDown = (e) => {
    if (e.target.closest('a')) return;
    drag.current = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y, s: scale() };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    setView((v) => ({ ...v, x: d.vx + (e.clientX - d.sx) * d.s, y: d.vy + (e.clientY - d.sy) * d.s }));
  };
  const onPointerUp = () => { drag.current = null; setDragging(false); };

  const activeNode = active ? byId.get(active) : null;
  const activeSection = activeNode ? sections.find((s) => s.id === activeNode.section) : null;
  const dimmed = (n) => focus && n.section && n.section !== focus;
  const showLabel = (n) => active === n.id || (focus ? focus === n.section : n.featured || view.k >= 1.5);
  const projectCount = nodes.filter((n) => n.kind === 'project').length;

  const cx = bounds.x + bounds.w / 2, cy = bounds.y + bounds.h / 2;
  const transform = `translate(${cx + view.x}px, ${cy + view.y}px) scale(${view.k}) translate(${-cx}px, ${-cy}px)`;

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <div>
          <h1 className={styles.title}>The Map</h1>
          <p className={styles.sub}>
            {projectCount} projects in {sections.length} realms. Hover a star, click to open it. Drag to pan, scroll to zoom.
          </p>
        </div>
        <Link to="/" className={styles.listLink}>← Back to the list</Link>
      </header>

      <nav className={styles.legend} aria-label="Realms">
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`${styles.chip} ${focus === s.id ? styles.chipOn : ''}`}
            style={{ '--c': s.color }}
            onClick={() => focusSection(s.id)}
            aria-pressed={focus === s.id}
          >
            <span className={styles.dot} />{s.label}
          </button>
        ))}
      </nav>

      <div className={styles.stage}>
        <svg
          ref={svgRef}
          className={styles.svg}
          viewBox={`${bounds.x} ${bounds.y} ${bounds.w} ${bounds.h}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          role="group"
          aria-label="Project map"
        >
          <defs>
            <radialGradient id="mapCore">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="45%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#6a11cb" />
            </radialGradient>
            <filter id="mapGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="5" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          <g style={{ transform }} className={`${styles.world} ${dragging ? styles.dragging : ''}`}>
            {links.map((l) => {
              const a = byId.get(l.source), b = byId.get(l.target);
              const sec = b.section || a.section;
              const lit = active && (l.target === active || l.source === active);
              return (
                <line
                  key={`${l.source}-${l.target}`}
                  x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                  className={`${styles.link} ${styles[l.kind]} ${lit ? styles.linkLit : ''}`}
                  style={{ '--c': sections.find((s) => s.id === sec)?.color, opacity: focus && sec !== focus ? 0.08 : undefined }}
                />
              );
            })}

            {nodes.filter((n) => n.kind === 'hub').map((n) => (
              <g
                key={n.id}
                className={`${styles.hub} ${dimmed(n) ? styles.dim : ''}`}
                transform={`translate(${n.x} ${n.y})`}
                style={{ '--c': n.color }}
                onClick={() => focusSection(n.section)}
                role="button"
                tabIndex={0}
                aria-label={`Focus ${n.label}`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); focusSection(n.section); } }}
              >
                <circle r={n.r + 10} className={styles.hubHalo} />
                <circle r={n.r} className={styles.hubCore} filter="url(#mapGlow)" />
                <text y={n.r + 26} className={styles.hubLabel}>{n.label}</text>
              </g>
            ))}

            {nodes.filter((n) => n.kind === 'project').map((n, i) => (
              <a
                key={n.id}
                href={hrefFor(n)}
                {...(n.href ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`${styles.star} ${dimmed(n) ? styles.dim : ''} ${active === n.id ? styles.starOn : ''}`}
                style={{ '--c': n.color, '--d': `${(i % 7) * 0.6}s` }}
                onMouseEnter={() => setActive(n.id)}
                onMouseLeave={() => setActive((a) => (a === n.id ? null : a))}
                onFocus={() => setActive(n.id)}
                onBlur={() => setActive((a) => (a === n.id ? null : a))}
                aria-label={`${n.label}: ${n.desc}`}
              >
                <g transform={`translate(${n.x} ${n.y})`}>
                  <circle r={n.r * 2.4} className={styles.starHalo} />
                  <circle r={n.r} className={styles.starCore} />
                  {showLabel(n) && <text y={n.r + 16} className={styles.starLabel}>{n.label}</text>}
                </g>
              </a>
            ))}

            <g className={styles.center} onClick={() => focusSection(null)}>
              <circle r={44} className={styles.centerHalo} />
              <circle r={30} fill="url(#mapCore)" filter="url(#mapGlow)" />
              <text y={5} className={styles.centerLabel}>Clark</text>
            </g>
          </g>
        </svg>

        <div className={styles.controls}>
          <button type="button" onClick={() => zoomBy(1.25)} aria-label="Zoom in">+</button>
          <button type="button" onClick={() => zoomBy(0.8)} aria-label="Zoom out">−</button>
          <button type="button" onClick={() => focusSection(null)} aria-label="Reset view">⟲</button>
        </div>

      </div>

      <aside className={`${styles.card} ${activeNode ? styles.cardOn : ''}`} aria-live="polite">
        {activeNode ? (
          <>
            <span className={styles.cardRealm} style={{ '--c': activeSection.color }}>{activeSection.label}</span>
            <h2 className={styles.cardTitle}>{activeNode.label}</h2>
            <p className={styles.cardDesc}>{activeNode.desc}</p>
            <span className={styles.cardCta}>{activeNode.cta || 'Open'} {activeNode.href ? '↗' : '→'}</span>
          </>
        ) : (
          <p className={styles.cardHint}>Hover or tab to a star to see what it is. Click a realm to fly to it; Esc to zoom back out.</p>
        )}
      </aside>
    </div>
  );
};

export default MapPage;
