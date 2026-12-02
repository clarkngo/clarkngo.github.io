import {
  featuredProjects, aiToolsProjects, systemsProjects, learningProjects, writingProjects, hobbyProjects, spotlightMeta,
} from './projects';

/* The Map page is built entirely from src/data/projects.js: every section becomes a cluster
   ("realm") and every card becomes a star orbiting it. A new card shows up here on its own.
   Optional: give a project `related: ['Other Title', ...]` to draw a faint link between them. */

export const sections = [
  { id: 'featured', label: 'Featured',              color: '#fbbf24', items: featuredProjects },
  { id: 'spotlight', label: 'Spotlight',            color: '#f472b6', items: Object.values(spotlightMeta) },
  { id: 'ai',       label: 'AI & Tools',            color: '#c084fc', items: aiToolsProjects },
  { id: 'systems',  label: 'Systems & Engineering', color: '#38bdf8', items: systemsProjects },
  { id: 'training', label: 'Courses & Training',    color: '#34d399', items: learningProjects },
  { id: 'writing',  label: 'Writing & Content',     color: '#fb923c', items: writingProjects },
  { id: 'hobbies',  label: 'Hobbies & Interests',   color: '#f87171', items: hobbyProjects },
];

const keyOf = (item) => (item.to || item.href).replace(/\/$/, '').toLowerCase();

/* Builds nodes and links, then relaxes them with a small force simulation so clusters don't
   overlap. Deterministic (no randomness), so the map looks the same on every visit. */
export function buildGraph() {
  const nodes = [{ id: 'center', kind: 'center', label: 'Clark', x: 0, y: 0, r: 30, fixed: true }];
  const links = [];
  const seen = new Set();
  const hubRadius = 360;

  sections.forEach((s, si) => {
    const angle = (si / sections.length) * Math.PI * 2 - Math.PI / 2;
    const hub = {
      id: `hub:${s.id}`, kind: 'hub', section: s.id, label: s.label, color: s.color,
      x: Math.cos(angle) * hubRadius, y: Math.sin(angle) * hubRadius, r: 18, angle,
    };
    nodes.push(hub);
    links.push({ source: 'center', target: hub.id, kind: 'spine', length: hubRadius });

    const items = s.items.filter((item) => {
      const k = keyOf(item);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    items.forEach((item, i) => {
      // Fan the cluster outward, away from the center.
      const spread = Math.min(Math.PI * 1.1, 0.32 * items.length);
      const a = angle + (items.length === 1 ? 0 : (i / (items.length - 1) - 0.5) * spread);
      const dist = 125 + (i % 2) * 65;
      nodes.push({
        id: `p:${keyOf(item)}`, kind: 'project', section: s.id, color: s.color,
        label: item.title, desc: item.desc, href: item.href, to: item.to, cta: item.cta,
        featured: s.id === 'featured', related: item.related,
        x: hub.x + Math.cos(a) * dist, y: hub.y + Math.sin(a) * dist,
        r: s.id === 'featured' ? 13 : 8,
      });
      links.push({ source: hub.id, target: `p:${keyOf(item)}`, kind: 'orbit', length: 125 });
    });
  });

  const byTitle = new Map(nodes.filter((n) => n.kind === 'project').map((n) => [n.label, n]));
  nodes.forEach((n) => (n.related || []).forEach((t) => {
    const other = byTitle.get(t);
    if (other) links.push({ source: n.id, target: other.id, kind: 'related', length: 200 });
  }));

  relax(nodes, links);
  return { nodes, links };
}

function relax(nodes, links, ticks = 320) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  for (let t = 0; t < ticks; t++) {
    const alpha = 1 - t / ticks;
    // Springs
    for (const l of links) {
      const a = byId.get(l.source), b = byId.get(l.target);
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1;
      const k = (l.kind === 'related' ? 0.005 : 0.04) * (d - l.length) / d * alpha;
      if (!a.fixed) { a.x += dx * k; a.y += dy * k; }
      if (!b.fixed) { b.x -= dx * k; b.y -= dy * k; }
    }
    // Repulsion plus hard collision
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        // Short-range only: nearby nodes spread out, far ones don't push the whole map apart.
        const range = 150;
        let push = d < range ? ((range - d) / d) * 0.02 * alpha : 0;
        const minD = a.r + b.r + 34;
        if (d < minD) push += ((minD - d) / d) * 0.5;
        const px = dx * push, py = dy * push;
        if (!a.fixed) { a.x -= px; a.y -= py; }
        if (!b.fixed) { b.x += px; b.y += py; }
      }
    }
  }
}
