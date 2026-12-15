document.getElementById('y').textContent = new Date().getFullYear();
(function(){
  const c = document.getElementById('net'), x = c.getContext('2d');
  let w, h, pts = [];
  function size(){
    w = c.width = innerWidth * devicePixelRatio; h = c.height = innerHeight * devicePixelRatio;
    const n = Math.min(110, Math.floor(innerWidth * innerHeight / 14000));
    pts = Array.from({length:n}, () => ({x:Math.random()*w, y:Math.random()*h, vx:(Math.random()-.5)*.35*devicePixelRatio, vy:(Math.random()-.5)*.35*devicePixelRatio, r:Math.random()*1.6+.4}));
  }
  const stars = Array.from({length:180}, () => ({x:Math.random(), y:Math.random(), a:Math.random()}));
  function draw(){
    x.clearRect(0,0,w,h);
    for (const s of stars){ s.a += (Math.random()-.5)*.05; x.fillStyle = 'rgba(255,255,255,' + Math.max(.05, Math.min(.6, s.a)) + ')'; x.fillRect(s.x*w, s.y*h, devicePixelRatio, devicePixelRatio); }
    const max = 150 * devicePixelRatio;
    for (let i=0;i<pts.length;i++){
      const p = pts[i]; p.x += p.vx; p.y += p.vy;
      if (p.x<0||p.x>w) p.vx*=-1; if (p.y<0||p.y>h) p.vy*=-1;
      for (let j=i+1;j<pts.length;j++){
        const q = pts[j], d = Math.hypot(p.x-q.x, p.y-q.y);
        if (d < max){ x.strokeStyle = 'rgba(255,255,255,' + (1-d/max)*.22 + ')'; x.lineWidth = devicePixelRatio*.6; x.beginPath(); x.moveTo(p.x,p.y); x.lineTo(q.x,q.y); x.stroke(); }
      }
      x.fillStyle = '#fff'; x.beginPath(); x.arc(p.x,p.y,p.r*devicePixelRatio,0,7); x.fill();
    }
    requestAnimationFrame(draw);
  }
  addEventListener('resize', size); size(); draw();
})();
