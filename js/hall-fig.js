/* FACULDADE DE BOLSO · Física I · figuras interativas das atividades do Halliday (desenhos próprios)
   Uso: <div class="qp-fig" data-fig="nome"></div> → FIG[nome] monta canvas + controles. */
(function () {
  const C = { ink: '#14254A', ink2: '#5B6B86', line: '#C9D6EA', roy: '#2453C7', cel: '#5AA9E6', ouro: '#B7791F', ok: '#14A38B', bad: '#C93C3C', mag: '#C2185B', gelo: '#F7F9FC', ferro: '#6F7C8C', alu: '#C9D3DE' };
  const F = (n, d) => n.toFixed(d === undefined ? 2 : d).replace('.', ',');
  const HAND = "700 15px 'FDB Kalam',Kalam,cursive", UI = '600 12px Inter,system-ui,sans-serif';

  function arrow(g, x1, y1, x2, y2, col, lab, w) {
    const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
    g.strokeStyle = g.fillStyle = col; g.lineWidth = w || 2.6; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - 9 * Math.cos(a), y2 - 9 * Math.sin(a)); g.stroke();
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 12 * Math.cos(a - .4), y2 - 12 * Math.sin(a - .4)); g.lineTo(x2 - 12 * Math.cos(a + .4), y2 - 12 * Math.sin(a + .4)); g.closePath(); g.fill();
    if (lab) txt(g, lab, x2 + 14 * Math.cos(a) , y2 + 14 * Math.sin(a) - 2, col, HAND);
  }
  function txt(g, s, x, y, col, font, al) { g.font = font || HAND; g.fillStyle = col || C.ink; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function ball(g, x, y, r, col, lab) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = col; g.fill(); g.strokeStyle = 'rgba(20,37,74,.5)'; g.lineWidth = 1.2; g.stroke(); if (lab) txt(g, lab, x, y + .5, '#fff', '700 11px Inter,sans-serif'); }
  function box(g, x, y, w, h, col, lab) { g.fillStyle = col; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(20,37,74,.55)'; g.lineWidth = 1.4; g.strokeRect(x, y, w, h); if (lab) txt(g, lab, x + w / 2, y + h / 2, C.ink, '700 12px Inter,sans-serif'); }
  function grid(g, W, H, s) { g.strokeStyle = 'rgba(20,37,74,.07)'; g.lineWidth = 1; for (let x = 0; x < W; x += s) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += s) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } }
  function panel(g, x, y, lines, w) {
    g.font = UI; const lw = w || Math.max(...lines.map(l => g.measureText(l).width)) + 20;
    g.fillStyle = 'rgba(255,255,255,.88)'; g.strokeStyle = C.line; g.lineWidth = 1.2; g.beginPath(); g.roundRect ? g.roundRect(x, y, lw, lines.length * 18 + 12, 8) : g.rect(x, y, lw, lines.length * 18 + 12); g.fill(); g.stroke();
    lines.forEach((l, i) => txt(g, l, x + 10, y + 15 + i * 18, C.ink, UI, 'left'));
  }

  const FIG = {};
  /* ---------- montagem genérica ---------- */
  function mount(el) {
    const def = FIG[el.dataset.fig]; if (!def) return;
    const W = def.W || 720, H = def.H || 400;
    el.innerHTML = '<canvas style="width:100%;aspect-ratio:' + W + '/' + H + ';display:block;border-radius:12px;background:#fff;border:1.5px solid #C9D6EA;touch-action:none"></canvas><div class="qf-ct"></div>' + (def.dica ? '<div class="qf-dica">' + def.dica + '</div>' : '');
    const cv = el.querySelector('canvas'), g = cv.getContext('2d'), ct = el.querySelector('.qf-ct');
    const P = {}; (def.params || []).forEach(p => P[p.id] = p.v);
    let t = 0, run = !!def.dur && def.auto !== false, last = performance.now(), vis = false, S = def.init ? def.init(P) : {};
    const btn = (lab, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = lab; b.onclick = fn; ct.appendChild(b); return b; };
    let bp, ts;
    if (def.loop) { run = true; bp = btn('⏸ Pausar', () => { run = !run; bp.textContent = run ? '⏸ Pausar' : '▶ Animar'; }); btn('↺ Do início', () => { t = 0; S = def.init ? def.init(P) : {}; }); }
    if (def.dur && !def.loop) {
      bp = btn(run ? '⏸ Pausar' : '▶ Animar', () => { if (t >= def.dur) t = 0; run = !run; bp.textContent = run ? '⏸ Pausar' : '▶ Animar'; });
      btn('↺ Do início', () => { t = 0; S = def.init ? def.init(P) : {}; run = true; bp.textContent = '⏸ Pausar'; });
      const l = document.createElement('label'); l.innerHTML = 't <input type="range" min="0" max="' + def.dur + '" step="0.01" value="0"> <span></span>'; ct.appendChild(l);
      ts = l.querySelector('input'); ts.oninput = () => { t = +ts.value; run = false; bp.textContent = '▶ Animar'; if (def.seek) S = def.seek(P, t); };
    }
    (def.params || []).forEach(p => {
      const l = document.createElement('label'); l.innerHTML = p.l + ' <input type="range" min="' + p.min + '" max="' + p.max + '" step="' + p.st + '" value="' + p.v + '"> <b></b>';
      const i = l.querySelector('input'), o = l.querySelector('b'); const show = () => o.textContent = F(+i.value, p.d === undefined ? 1 : p.d) + (p.u ? ' ' + p.u : '');
      i.oninput = () => { P[p.id] = +i.value; show(); if (def.init && def.reinit !== false) { S = def.init(P); if (def.dur || def.loop) { t = 0; run = true; bp.textContent = '⏸ Pausar'; } } };
      show(); ct.appendChild(l);
    });
    (def.toggles || []).forEach(tg => { P[tg.id] = tg.v; const b = btn(tg.l(tg.v), () => { P[tg.id] = !P[tg.id]; b.textContent = tg.l(P[tg.id]); b.classList.toggle('on', P[tg.id]); }); b.classList.toggle('on', tg.v); });
    if (def.drag) { let dn = null; cv.addEventListener('pointerdown', e => { dn = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); }); cv.addEventListener('pointermove', e => { if (!dn) return; def.drag(e.clientX - dn[0], e.clientY - dn[1], P, S); dn = [e.clientX, e.clientY]; }); cv.addEventListener('pointerup', () => dn = null); }
    if (def.click) cv.addEventListener('click', e => { const r = cv.getBoundingClientRect(); def.click((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H, P, S); });
    const fit = () => { const w = cv.clientWidth; if (!w) return; const d = Math.min(2, devicePixelRatio || 1); cv.width = w * d; cv.height = w * H / W * d; };
    new ResizeObserver(fit).observe(cv); fit();
    new IntersectionObserver(es => es.forEach(e => vis = e.isIntersecting), { rootMargin: '100px' }).observe(el);
    (function loop(n) {
      requestAnimationFrame(loop); const dt = Math.min(.05, (n - last) / 1000); last = n; if (!vis) return;
      if (def.loop && run) { t += dt; if (def.step) def.step(P, S, dt, t); }
      if (def.dur && !def.loop && run) { t += dt * (def.speed || 1); if (def.step) def.step(P, S, dt * (def.speed || 1), t); if (t >= def.dur) { t = def.dur; run = false; bp.textContent = '▶ Animar'; } if (ts) ts.value = t; }
      if (ts) ts.parentNode.querySelector('span').textContent = F(t, 2) + ' s';
      g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      def.draw(g, W, H, P, t, S);
    })(last);
  }

  /* ======================= CAPÍTULO 9 ======================= */
  /* Ex 9.03 · três partículas com forças externas */
  FIG.cm3 = {
    dur: 2.2, params: [{ id: 'F1', l: 'F₁', min: 0, max: 20, st: .5, v: 6, u: 'N' }, { id: 'F2', l: 'F₂', min: 0, max: 20, st: .5, v: 12, u: 'N' }, { id: 'F3', l: 'F₃', min: 0, max: 20, st: .5, v: 14, u: 'N' }],
    reinit: false, dica: 'Mude as forças: o CM (rosa) sempre acelera na direção da força resultante, como se toda a massa (16 kg) estivesse nele.',
    draw(g, W, H, P, t) {
      const o = [230, 205], s = 30, X = x => o[0] + x * s, Y = y => o[1] - y * s; grid(g, W, H, s / 2);
      g.strokeStyle = C.ink2; g.lineWidth = 1.5; g.beginPath(); g.moveTo(20, o[1]); g.lineTo(W - 20, o[1]); g.moveTo(o[0], 15); g.lineTo(o[0], H - 15); g.stroke();
      for (let k = -7; k <= 15; k++) if (k) txt(g, k, X(k), o[1] + 14, C.ink2, '11px Inter');
      for (let k = -6; k <= 6; k++) if (k) txt(g, k, o[0] - 12, Y(k), C.ink2, '11px Inter');
      const c45 = Math.SQRT1_2, pts = [{ m: 4, p: [-2, 3], F: [-P.F1, 0], n: 'F₁' }, { m: 8, p: [4, 2], F: [P.F2 * c45, P.F2 * c45], n: 'F₂' }, { m: 4, p: [1, -2], F: [P.F3, 0], n: 'F₃' }];
      let M = 16, cx = 0, cy = 0, Fx = 0, Fy = 0, cx0 = 0, cy0 = 0;
      pts.forEach(q => { const a = [q.F[0] / q.m, q.F[1] / q.m]; q.x = q.p[0] + .5 * a[0] * t * t; q.y = q.p[1] + .5 * a[1] * t * t; cx += q.m * q.x; cy += q.m * q.y; cx0 += q.m * q.p[0]; cy0 += q.m * q.p[1]; Fx += q.F[0]; Fy += q.F[1]; });
      cx /= M; cy /= M; cx0 /= M; cy0 /= M; const ax = Fx / M, ay = Fy / M;
      g.setLineDash([5, 5]); g.strokeStyle = C.mag; g.lineWidth = 2; g.beginPath(); g.moveTo(X(cx0), Y(cy0)); g.lineTo(X(cx), Y(cy)); g.stroke(); g.setLineDash([]);
      pts.forEach(q => { ball(g, X(q.x), Y(q.y), 9 + q.m, C.cel); txt(g, q.m + ' kg', X(q.x), Y(q.y) + 24, C.ink, '700 12px Inter'); arrow(g, X(q.x), Y(q.y), X(q.x) + q.F[0] * 3.5, Y(q.y) - q.F[1] * 3.5, C.roy, q.n); });
      ball(g, X(cx), Y(cy), 7, C.mag); txt(g, 'CM', X(cx) - 18, Y(cy) - 12, C.mag);
      arrow(g, X(cx), Y(cy), X(cx) + ax * 40, Y(cy) - ay * 40, C.ouro, 'aCM', 3.2);
      const am = Math.hypot(ax, ay), th = Math.atan2(ay, ax) * 180 / Math.PI;
      panel(g, 14, H - 112, ['M = 16 kg', 'Fres,x = ' + F(Fx, 2) + ' N', 'Fres,y = ' + F(Fy, 2) + ' N', 'aCM = ' + F(am, 2) + ' m/s²', 'θ = ' + F(th, 0) + '° com +x'], 190);
    }
  };

  /* Ex 9.07 · pêndulo balístico */
  FIG.pendulo = {
    dur: 4, params: [{ id: 'v', l: 'v da bala', min: 200, max: 1000, st: 10, v: 630, u: 'm/s', d: 0 }, { id: 'm', l: 'm', min: 5, max: 20, st: .5, v: 9.5, u: 'g' }, { id: 'M', l: 'M', min: 2, max: 10, st: .1, v: 5.4, u: 'kg' }],
    dica: 'A colisão conserva o momento (não a energia). Depois, na subida, vale a conservação da energia mecânica.',
    draw(g, W, H, P, t) {
      const m = P.m / 1000, M = P.M, V = m * P.v / (m + M), h = V * V / (2 * 9.8), L = 1.2, thM = Math.acos(Math.max(-1, 1 - h / L));
      const piv = [360, 40], Lp = 230, tc = 0.8;
      let th = 0; if (t > tc) th = thM * Math.sin((t - tc) * Math.sqrt(9.8 / L));
      const bx = piv[0] + Lp * Math.sin(th), by = piv[1] + Lp * Math.cos(th);
      g.fillStyle = '#8C6A43'; g.fillRect(150, 26, 420, 12);
      g.strokeStyle = C.ink2; g.lineWidth = 2; [-40, 40].forEach(dx => { g.beginPath(); g.moveTo(piv[0] + dx, piv[1]); g.lineTo(bx + dx, by - 30); g.stroke(); });
      box(g, bx - 55, by - 30, 110, 60, '#D6B48A', 'M');
      const y0 = piv[1] + Lp;
      g.setLineDash([4, 4]); g.strokeStyle = C.ok; g.beginPath(); g.moveTo(470, y0); g.lineTo(700, y0); g.moveTo(470, y0 - Lp * (1 - Math.cos(thM))); g.lineTo(700, y0 - Lp * (1 - Math.cos(thM))); g.stroke(); g.setLineDash([]);
      arrow(g, 690, y0, 690, y0 - Lp * (1 - Math.cos(thM)) - .1, C.ok); txt(g, 'h = ' + F(h * 100, 1) + ' cm', 640, y0 - Lp * (1 - Math.cos(thM)) / 2 - 2, C.ok);
      if (t < tc) { const xb = 30 + (piv[0] - 55 - 30) * (t / tc); g.fillStyle = C.ink; g.fillRect(xb - 14, y0 - 3, 14, 6); arrow(g, xb + 2, y0 - 16, xb + 40, y0 - 16, C.roy, 'v'); }
      panel(g, 14, 300, ['antes: p = m·v = ' + F(m * P.v, 2) + ' kg·m/s', 'logo depois: V = ' + F(V, 2) + ' m/s', 'K perdida na colisão: ' + F(100 * (1 - m / (m + M)), 1) + ' %'], 290);
    }
  };

  /* colisões 1D genéricas (elásticas ou não) */
  function col1D(bl, dt, e) {
    bl.forEach(b => b.x += b.v * dt);
    for (let i = 0; i < bl.length - 1; i++) { const a = bl[i], b = bl[i + 1]; if (a.x + a.w / 2 >= b.x - b.w / 2 && a.v > b.v) { const s = a.m + b.m, va = a.v, vb = b.v; if (e === 0) { const V = (a.m * va + b.m * vb) / s; a.v = b.v = V; a.stick = b; } else { a.v = ((a.m - b.m) * va + 2 * b.m * vb) / s; b.v = ((b.m - a.m) * vb + 2 * a.m * va) / s; } a.hits = (a.hits || 0) + 1; } }
  }
  /* Ex 9.08 · duas colisões elásticas sucessivas */
  FIG.col3 = {
    dur: 6, params: [{ id: 'm1', l: 'm₁', min: .5, max: 8, st: .5, v: 2, u: 'kg' }, { id: 'm2', l: 'm₂', min: .5, max: 10, st: .5, v: 6, u: 'kg' }],
    dica: 'Com m₂ = m₃ o bloco 2 "entrega" toda a velocidade ao 3 e para. Com m₁ = m₂/3 ele recebe exatamente 5,0 m/s. Teste outras massas.',
    init(P) { return { bl: [{ x: 60, v: 10, m: P.m1, w: 20 + P.m1 * 4, c: '#7FD0C9', n: '1' }, { x: 300, v: 0, m: P.m2, w: 20 + P.m2 * 4, c: '#B9A08F', n: '2' }, { x: 420, v: 0, m: 6, w: 44, c: '#F2C996', n: '3' }] }; },
    step(P, S, dt) { for (let k = 0; k < 10; k++) col1D(S.bl, dt / 10 * 14, 1); },
    draw(g, W, H, P, t, S) {
      const y = 230; g.fillStyle = '#E7D2C9'; g.fillRect(0, y, W, 10); g.strokeStyle = C.ink2; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
      S.bl.forEach(b => { const hgt = 26 + b.m * 4; box(g, b.x - b.w / 2, y - hgt, b.w, hgt, b.c, b.n); if (Math.abs(b.v) > .01) arrow(g, b.x, y - hgt - 18, b.x + b.v * 5, y - hgt - 18, C.roy); txt(g, F(b.v, 2) + ' m/s', b.x, y - hgt - 36, C.roy, '700 12px Inter'); txt(g, F(b.m, 1) + ' kg', b.x, y + 24, C.ink2, '600 12px Inter'); });
      panel(g, 14, 290, ['v₁ = ' + F(S.bl[0].v, 2) + ' m/s · v₂ = ' + F(S.bl[1].v, 2) + ' m/s · v₃ = ' + F(S.bl[2].v, 2) + ' m/s', 'p total = ' + F(S.bl.reduce((s, b) => s + b.m * b.v, 0), 1) + ' kg·m/s (constante)', 'K total = ' + F(S.bl.reduce((s, b) => s + b.m * b.v * b.v / 2, 0), 1) + ' J (constante: elástica)'], 380);
    }
  };

  /* P3 · placa metade ferro, metade alumínio */
  FIG.placa = {
    params: [{ id: 'rf', l: 'ρ do ferro', min: 1, max: 12, st: .05, v: 7.85, u: 'g/cm³', d: 2 }, { id: 'ra', l: 'ρ do alumínio', min: 1, max: 12, st: .05, v: 2.70, u: 'g/cm³', d: 2 }],
    dica: 'Deixe as duas densidades iguais: o CM vai para o meio da placa (y = 11 cm). Quanto mais pesado o ferro, mais o CM escorrega para o lado dele.',
    draw(g, W, H, P) {
      const d1 = 11, d2 = 2.8, d3 = 13, s = 14, O = [150, 300];
      const pr = (x, y, z) => [O[0] + y * s - x * s * .55, O[1] - z * s + x * s * .45 - 0];
      const face = (pts, col) => { g.beginPath(); pts.forEach((p, i) => { const q = pr(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = 'rgba(20,37,74,.6)'; g.lineWidth = 1.2; g.stroke(); };
      const half = (y0, y1, c, ct) => { face([[0, y0, d2], [0, y1, d2], [-d3, y1, d2], [-d3, y0, d2]], c); face([[0, y0, 0], [0, y1, 0], [0, y1, d2], [0, y0, d2]], ct); };
      half(0, d1, C.ferro, '#59636F'); half(d1, 2 * d1, C.alu, '#AEB9C5'); face([[0, 2 * d1, 0], [-d3, 2 * d1, 0], [-d3, 2 * d1, d2], [0, 2 * d1, d2]], '#9FAAB7');
      const tl = (p, l) => { const q = pr(...p); txt(g, l, q[0], q[1], C.ink, '700 14px Inter'); };
      tl([-d3 / 2, d1 / 2, d2], 'ferro'); tl([-d3 / 2, 1.5 * d1, d2], 'alumínio');
      const a0 = pr(0, 0, 0); arrow(g, a0[0], a0[1], ...pr(0, 2 * d1 + 4, 0), C.ink2, 'y', 1.6); arrow(g, a0[0], a0[1], ...pr(6, 0, 0), C.ink2, 'x', 1.6); txt(g, 'a placa fica no lado x negativo', a0[0] - 10, a0[1] + 70, C.ink2, '600 12px Inter'); arrow(g, a0[0], a0[1], ...pr(0, 0, 7), C.ink2, 'z', 1.6);
      const mf = P.rf, ma = P.ra, yc = (mf * d1 / 2 + ma * 1.5 * d1) / (mf + ma);
      const c = pr(-d3 / 2, yc, d2 / 2); ball(g, c[0], c[1] - d2 * s / 2 - 4, 7, C.mag); txt(g, 'CM', c[0] + 22, c[1] - d2 * s / 2 - 16, C.mag);
      const mF = mf * d1 * d2 * d3, mA = ma * d1 * d2 * d3;
      panel(g, W - 250, 20, ['massa do ferro = ' + F(mF / 1000, 2) + ' kg', 'massa do alumínio = ' + F(mA / 1000, 2) + ' kg', 'xCM = −' + F(d3 / 2, 1) + ' cm', 'yCM = ' + F(yc, 2) + ' cm', 'zCM = ' + F(d2 / 2, 1) + ' cm'], 235);
    }
  };

  /* P5 · placa em forma de "F" */
  FIG.placaF = {
    toggles: [{ id: 'a', v: true, l: v => (v ? '✓' : '✗') + ' barra vertical' }, { id: 'b', v: true, l: v => (v ? '✓' : '✗') + ' braço de cima' }, { id: 'c', v: true, l: v => (v ? '✓' : '✗') + ' pé de baixo' }],
    dica: 'Tire e recoloque os pedaços: o CM de cada retângulo fica no centro dele, e o CM da placa é a média ponderada pelas áreas.',
    draw(g, W, H, P) {
      const s = 34, O = [300, 175], X = x => O[0] + x * s, Y = y => O[1] - y * s; grid(g, W, H, s / 2);
      g.strokeStyle = C.ink2; g.lineWidth = 1.4; g.beginPath(); g.moveTo(40, O[1]); g.lineTo(W - 250, O[1]); g.moveTo(O[0], 10); g.lineTo(O[0], H - 10); g.stroke(); txt(g, 'x', W - 240, O[1] - 10, C.ink2); txt(g, 'y', O[0] + 12, 18, C.ink2);
      const R = [{ k: 'a', x0: -2, x1: 0, y0: -4, y1: 3, c: '#9CC8EA' }, { k: 'b', x0: 0, x1: 4, y0: 2, y1: 3, c: '#BFDDF3' }, { k: 'c', x0: 0, x1: 2, y0: -4, y1: -2, c: '#7FB6E0' }];
      let A = 0, sx = 0, sy = 0;
      R.forEach(r => { const on = P[r.k]; g.globalAlpha = on ? 1 : .18; box(g, X(r.x0), Y(r.y1), (r.x1 - r.x0) * s, (r.y1 - r.y0) * s, r.c); g.globalAlpha = 1;
        const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2, a = (r.x1 - r.x0) * (r.y1 - r.y0);
        if (on) { ball(g, X(cx), Y(cy), 4, C.roy); txt(g, a + 'L²', X(cx), Y(cy) - 14, C.roy, '700 12px Inter'); A += a; sx += a * cx; sy += a * cy; } });
      if (A) { const cx = sx / A, cy = sy / A; ball(g, X(cx), Y(cy), 7, C.mag); txt(g, 'CM', X(cx) + 24, Y(cy) + 10, C.mag);
        panel(g, W - 235, 20, ['área total = ' + A + 'L²', 'xCM = ' + F(cx, 3) + ' L = ' + F(cx * 5, 2) + ' cm', 'yCM = ' + F(cy, 3) + ' L = ' + F(cy * 5, 2) + ' cm', '(L = 5,0 cm)'], 222); }
    }
  };

  /* P13 · projétil que explode no ponto mais alto */
  FIG.explosao = {
    dur: 5, params: [{ id: 'v0', l: 'v₀', min: 10, max: 30, st: .5, v: 20, u: 'm/s' }, { id: 'th', l: 'θ₀', min: 20, max: 80, st: 1, v: 60, u: '°', d: 0 }],
    dica: 'O tracejado rosa é o caminho do CM: ele continua na parábola original, como se não houvesse explosão.',
    draw(g, W, H, P, t) {
      const gr = 9.8, th = P.th * Math.PI / 180, vx = P.v0 * Math.cos(th), vy = P.v0 * Math.sin(th), ta = vy / gr, R = 2 * vx * ta, xa = vx * ta, ya = vy * ta / 2;
      const xmax = Math.max(xa + 2 * vx * ta, 10) * 1.08, s = Math.min((W - 60) / xmax, (H - 90) / Math.max(ya, 1)), O = [30, H - 40], X = x => O[0] + x * s, Y = y => O[1] - y * s;
      g.fillStyle = '#DCE8D6'; g.fillRect(0, O[1], W, 40); g.strokeStyle = C.ink2; g.beginPath(); g.moveTo(0, O[1]); g.lineTo(W, O[1]); g.stroke();
      g.setLineDash([5, 5]); g.strokeStyle = C.mag; g.lineWidth = 1.6; g.beginPath(); for (let k = 0; k <= 60; k++) { const tt = 2 * ta * k / 60; const x = vx * tt, y = vy * tt - gr * tt * tt / 2; k ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)); } g.stroke(); g.setLineDash([]);
      const T = Math.min(t, 2 * ta);
      if (T <= ta) { const x = vx * T, y = vy * T - gr * T * T / 2; ball(g, X(x), Y(y), 7, C.roy); }
      else { const tt = T - ta; const y = Math.max(0, ya - gr * tt * tt / 2); ball(g, X(xa), Y(y), 6, C.ouro, ''); ball(g, X(xa + 2 * vx * tt), Y(y), 6, C.roy);
        ball(g, X(xa + vx * tt), Y(y), 4, C.mag); if (tt < .35) { g.fillStyle = 'rgba(255,200,60,' + (1 - tt / .35) + ')'; g.beginPath(); g.arc(X(xa), Y(ya), 20 + tt * 60, 0, 7); g.fill(); } }
      arrow(g, X(0), Y(0), X(0) + 40 * Math.cos(th), Y(0) - 40 * Math.sin(th), C.roy, 'v₀');
      [['canhão', 0], ['1º cai aqui', xa], ['2º cai aqui', xa + 2 * vx * ta]].forEach(([l, x]) => { g.fillStyle = C.ink; g.fillRect(X(x) - 1, O[1], 2, 8); txt(g, l, X(x), O[1] + 22, C.ink2, '600 12px Inter'); });
      panel(g, W - 270, 14, ['tempo até o topo = ' + F(ta, 2) + ' s', 'x do topo = ' + F(xa, 1) + ' m', 'velocidade do 2º logo após: ' + F(2 * vx, 1) + ' m/s', 'distância do 2º: ' + F(xa + 2 * vx * ta, 1) + ' m'], 255);
    }
  };

  /* P19 · caminhão vira de norte para leste */
  FIG.caminhao = {
    dur: 4, params: [{ id: 'vi', l: 'vᵢ (norte)', min: 10, max: 80, st: 1, v: 41, u: 'km/h', d: 0 }, { id: 'vf', l: 'v_f (leste)', min: 10, max: 80, st: 1, v: 51, u: 'km/h', d: 0 }],
    dica: 'Δp = pf − pi: some ao pf o vetor oposto ao pi. Por isso Δp aponta para leste e um pouco para o sul.',
    draw(g, W, H, P, t) {
      const m = 2100, vi = P.vi / 3.6, vf = P.vf / 3.6, pi = m * vi, pf = m * vf;
      g.fillStyle = '#E9EEF3'; g.fillRect(60, 40, 70, 300); g.fillRect(60, 40, 280, 70);
      const u = t / 4; let x, y, ang;
      if (u < .45) { x = 95; y = 330 - u / .45 * 230; ang = -Math.PI / 2; } else if (u < .6) { const a = (u - .45) / .15 * Math.PI / 2; x = 135 - 40 * Math.cos(a); y = 100 - 40 * Math.sin(a) + 0; ang = -Math.PI / 2 + a; } else { x = 135 + (u - .6) / .4 * 190; y = 60 + 15; ang = 0; }
      g.save(); g.translate(x, y); g.rotate(ang + Math.PI / 2); box(g, -10, -18, 20, 36, C.roy); g.restore();
      txt(g, 'N ↑', 40, 30, C.ink2, '700 13px Inter'); txt(g, 'L →', 350, 135, C.ink2, '700 13px Inter');
      const o = [520, 250], k = 2.4e-3 * 1.3;
      arrow(g, o[0], o[1], o[0], o[1] - pi * k, C.ink2, 'pᵢ'); arrow(g, o[0], o[1], o[0] + pf * k, o[1], C.roy, 'pf');
      g.setLineDash([4, 4]); arrow(g, o[0], o[1], o[0], o[1] + pi * k, C.ink2, '−pᵢ', 1.6); g.setLineDash([]);
      arrow(g, o[0], o[1], o[0] + pf * k, o[1] + pi * k, C.ouro, 'Δp', 3.2);
      const dK = .5 * m * (vf * vf - vi * vi), dp = Math.hypot(pf, pi), an = Math.atan2(pi, pf) * 180 / Math.PI;
      panel(g, 400, 14, ['ΔK = ' + F(dK / 1000, 1) + ' kJ', '|Δp| = ' + F(dp / 1000, 1) + '·10³ kg·m/s', 'sentido: ' + F(an, 0) + '° ao sul do leste'], 300);
    }
  };

  /* P23 · mergulho de barriga */
  FIG.mergulho = {
    dur: 2.4, params: [{ id: 'h', l: 'altura', min: 3, max: 15, st: .5, v: 12, u: 'm' }, { id: 'm', l: 'massa estimada', min: 50, max: 100, st: 1, v: 70, u: 'kg', d: 0 }],
    dica: 'O impulso da água é o que tira todo o momento do mergulhador: J = m·v (para cima), com v = √(2gh).',
    draw(g, W, H, P, t) {
      const gr = 9.8, v = Math.sqrt(2 * gr * P.h), tq = v / gr, s = 330 / 15, top = 30, wy = top + 15 * s;
      g.fillStyle = '#B8C4D0'; g.fillRect(70, top + (15 - P.h) * s, 60, 6); g.fillRect(96, top + (15 - P.h) * s, 8, P.h * s);
      g.fillStyle = 'rgba(90,169,230,.45)'; g.fillRect(140, wy - 12, 140, 12); g.strokeStyle = C.ink2; g.strokeRect(140, wy - 12, 140, 12);
      let y; if (t < tq) y = top + (15 - P.h) * s + .5 * gr * t * t * s; else y = Math.min(wy - 4, wy - 12 + (t - tq) * 30);
      const x = t < tq ? 130 + (t / tq) * 70 : 200; g.fillStyle = C.roy; g.beginPath(); g.ellipse(x, y - 4, 22, 6, 0, 0, 7); g.fill();
      txt(g, 'tanque de 30 cm', 210, wy + 14, C.ink2, '600 12px Inter');
      const J = P.m * v, bh = J / 1400 * 220;
      box(g, 420, 330 - bh, 70, bh, C.ouro); txt(g, 'J = ' + F(J, 0) + ' N·s', 455, 330 - bh - 14, C.ouro, '700 14px Inter'); g.strokeStyle = C.ink2; g.beginPath(); g.moveTo(400, 330); g.lineTo(520, 330); g.stroke();
      panel(g, 520, 30, ['v ao chegar na água = ' + F(v, 1) + ' m/s', 'p = m·v = ' + F(J, 0) + ' kg·m/s', 'impulso da água = ' + F(J, 0) + ' N·s'], 190);
    }
  };

  /* P34 · lagarto basilisco */
  FIG.lagarto = {
    dur: 1.2, params: [{ id: 'v', l: 'velocidade da pata', min: .5, max: 5, st: .1, v: 1.5, u: 'm/s' }],
    dica: 'Compare as barras: a batida dá um impulso pequeno perto do que a gravidade "tira" num passo. O resto vem de empurrar a água para baixo.',
    draw(g, W, H, P, t) {
      const mp = .003, M = .09, Jb = mp * P.v, Jg = M * 9.8 * .6;
      g.fillStyle = 'rgba(90,169,230,.4)'; g.fillRect(0, 260, 360, 140);
      const ph = (t % .6) / .6, fy = 240 + Math.sin(ph * Math.PI * 2) * 30;
      g.fillStyle = '#5C8A3A'; g.beginPath(); g.ellipse(170, 190, 70, 22, -.1, 0, 7); g.fill(); g.beginPath(); g.arc(245, 175, 16, 0, 7); g.fill();
      g.strokeStyle = '#5C8A3A'; g.lineWidth = 6; g.beginPath(); g.moveTo(150, 205); g.lineTo(150, fy); g.stroke(); g.beginPath(); g.moveTo(195, 205); g.lineTo(195, 480 - fy); g.stroke();
      g.lineWidth = 3; g.beginPath(); g.moveTo(100, 195); g.quadraticCurveTo(50, 200, 20, 230); g.stroke();
      const sc = 240 / Jg, base = 340;
      [['batida (m·v)', Jb, C.roy, 430], ['gravidade (Mg·Δt)', Jg, C.bad, 560]].forEach(([l, J, c, x]) => { box(g, x, base - J * sc, 70, Math.max(1, J * sc), c); txt(g, F(J * 1000, 1) + ' mN·s', x + 35, base - J * sc - 14, c, '700 13px Inter'); txt(g, l, x + 35, base + 16, C.ink, '600 12px Inter'); });
      panel(g, 400, 14, ['batida = ' + F(100 * Jb / Jg, 1) + ' % do necessário', 'logo, quem segura o lagarto é', 'principalmente o empurrão (afundar a pata)'], 300);
    }
  };

  /* P41 · foguete de duas pontas */
  FIG.foguete = {
    dur: 2.8, auto: false,
    dica: 'Arraste o tempo: em t = 0 sai o bloco E (C anda para a direita); em t = 0,80 s sai o D (C passa a andar para a esquerda).',
    draw(g, W, H, P, t) {
      const s = 150, O = [W / 2 - 40, 210], X = x => O[0] + x * s;
      g.strokeStyle = C.ink2; g.lineWidth = 1.5; g.beginPath(); g.moveTo(20, O[1] + 30); g.lineTo(W - 20, O[1] + 30); g.stroke();
      for (let k = -2; k <= 2; k += .5) { g.beginPath(); g.moveTo(X(k), O[1] + 26); g.lineTo(X(k), O[1] + 34); g.stroke(); txt(g, F(k, 1), X(k), O[1] + 48, C.ink2, '11px Inter'); }
      const V1 = .6, vE = V1 - 3, vC2 = -.15, vD = vC2 + 3;
      const xC = t < .8 ? V1 * t : V1 * .8 + vC2 * (t - .8), xE = -.25 + vE * t, xD = t < .8 ? .25 + V1 * t : .25 + V1 * .8 + vD * (t - .8);
      const vC = t < .8 ? V1 : vC2;
      const bx = (x, w, c, l) => box(g, X(x) - w / 2, O[1] - 30, w, 58, c, l);
      bx(xC, 60, '#9CC8EA', 'C'); bx(xE, 26, '#F2C996', 'E'); bx(xD, 26, '#F2C996', 'D');
      arrow(g, X(xC), O[1] - 46, X(xC) + vC * 120, O[1] - 46, C.roy); txt(g, 'v_C = ' + F(vC, 2) + ' m/s', X(xC), O[1] - 66, C.roy, '700 13px Inter');
      panel(g, 14, 14, ['t = ' + F(t, 2) + ' s', 'posição de C = ' + F(xC, 3) + ' m', 'velocidade de C = ' + F(vC, 2) + ' m/s'], 220);
    }
  };

  /* P57 · bola presa no canhão de mola */
  FIG.canhaomola = {
    dur: 3, params: [{ id: 'm', l: 'm (bola)', min: 20, max: 200, st: 5, v: 60, u: 'g', d: 0 }, { id: 'M', l: 'M (canhão)', min: 60, max: 600, st: 10, v: 240, u: 'g', d: 0 }, { id: 'vi', l: 'vᵢ', min: 5, max: 30, st: 1, v: 22, u: 'm/s', d: 0 }],
    dica: 'No fim, bola e canhão andam juntos (colisão perfeitamente inelástica). A energia "sumida" da cinética ficou guardada na mola.',
    draw(g, W, H, P, t) {
      const m = P.m / 1000, M = P.M / 1000, V = m * P.vi / (m + M), Ki = .5 * m * P.vi * P.vi, Kf = .5 * (m + M) * V * V, fr = 1 - Kf / Ki;
      const tc = 1, u = t < tc ? 0 : Math.min(1, (t - tc) / .5);
      const cx = 200 + (t > tc ? (t - tc) * V * 14 : 0), y = 180;
      g.fillStyle = '#E4EAF1'; g.fillRect(0, y + 40, W, 30);
      box(g, cx - 20, y + 10, 40, 30, '#8FA3B8'); box(g, cx - 70, y - 22, 190, 30, '#9CC8EA');
      const sl = 110 - 50 * u; g.strokeStyle = C.ink2; g.lineWidth = 2; g.beginPath(); for (let k = 0; k <= 16; k++) { const xx = cx - 60 + k * sl / 16; g.lineTo(xx, y - 7 + (k % 2 ? -8 : 8)); } g.stroke();
      const bx = t < tc ? 640 - (640 - (cx - 60 + 110 + 10)) * (t / tc) : cx - 60 + sl + 10; ball(g, bx, y - 7, 11, C.roy);
      if (t < tc) arrow(g, bx - 16, y - 40, bx - 70, y - 40, C.roy, 'vᵢ');
      const bars = [['K inicial', Ki, C.roy], ['K final', Kf, C.ok], ['mola', Ki - Kf, C.ouro]], sc = 180 / Ki;
      bars.forEach(([l, v, c], i) => { const x = 420 + i * 95, hh = (i === 0 ? v : v * (t > tc ? u : 0)) * sc; box(g, x, 380 - hh, 60, Math.max(1, hh), c); txt(g, l, x + 30, 392, C.ink, '600 12px Inter'); txt(g, F(i === 0 ? v : v * u, 1) + ' J', x + 30, 380 - hh - 12, c, '700 12px Inter'); });
      panel(g, 14, 290, ['V comum = ' + F(V, 2) + ' m/s', 'fração na mola = ' + F(fr, 2) + ' = M/(m+M)'], 240);
    }
  };

  window.FIG = FIG; window.FIGU = { arrow, txt, ball, box, grid, panel, C, F, HAND, UI };
  const st = document.createElement('style'); st.textContent = '.qp-fig{margin:12px auto 6px;max-width:760px}.qf-ct{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 14px;margin-top:8px;font:600 .82rem Inter,system-ui,sans-serif;color:#14254A;text-shadow:none}.qf-ct button{font:700 .8rem Inter,system-ui,sans-serif;border:1.5px solid #C9D6EA;background:#fff;border-radius:8px;padding:5px 10px;cursor:pointer;color:#14254A}.qf-ct button:hover,.qf-ct button.on{border-color:#2453C7;color:#2453C7}.qf-ct label{display:flex;align-items:center;gap:6px}.qf-ct input[type=range]{width:120px;accent-color:#2453C7}.qf-ct b{color:#B7791F;min-width:4.5em;text-align:left}.qf-dica{font:500 .85rem/1.45 Inter,system-ui,sans-serif;color:#5B6B86;max-width:60ch;margin:6px auto 0;text-shadow:none}';
  document.head.appendChild(st);
  const go = () => document.querySelectorAll('.qp-fig[data-fig]').forEach(el => { if (!el.dataset.on && FIG[el.dataset.fig]) { el.dataset.on = 1; mount(el); } });
  window.FIG_MOUNT = go; go();
})();
