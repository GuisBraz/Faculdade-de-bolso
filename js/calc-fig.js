/* FACULDADE DE BOLSO · Cálculo II · figuras interativas das integrais duplas
   FIGC.reg(nome, {...})  → região no plano xy com a "setinha" (vertical = dy primeiro, horizontal = dx primeiro)
   FIGC.sol(nome, {...})  → sólido 3D (teto z = f(x, y) sobre a região), arraste para girar, caixinhas de Riemann */
(function () {
  const FIG = window.FIG, U = window.FIGU; if (!FIG || !U) return;
  const { arrow, txt, ball, panel, C, F, UI } = U;
  const fmt = v => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : F(v, 2)).replace('-', '−');

  /* ---------------- região 2D ----------------
     o: { xr:[x0,x1], yr:[y0,y1], I:{a,b,g1,g2} (tipo I) e/ou II:{c,d,h1,h2} (tipo II),
          partes: [{I:{..}} ...] (região em pedaços), curvas:[{f, lab, x:[a,b]} ou {fy, lab, y:[c,d]}], pts:[[x,y,'rótulo']],
          modo:'v'|'h', limV:(x)=>'texto', limH:(y)=>'texto', dica } */
  function reg(nome, o) {
    const parts = o.partes || [o];
    const inside = (x, y) => parts.some(p => (p.I && x >= p.I.a && x <= p.I.b && y >= p.I.g1(x) - 1e-9 && y <= p.I.g2(x) + 1e-9) || (p.II && y >= p.II.c && y <= p.II.d && x >= p.II.h1(y) - 1e-9 && x <= p.II.h2(y) + 1e-9));
    FIG[nome] = {
      W: 720, H: 420, dica: o.dica || 'Arraste a setinha: vertical = integrar primeiro em y; horizontal = primeiro em x. Onde ela entra e sai da região são os limites de dentro.',
      toggles: [{ id: 'h', v: o.modo === 'h', l: v => v ? '↔ setinha horizontal (dx primeiro)' : '↕ setinha vertical (dy primeiro)' }],
      params: [{ id: 'p', l: 'posição', min: 0, max: 1, st: .005, v: .45, d: 2 }], reinit: false,
      draw(g, W, H, P) {
        const [x0, x1] = o.xr, [y0, y1] = o.yr, L = 60, R = W - 30, T = 25, B = H - 45;
        const sx = (R - L) / (x1 - x0), sy = (B - T) / (y1 - y0), s = Math.min(sx, sy);
        const ox = L + ((R - L) - s * (x1 - x0)) / 2, oy = B - ((B - T) - s * (y1 - y0)) / 2;
        const X = x => ox + (x - x0) * s, Y = y => oy - (y - y0) * s, iX = px => x0 + (px - ox) / s, iY = py => y0 + (oy - py) / s;
        /* grade e eixos */
        const st = o.passo || 1; g.strokeStyle = 'rgba(20,37,74,.07)'; g.lineWidth = 1;
        for (let k = Math.ceil(x0 / st) * st; k <= x1; k += st) { g.beginPath(); g.moveTo(X(k), Y(y0)); g.lineTo(X(k), Y(y1)); g.stroke(); }
        for (let k = Math.ceil(y0 / st) * st; k <= y1; k += st) { g.beginPath(); g.moveTo(X(x0), Y(k)); g.lineTo(X(x1), Y(k)); g.stroke(); }
        g.strokeStyle = C.ink2; g.lineWidth = 1.5;
        if (y0 <= 0 && y1 >= 0) { g.beginPath(); g.moveTo(X(x0), Y(0)); g.lineTo(X(x1), Y(0)); g.stroke(); txt(g, 'x', X(x1) - 8, Y(0) - 12, C.ink2); }
        if (x0 <= 0 && x1 >= 0) { g.beginPath(); g.moveTo(X(0), Y(y0)); g.lineTo(X(0), Y(y1)); g.stroke(); txt(g, 'y', X(0) + 12, Y(y1) + 10, C.ink2); }
        for (let k = Math.ceil(x0 / st) * st; k <= x1 + 1e-9; k += st) if (Math.abs(k) > 1e-9) txt(g, fmt(k), X(k), Y(Math.max(y0, Math.min(y1, 0))) + 13, C.ink2, '11px Inter');
        for (let k = Math.ceil(y0 / st) * st; k <= y1 + 1e-9; k += st) if (Math.abs(k) > 1e-9) txt(g, fmt(k), X(Math.max(x0, Math.min(x1, 0))) - 14, Y(k), C.ink2, '11px Inter');
        /* região sombreada (amostragem) */
        g.fillStyle = 'rgba(90,169,230,.30)'; const px = 3;
        for (let a = X(x0); a < X(x1); a += px) for (let b = Y(y1); b < Y(y0); b += px) if (inside(iX(a + px / 2), iY(b + px / 2))) g.fillRect(a, b, px, px);
        /* curvas */
        (o.curvas || []).forEach((cv, i) => {
          g.strokeStyle = cv.cor || (i % 2 ? C.roy : C.ouro); g.lineWidth = 2.4; g.beginPath(); let first = true;
          if (cv.f) { const [a, b] = cv.x || [x0, x1]; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = cv.f(x); if (!isFinite(y) || y < y0 - 1 || y > y1 + 1) { first = true; continue; } first ? g.moveTo(X(x), Y(y)) : g.lineTo(X(x), Y(y)); first = false; } }
          else { const [c, d] = cv.y || [y0, y1]; for (let k = 0; k <= 200; k++) { const y = c + (d - c) * k / 200, x = cv.fy(y); if (!isFinite(x)) { first = true; continue; } first ? g.moveTo(X(x), Y(y)) : g.lineTo(X(x), Y(y)); first = false; } }
          g.stroke(); if (cv.lab) txt(g, cv.lab, X(cv.lx), Y(cv.ly), cv.cor || (i % 2 ? C.roy : C.ouro), "700 15px 'FDB Kalam',Kalam,cursive");
        });
        (o.pts || []).forEach(([x, y, l]) => { ball(g, X(x), Y(y), 4, C.ink); txt(g, l, X(x) + (o.ptdx || 0) + (x >= (x0 + x1) / 2 ? 30 : -30), Y(y) - 12, C.ink, '700 12px Inter'); });
        /* setinha */
        const hz = P.h;
        if (!hz) {
          const x = x0 + (x1 - x0) * P.p; let ys = []; let ins = false;
          for (let k = 0; k <= 600; k++) { const y = y0 + (y1 - y0) * k / 600, n = inside(x, y); if (n !== ins) { ys.push(y); ins = n; } } if (ins) ys.push(y1);
          g.setLineDash([5, 5]); g.strokeStyle = C.ink2; g.lineWidth = 1.2; g.beginPath(); g.moveTo(X(x), Y(y0)); g.lineTo(X(x), Y(y1)); g.stroke(); g.setLineDash([]);
          for (let k = 0; k + 1 < ys.length; k += 2) { arrow(g, X(x), Y(ys[k]) + 2, X(x), Y(ys[k + 1]), C.bad, '', 3); ball(g, X(x), Y(ys[k]), 4, C.ok); ball(g, X(x), Y(ys[k + 1]), 4, C.bad); }
          const n = Math.floor(ys.length / 2);
          panel(g, 12, 12, n ? ['x = ' + F(x, 2) + ' · a setinha entra em y = ' + F(ys[0], 2) + ' e sai em y = ' + F(ys[ys.length - 1], 2), o.limV ? 'limites de dentro: ' + o.limV(x) : (n > 1 ? 'atravessa a região ' + n + ' vezes: precisa dividir' : 'uma entrada e uma saída: serve')] : ['x = ' + F(x, 2) + ' · fora da região']);
        } else {
          const y = y0 + (y1 - y0) * P.p; let xs = []; let ins = false;
          for (let k = 0; k <= 600; k++) { const x = x0 + (x1 - x0) * k / 600, n = inside(x, y); if (n !== ins) { xs.push(x); ins = n; } } if (ins) xs.push(x1);
          g.setLineDash([5, 5]); g.strokeStyle = C.ink2; g.lineWidth = 1.2; g.beginPath(); g.moveTo(X(x0), Y(y)); g.lineTo(X(x1), Y(y)); g.stroke(); g.setLineDash([]);
          for (let k = 0; k + 1 < xs.length; k += 2) { arrow(g, X(xs[k]) - 2, Y(y), X(xs[k + 1]), Y(y), C.bad, '', 3); ball(g, X(xs[k]), Y(y), 4, C.ok); ball(g, X(xs[k + 1]), Y(y), 4, C.bad); }
          const n = Math.floor(xs.length / 2);
          panel(g, 12, 12, n ? ['y = ' + F(y, 2) + ' · a setinha entra em x = ' + F(xs[0], 2) + ' e sai em x = ' + F(xs[xs.length - 1], 2), o.limH ? 'limites de dentro: ' + o.limH(y) : (n > 1 ? 'atravessa a região ' + n + ' vezes: precisa dividir' : 'uma entrada e uma saída')] : ['y = ' + F(y, 2) + ' · fora da região']);
        }
      }
    };
  }

  /* ---------------- sólido 3D ----------------
     o: { f(x,y), I:{a,b,g1,g2} (região tipo I), zr:[z0,z1], esc:[sx,sy,sz], V: valor exato (texto), dica } */
  function sol(nome, o) {
    FIG[nome] = {
      W: 720, H: 440, dica: o.dica || 'Arraste para girar. Aumente as caixinhas: a soma dos volumes delas se aproxima da integral dupla.',
      params: [{ id: 'n', l: 'caixinhas por lado', min: 0, max: 24, st: 1, v: o.n0 === undefined ? 12 : o.n0, d: 0 }], reinit: false,
      init() { return { az: o.az === undefined ? -.55 : o.az, el: o.el || .42 }; },
      drag(dx, dy, P, S) { S.az += dx * .01; S.el = Math.max(.05, Math.min(1.45, S.el + dy * .01)); },
      draw(g, W, H, P, t, S) {
        const I = o.I, f = o.f, e = o.esc || [1, 1, 1];
        const cx = (I.a + I.b) / 2; let ymin = Infinity, ymax = -Infinity, zmax = 0;
        for (let k = 0; k <= 40; k++) { const x = I.a + (I.b - I.a) * k / 40; ymin = Math.min(ymin, I.g1(x)); ymax = Math.max(ymax, I.g2(x)); for (let j = 0; j <= 10; j++) { const y = I.g1(x) + (I.g2(x) - I.g1(x)) * j / 10; zmax = Math.max(zmax, f(x, y)); } }
        const cy = (ymin + ymax) / 2, span = Math.max((I.b - I.a) * e[0], (ymax - ymin) * e[1], zmax * e[2]) || 1, sc = 230 / span;
        const ca = Math.cos(S.az), sa = Math.sin(S.az), ce = Math.cos(S.el), se = Math.sin(S.el);
        const pr = (x, y, z) => { const X = (x - cx) * e[0], Y = (y - cy) * e[1], Z = z * e[2]; const u = X * ca - Y * sa, v = X * sa + Y * ca; return [W / 2 - 40 + u * sc, H / 2 + 70 - (Z * ce - v * se) * sc, v * ce + Z * se]; };
        const line = (pts, col, w, dash) => { g.strokeStyle = col; g.lineWidth = w || 1; g.setLineDash(dash || []); g.beginPath(); pts.forEach((p, i) => { const q = pr(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.stroke(); g.setLineDash([]); };
        /* eixos */
        const L = span / Math.max(...e) * .75;
        [[[0, 0, 0], [L + Math.max(0, I.b), 0, 0], 'x'], [[0, 0, 0], [0, L + Math.max(0, ymax), 0], 'y'], [[0, 0, 0], [0, 0, zmax * 1.25 + .1], 'z']].forEach(([a, b, l]) => { const p = pr(...a), q = pr(...b); arrow(g, p[0], p[1], q[0], q[1], C.ink2, l, 1.4); });
        /* base (região) */
        const N = 40, bord = [];
        for (let k = 0; k <= N; k++) { const x = I.a + (I.b - I.a) * k / N; bord.push([x, I.g1(x), 0]); }
        for (let k = N; k >= 0; k--) { const x = I.a + (I.b - I.a) * k / N; bord.push([x, I.g2(x), 0]); }
        g.fillStyle = 'rgba(90,169,230,.25)'; g.beginPath(); bord.forEach((p, i) => { const q = pr(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fill(); line(bord.concat([bord[0]]), C.cel, 1.6);
        /* caixinhas de Riemann (centro de cada célula dentro da região) */
        const n = P.n;
        if (n > 0) {
          const dx = (I.b - I.a) / n, dy = (ymax - ymin) / n; let soma = 0; const boxes = [];
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = I.a + (i + .5) * dx, y = ymin + (j + .5) * dy; if (y < I.g1(x) || y > I.g2(x)) continue; const z = f(x, y); soma += z * dx * dy; boxes.push([x - dx / 2, y - dy / 2, x + dx / 2, y + dy / 2, z]); }
          boxes.sort((A, B) => pr((A[0] + A[2]) / 2, (A[1] + A[3]) / 2, 0)[2] - pr((B[0] + B[2]) / 2, (B[1] + B[3]) / 2, 0)[2]);
          boxes.forEach(([xa, ya, xb, yb, z]) => {
            const fc = (pts, col) => { g.beginPath(); pts.forEach((p, i) => { const q = pr(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = 'rgba(20,37,74,.35)'; g.lineWidth = .7; g.stroke(); };
            fc([[xa, ya, 0], [xb, ya, 0], [xb, ya, z], [xa, ya, z]], 'rgba(36,83,199,.30)'); fc([[xb, ya, 0], [xb, yb, 0], [xb, yb, z], [xb, ya, z]], 'rgba(36,83,199,.38)');
            fc([[xa, yb, 0], [xb, yb, 0], [xb, yb, z], [xa, yb, z]], 'rgba(36,83,199,.30)'); fc([[xa, ya, 0], [xa, yb, 0], [xa, yb, z], [xa, ya, z]], 'rgba(36,83,199,.38)');
            fc([[xa, ya, z], [xb, ya, z], [xb, yb, z], [xa, yb, z]], 'rgba(183,121,31,.45)');
          });
          panel(g, W - 250, 14, [n + '×' + n + ' células · ' + boxes.length + ' caixas dentro', 'soma das caixas ≈ ' + F(soma, 3), 'valor exato = ' + (o.V || '?')], 236);
        } else panel(g, W - 250, 14, ['valor exato = ' + (o.V || '?'), 'arraste para girar'], 236);
        /* teto: faces translúcidas + malha */
        const M = 18;
        for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) {
          const xa = I.a + (I.b - I.a) * i / M, xb = I.a + (I.b - I.a) * (i + 1) / M, q = [[xa, j], [xb, j], [xb, j + 1], [xa, j + 1]].map(([x, jj]) => { const y = I.g1(x) + (I.g2(x) - I.g1(x)) * jj / M; return pr(x, y, f(x, y)); });
          g.beginPath(); q.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = 'rgba(242,201,76,.22)'; g.fill(); }
        for (let i = 0; i <= M; i++) { const x = I.a + (I.b - I.a) * i / M, pts = []; for (let j = 0; j <= M; j++) { const y = I.g1(x) + (I.g2(x) - I.g1(x)) * j / M; pts.push([x, y, f(x, y)]); } line(pts, 'rgba(183,121,31,.85)', 1.1); }
        for (let j = 0; j <= M; j++) { const pts = []; for (let i = 0; i <= M; i++) { const x = I.a + (I.b - I.a) * i / M, y = I.g1(x) + (I.g2(x) - I.g1(x)) * j / M; pts.push([x, y, f(x, y)]); } line(pts, 'rgba(183,121,31,.85)', 1.1); }
        /* paredes (contorno do teto até a base) */
        [0, .25, .5, .75, 1].forEach(k => { const x = I.a + (I.b - I.a) * k; [I.g1(x), I.g2(x)].forEach(y => line([[x, y, 0], [x, y, f(x, y)]], 'rgba(20,37,74,.35)', 1, [3, 3])); });
        if (o.rot) o.rot.forEach(([x, y, z, l]) => { const q = pr(x, y, z); ball(g, q[0], q[1], 3.5, C.ink); txt(g, l, q[0] + 30, q[1] - 10, C.ink, '700 12px Inter'); });
      }
    };
  }
  window.FIGC = { reg, sol };
})();
