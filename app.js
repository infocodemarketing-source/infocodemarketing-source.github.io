document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// fundo de conexões
(function () {
  const c = document.getElementById('net'); if (!c) return;
  const x = c.getContext('2d'); let w, h, pts = [], dpr = Math.min(devicePixelRatio || 1, 2);
  function size() {
    w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
    const n = Math.min(80, Math.floor(innerWidth * innerHeight / 18000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .25 * dpr, vy: (Math.random() - .5) * .25 * dpr }));
  }
  function draw() {
    x.clearRect(0, 0, w, h); const max = 140 * dpr;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; }
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < max) { x.strokeStyle = 'rgba(242,244,243,' + (1 - d / max) * .16 + ')'; x.lineWidth = dpr * .6; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
      }
      x.fillStyle = 'rgba(242,244,243,.7)'; x.beginPath(); x.arc(p.x, p.y, 1.2 * dpr, 0, 7); x.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  addEventListener('resize', () => { size(); if (reduce) draw(); }); size(); draw();
})();

// planilha sendo enriquecida (único momento animado da página)
(function () {
  const sheet = document.querySelector('.sheet'); if (!sheet) return;
  const cells = [...sheet.querySelectorAll('td[data-v]')];
  const filled = sheet.querySelector('[data-count]'); const state = sheet.querySelector('.state');
  const total = cells.length; let n = 0;
  function fill(td) {
    td.classList.remove('e'); td.classList.add('f'); td.textContent = td.dataset.v;
    n++; if (filled) filled.textContent = n + '/' + total;
    setTimeout(() => td.classList.add('settled'), 900);
  }
  function finish() { sheet.classList.add('done'); if (state) state.textContent = 'Base enriquecida'; }
  if (reduce) { cells.forEach(fill); finish(); return; }
  let i = 0;
  setTimeout(function tick() {
    if (i < cells.length) { fill(cells[i++]); setTimeout(tick, 260); } else finish();
  }, 900);
})();

(function(){var t=document.querySelectorAll('.ptabs [data-tab]');t.forEach(function(b){b.addEventListener('click',function(){t.forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false')});document.querySelectorAll('[data-panel]').forEach(function(p){p.hidden=p.getAttribute('data-panel')!==b.getAttribute('data-tab')});});});})();
