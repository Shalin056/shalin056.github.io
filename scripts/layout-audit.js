// Paste into the browser console on the running site. Loads the page at many
// screen sizes, uses the demos, and reports overflow, clipped, overlapping or tiny text.
async function layoutAudit(sizes) {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const run = async ([w, h]) => {
    const f = document.createElement('iframe');
    f.src = location.pathname + '?audit';
    f.style.cssText = `position:fixed;z-index:99;left:0;top:0;border:0;width:${w}px;height:${h}px;transform-origin:0 0;transform:scale(${Math.min(1, innerWidth / w, innerHeight / h) * 0.9})`;
    document.body.append(f);
    await new Promise((r) => (f.onload = r));
    const d = f.contentDocument, v = f.contentWindow, $$ = (s) => [...d.querySelectorAll(s)];
    d.documentElement.style.scrollBehavior = 'auto';
    for (const s of ['#laytime', '#stocks', '#films', '#datasets', '#work']) { d.querySelector(s).scrollIntoView(); await wait(250); }
    for (let i = 0; i < 40 && (!d.querySelector('.recs') || d.querySelector('astro-island[ssr]')); i++) await wait(100);
    const issues = new Set();
    const audit = (state) => {
      v.scrollTo(0, 0);
      const W = d.documentElement.clientWidth;
      if (d.documentElement.scrollWidth > W || d.body.scrollWidth > W) issues.add(`${state}: page scrolls sideways`);
      const boxes = [];
      const walk = d.createTreeWalker(d.body, 4);
      while (walk.nextNode()) {
        const n = walk.currentNode, e = n.parentElement;
        if (!n.data.trim() || e.closest('script,style,.sr,.skip,[hidden],astro-island>template')) continue;
        const cs = v.getComputedStyle(e);
        if (cs.visibility === 'hidden') continue;
        const range = d.createRange(); range.selectNodeContents(n);
        const label = n.data.trim().slice(0, 28);
        const svg = e.ownerSVGElement;
        const size = parseFloat(cs.fontSize) * (svg ? svg.getBoundingClientRect().width / svg.viewBox.baseVal.width : 1);
        if (size < 11.5) issues.add(`${state}: tiny ${size.toFixed(1)}px "${label}"`);
        const box = e.closest('button,.btn,.verdict,.top,.up,.down');
        for (const r of range.getClientRects()) {
          if (r.width < 1) continue;
          if (r.left < -1 || r.right > W + 1) issues.add(`${state}: off screen "${label}"`);
          if (box) { const b = box.getBoundingClientRect(); if (r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 3 || r.bottom > b.bottom + 3) issues.add(`${state}: spills out of ${box.className || box.tagName} "${label}"`); }
          boxes.push({ n, label, l: r.left, r: r.right, t: r.top + r.height * 0.18, b: r.bottom - r.height * 0.18 });
        }
      }
      boxes.sort((a, b) => a.t - b.t);
      boxes.forEach((a, i) => { for (let j = i + 1; j < boxes.length && boxes[j].t < a.b; j++) { const b = boxes[j]; if (a.n !== b.n && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 2 && Math.min(a.b, b.b) - b.t > 2) issues.add(`${state}: overlap "${a.label}" / "${b.label}"`); } });
      $$('button,input,.btn').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height && r.height < 43.5 && e.type !== 'checkbox') issues.add(`${state}: small target "${e.textContent}"`); });
    };
    audit('start');
    // Every question, every call and every slider extreme, since each has different text.
    for (let k = 0; k < 5; k++) { $$('.options button')[k % 4].click(); await wait(30); audit(`quiz ${k + 1}`); d.querySelector('.after .btn').click(); await wait(30); }
    for (let k = 0; k < 7; k++) { $$('.call .btn')[1].click(); await wait(560); audit(`call ${k + 1}`); d.querySelector('.reveal .btn').click(); await wait(30); }
    const set = (id, x) => { const e = d.getElementById(id); Object.getOwnPropertyDescriptor(v.HTMLInputElement.prototype, 'value').set.call(e, x); e.dispatchEvent(new v.Event('input', { bubbles: true })); };
    $$('.rules .btn')[0].click(); $$('.presets button')[2].click(); set('cargo', 80000); set('unload', 9); set('wait', 6); set('rain', 4); await wait(300); audit('max');
    set('cargo', 10000); set('unload', 0); set('wait', 0); set('rain', 0); $$('.methods button')[1].click(); await wait(300); audit('min');
    const hidden = d.documentElement.clientHeight - (d.querySelector('.top').getBoundingClientRect().height);
    f.remove();
    return [`${w}x${h}`, [...issues], hidden];
  };
  const out = [];
  for (const s of sizes) out.push(await run(s));
  return out.map(([s, i]) => {
    const seen = new Map(i.map((x) => [x.slice(x.indexOf(': ') + 2), x]));
    return `${s}: ${seen.size ? [...seen.values()].slice(0, 14).join(' | ') : 'ok'}`;
  });
}
