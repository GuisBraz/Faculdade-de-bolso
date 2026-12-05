/* FACULDADE DE BOLSO · Química · Refino eletrolítico do cobre em 2D interativo */
(function () {
  const root = document.getElementById('rc'); if (!root) return;
  const $ = id => document.getElementById(id);
  const cv = $('rcCv'), g = cv.getContext('2d');
  const W = 800, H = 500;
  const C = { gelo: '#f4f7fb', roy: '#2453C7', cel: '#5AA9E6', ouro: '#B7791F', verde: '#1f8f4f', verm: '#c0392b', tx: '#142233', cinza: '#6e7a8a', cu: '#c8733a', cuEsc: '#9a4f22', sol: 'rgba(70,150,230,.28)' };
  const STEP = [
    ['① A fonte liga', 'A fonte puxa elétrons do <b>ânodo (+)</b>, a placa de <b>cobre impuro</b>, e empurra para o <b>cátodo (−)</b>, a placa fina de <b>cobre puro</b>. As bolinhas amarelas no fio são os elétrons.'],
    ['② Ânodo (+): oxidação', '<b>Cu⁰ → Cu²⁺ + 2 e⁻</b>. O cobre do eletrodo impuro vira íon e entra na solução. O ânodo <b>perde massa</b> (veja a placa da esquerda afinar).'],
    ['③ Os íons Cu²⁺ viajam', 'A solução de <b>CuSO₄</b> já tem Cu²⁺. O Cu²⁺ (azul) é atraído pelo cátodo (−). O SO₄²⁻ só acompanha: ele não reage.'],
    ['④ Cátodo (−): redução', '<b>Cu²⁺ + 2 e⁻ → Cu⁰</b>. Quem reduz é o Cu²⁺, e não a água, porque <b>E°red Cu (+0,34 V) &gt; E°red H₂O (−0,83 V)</b>. O cobre se deposita puro e o cátodo <b>ganha massa</b>.'],
    ['⑤ E as impurezas?', '<b>Prata e ouro</b> (dourados) são mais nobres que o cobre: não oxidam e caem no fundo como <b>lama anódica</b> (que é vendida!). <b>Zinco e ferro</b> (cinza) oxidam, mas o Zn²⁺ e o Fe²⁺ <b>ficam na solução</b>: têm E°red menor que o Cu²⁺ e perdem a disputa no cátodo.'],
    ['⑥ O saldo', 'Somando as duas metades, os elétrons e o Cu²⁺ se cancelam: <b>Cu⁰ (eletrodo de cobre impuro) → Cu⁰ (depósito de cobre puro)</b>. O cobre só muda de placa, e sai com cerca de 99,9 % de pureza.']
  ];
  let step = 0, run = true, speed = 1, amp = 1, showImp = true, t = 0, last = performance.now();
  let mA, mC, lama, solIons, P, imp, eU;
  const R = (a, b) => a + Math.random() * (b - a);
  // geometria
  const BX0 = 150, BX1 = 650, BY0 = 170, BY1 = 470, LIQ = 215;
  const AX = 270, CXc = 530, EY0 = 120, EY1 = 440;
  function reset() {
    mA = 100; mC = 10; lama = []; P = []; t = 0;
    imp = [];
    for (let i = 0; i < 26; i++) imp.push({ y: R(LIQ + 10, EY1 - 10), dx: R(-1, 1), k: Math.random() < .5 ? 'nob' : 'atv', off: false });
    solIons = [];
    for (let i = 0; i < 9; i++) solIons.push({ k: 'so4', x: R(320, 480), y: R(LIQ + 30, BY1 - 30), ph: R(0, 6) });
    for (let i = 0; i < 6; i++) solIons.push({ k: 'cu', x: R(320, 480), y: R(LIQ + 30, BY1 - 30), ph: R(0, 6), vx: 0 });
    eU = Array.from({ length: 12 }, (_, i) => i / 12);
  }
  const wA = () => 12 + 34 * mA / 100, wC = () => 6 + 34 * (mC - 10) / 100 + 6;
  const ePath = () => [[AX, EY0], [AX, 70], [392, 70], [408, 70], [CXc, 70], [CXc, EY0]];
  function along(p, u) {
    const L = []; let s = 0; for (let i = 0; i < p.length - 1; i++) { const l = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); L.push(l); s += l; }
    let d = u * s; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const k = d / L[i]; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; } d -= L[i]; } return p[p.length - 1];
  }
  function update(dt) {
    t += dt; const rate = amp * (mA > 2 ? 1 : 0);
    eU = eU.map(u => (u + dt * .18 * amp) % 1);
    // novos Cu2+ saindo do ânodo
    if (Math.random() < dt * 3.2 * rate) { P.push({ k: 'cu', x: AX + wA() / 2 + 4, y: R(LIQ + 20, EY1 - 10), ph: R(0, 6), born: true }); mA = Math.max(0, mA - .55); }
    // impurezas liberadas conforme o ânodo afina
    imp.forEach(m => {
      if (m.off) return; const lim = (m.dx + 1) / 2 * 100;
      if (mA < 100 - lim * .95) { m.off = true; if (m.k === 'nob') P.push({ k: 'nob', x: AX + wA() / 2 + 2, y: m.y, vy: 0 }); else P.push({ k: 'zn', x: AX + wA() / 2 + 4, y: m.y, ph: R(0, 6), xm: R(330, 480) }); }
    });
    P = P.filter(p => {
      if (p.k === 'cu') { p.ph += dt * 4; p.x += dt * 55 * amp; p.y += Math.sin(p.ph) * .4; if (p.x >= CXc - wC() / 2 - 6) { mC = Math.min(110, mC + .55); return false; } }
      else if (p.k === 'nob') { p.vy = Math.min(70, (p.vy || 0) + dt * 60); p.y += p.vy * dt; p.x += dt * 4; if (p.y >= BY1 - 8) { lama.push([p.x + R(-8, 8), BY1 - 6 - Math.min(10, lama.length * .25)]); return false; } }
      else if (p.k === 'zn') { p.ph += dt * 2; p.x = Math.min(p.xm, p.x + dt * 25); p.y += Math.sin(p.ph) * .5; }
      return true;
    });
    solIons.forEach(s => { s.ph += dt * 2; });
    if (mA <= 2 && step < 5) { }
  }
  function txt(s, x, y, f, c, a) { g.font = f; g.fillStyle = c; g.textAlign = a || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function ball(x, y, r, col, lab, fs) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = col; g.fill(); if (lab) txt(lab, x, y + .5, `700 ${fs || 9}px Inter,sans-serif`, '#fff'); }
  function draw() {
    g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    g.fillStyle = C.gelo; g.fillRect(0, 0, W, H);
    // solução
    g.fillStyle = C.sol; g.fillRect(BX0 + 3, LIQ, BX1 - BX0 - 6, BY1 - LIQ - 3);
    g.strokeStyle = C.cel; g.lineWidth = 5; g.beginPath(); g.moveTo(BX0, BY0); g.lineTo(BX0, BY1); g.lineTo(BX1, BY1); g.lineTo(BX1, BY0); g.stroke();
    txt('solução de CuSO₄', BX1 - 70, BY1 - 16, '600 13px Inter,sans-serif', C.cinza);
    // fios + fonte
    g.strokeStyle = C.tx; g.lineWidth = 3; const ep = ePath();
    g.beginPath(); g.moveTo(...ep[0]); g.lineTo(...ep[1]); g.lineTo(...ep[2]); g.stroke();
    g.beginPath(); g.moveTo(...ep[3]); g.lineTo(...ep[4]); g.lineTo(...ep[5]); g.stroke();
    g.lineWidth = 4; g.beginPath(); g.moveTo(392, 46); g.lineTo(392, 94); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(408, 58); g.lineTo(408, 82); g.stroke();
    txt('fonte', 400, 28, '700 14px Inter,sans-serif', C.tx); txt('+', 372, 96, '700 16px Inter,sans-serif', C.verm); txt('−', 428, 96, '700 18px Inter,sans-serif', C.roy);
    eU.forEach(u => { const [x, y] = along(ep, u); ball(x, y, 4.5, '#ffc800'); });
    txt('e⁻ →', 330, 56, '700 13px Inter,sans-serif', C.ouro); txt('e⁻ →', 470, 56, '700 13px Inter,sans-serif', C.ouro);
    // eletrodos
    const hl = (i) => step === i;
    const a = wA(), c = wC();
    if (hl(1) || hl(4)) { g.fillStyle = 'rgba(255,214,64,.45)'; g.fillRect(AX - a / 2 - 7, EY0 - 7, a + 14, EY1 - EY0 + 14); }
    if (hl(3)) { g.fillStyle = 'rgba(255,214,64,.45)'; g.fillRect(CXc - c / 2 - 7, EY0 - 7, c + 14, EY1 - EY0 + 14); }
    g.fillStyle = C.cuEsc; g.fillRect(AX - a / 2, EY0, a, EY1 - EY0);
    g.fillStyle = C.cu; g.fillRect(AX - a / 2 + 2, EY0, Math.max(0, a - 4), EY1 - EY0);
    if (showImp) imp.forEach(m => { if (m.off) return; const x = AX + m.dx * (a / 2 - 4); g.fillStyle = m.k === 'nob' ? '#f2c94c' : '#8a929c'; g.fillRect(x - 2.5, m.y - 2.5, 5, 5); });
    g.fillStyle = '#e07b3c'; g.fillRect(CXc - c / 2, EY0, c, EY1 - EY0);
    g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(CXc - c / 2, EY0, 3, EY1 - EY0);
    // rótulos
    const tag = (x, y, s, col) => { g.font = '700 13px Inter,sans-serif'; const w = g.measureText(s).width + 16; g.fillStyle = col; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, y - 12, w, 24, 6) : g.rect(x - w / 2, y - 12, w, 24); g.fill(); txt(s, x, y, '700 13px Inter,sans-serif', '#fff'); };
    tag(AX - 75, 140, 'ÂNODO (+)', C.verm); txt('cobre IMPURO', AX - 75, 162, '600 12px Inter,sans-serif', C.tx); txt('perde massa', AX - 75, 178, '12px Inter,sans-serif', C.cinza);
    tag(CXc + 78, 140, 'CÁTODO (−)', C.verde); txt('cobre PURO', CXc + 78, 162, '600 12px Inter,sans-serif', C.tx); txt('ganha massa', CXc + 78, 178, '12px Inter,sans-serif', C.cinza);
    // íons de fundo
    solIons.forEach(s => { const x = s.x + 3 * Math.sin(s.ph), y = s.y + 3 * Math.cos(s.ph * 1.3); if (s.k === 'so4') ball(x, y, 12, '#7b8796', 'SO₄²⁻', 8); else ball(x, y, 11, C.roy, 'Cu²⁺', 9); });
    P.forEach(p => { if (p.k === 'cu') ball(p.x, p.y, 11, C.roy, 'Cu²⁺', 9); else if (p.k === 'nob' && showImp) ball(p.x, p.y, 5, '#f2c94c'); else if (p.k === 'zn' && showImp) ball(p.x, p.y, 10, '#8a929c', 'Zn²⁺', 8); });
    if (showImp) { lama.forEach(([x, y]) => ball(x, y, 4, '#d4a72c')); if (lama.length) txt('lama anódica (Ag, Au)', AX + 10, BY1 - 26, '700 12px Inter,sans-serif', C.ouro); }
    // semi-reações
    if (step === 1 || step === 5) txt('Cu⁰ → Cu²⁺ + 2e⁻', AX + 70, LIQ - 14, '700 14px Inter,sans-serif', C.verm, 'left');
    if (step === 3 || step === 5) txt('Cu²⁺ + 2e⁻ → Cu⁰', CXc - 70, LIQ - 14, '700 14px Inter,sans-serif', C.verde, 'right');
    if (mA <= 2) txt('ânodo consumido: aperte Reiniciar', 400, 250, '700 18px Inter,sans-serif', C.ouro);
    $('rcA').textContent = mA.toFixed(1).replace('.', ',') + ' g'; $('rcC').textContent = mC.toFixed(1).replace('.', ',') + ' g'; $('rcL').textContent = lama.length;
  }
  function setStep(i) { step = i; $('rcT').textContent = STEP[i][0]; $('rcH').innerHTML = STEP[i][1]; root.querySelectorAll('[data-rc]').forEach(b => b.classList.toggle('on', +b.dataset.rc === i)); }
  function fit() { const w = cv.clientWidth; if (!w) return; const d = Math.min(2, devicePixelRatio || 1); cv.width = w * d; cv.height = w * H / W * d; }
  root.querySelectorAll('[data-rc]').forEach(b => b.onclick = () => setStep(+b.dataset.rc));
  $('rcP').onclick = () => { run = !run; $('rcP').textContent = run ? '⏸ Pausar' : '▶ Continuar'; };
  $('rcR').onclick = reset;
  $('rcS').oninput = e => { speed = +e.target.value; $('rcSv').textContent = speed.toFixed(1).replace('.', ',') + '×'; };
  $('rcI').oninput = e => { amp = +e.target.value; $('rcIv').textContent = amp.toFixed(1).replace('.', ',') + '×'; };
  $('rcM').onchange = e => { showImp = e.target.checked; };
  cv.addEventListener('click', e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W; if (Math.abs(x - AX) < 40) setStep(1); else if (Math.abs(x - CXc) < 40) setStep(3); else if (x > BX0 && x < BX1) setStep(2); });
  new ResizeObserver(fit).observe(cv); fit(); reset(); setStep(0);
  let vis = true; new IntersectionObserver(es => es.forEach(e => vis = e.isIntersecting)).observe(root);
  (function loop(n) { requestAnimationFrame(loop); const dt = Math.min(.05, (n - last) / 1000) * speed; last = n; if (!vis) return; if (run) update(dt); draw(); })(last);
})();
