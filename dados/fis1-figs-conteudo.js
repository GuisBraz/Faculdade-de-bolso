/* Física I · figuras interativas do conteúdo do Módulo 3 (aula de 07/12: rolamento e momento angular) */
(function () {
  const FIG = window.FIG, U = window.FIGU; if (!FIG || !U) return;
  const { arrow, txt, ball, panel, C } = U;
  /* Rolamento = rotação pura + translação pura (as três rodas do quadro) */
  FIG.f_rol = {
    W: 720, H: 330, dur: 1000, speed: 1,
    toggles: [{ id: 'rot', v: true, l: v => (v ? '✓' : '✗') + ' rotação pura' }, { id: 'tra', v: true, l: v => (v ? '✓' : '✗') + ' translação pura' }],
    dica: 'Ligue só a rotação: o topo anda +v e o chão −v. Ligue só a translação: todos os pontos andam v. Ligue as duas: somando, o topo anda 2v e o ponto de contato P fica parado (v = 0).',
    init() { return { x: 0, th: 0 }; },
    step(P, S, dt) { const v = 1.2, R = 70; if (P.tra) S.x = S.x + v * dt * 60; if (P.rot) S.th += v * dt * 60 / R; },
    draw(g, W, H, P, t, S) {
      const R = 70, gy = 250, cx = 110 + ((S.x || 0) % (W - 300)), cy = gy - R, sc = 55;
      g.strokeStyle = C.ink2; g.lineWidth = 2; g.beginPath(); g.moveTo(0, gy); g.lineTo(W, gy); g.stroke();
      [cx].forEach(X => {
        g.strokeStyle = '#0C8587'; g.lineWidth = 5; g.beginPath(); g.arc(X, cy, R, 0, 7); g.stroke();
        for (let k = 0; k < 3; k++) { const a = S.th + k * 2.094; g.lineWidth = 2; g.beginPath(); g.moveTo(X, cy); g.lineTo(X + R * Math.cos(a), cy + R * Math.sin(a)); g.stroke(); }
        ball(g, X, cy, 4, C.ink);
        const vr = P.rot ? 1 : 0, vt = P.tra ? 1 : 0;
        [['topo', -R, vt + vr], ['centro', 0, vt], ['P', R, vt - vr]].forEach(([l, dy, v]) => {
          const y = cy + dy; ball(g, X, y, 5, l === 'P' ? '#6447BE' : C.roy);
          if (Math.abs(v) > .01) arrow(g, X, y, X + v * sc, y, '#D9531A', (v === 2 ? '2v' : v === -1 ? '−v' : 'v'), 3);
          else if (l !== 'centro' || vt) txt(g, 'v = 0', X + 30, y + (l === 'P' ? 14 : 0), '#6447BE', '700 13px Inter');
        });
      });
      const nome = P.rot && P.tra ? 'Rolamento (rotação + translação)' : P.rot ? 'Rotação pura' : P.tra ? 'Translação pura' : 'Parada';
      panel(g, 14, 14, [nome, P.rot && P.tra ? 'v_cm = ω·R · topo 2v_cm · contato P: v = 0' : P.rot ? 'topo +v, centro 0, chão −v' : P.tra ? 'todos os pontos andam v_cm' : '—']);
    }
  };
  /* Conservação: I0·ω0 = If·ωf (patinadora) */
  FIG.f_cons = {
    W: 720, H: 320, dur: 1000, reinit: false,
    params: [{ id: 'b', l: 'braços', min: 0, max: 1, st: .01, v: 1, d: 2 }],
    dica: 'Arraste "braços" de 1 (abertos) para 0 (recolhidos): o I diminui e o ω aumenta na mesma proporção, porque L = I·ω não muda (torque externo zero).',
    init() { return { a: 0 }; },
    step(P, S, dt) { const I = 1.2 + 1.8 * P.b; S.a += (6 / I) * dt; },
    draw(g, W, H, P, t, S) {
      const I = 1.2 + 1.8 * P.b, w = 6 / I, cx = 220, cy = 170, r = 30 + 110 * P.b;
      g.strokeStyle = 'rgba(20,37,74,.15)'; g.beginPath(); g.ellipse(cx, cy + 110, 150, 20, 0, 0, 7); g.stroke();
      g.fillStyle = C.roy; g.beginPath(); g.ellipse(cx, cy, 22, 60, 0, 0, 7); g.fill(); ball(g, cx, cy - 75, 16, '#F2C996');
      [0, Math.PI].forEach(o => { const a = S.a + o, x = cx + r * Math.cos(a), y = cy - 20 + r * Math.sin(a) * .25; g.strokeStyle = C.roy; g.lineWidth = 7; g.beginPath(); g.moveTo(cx, cy - 20); g.lineTo(x, y); g.stroke(); ball(g, x, y, 9, '#F2C996'); });
      panel(g, 430, 30, ['I = ' + I.toFixed(2).replace('.', ',') + ' kg·m²', 'ω = ' + w.toFixed(2).replace('.', ',') + ' rad/s', 'L = I·ω = 6,00 kg·m²/s (constante)', 'K = ½Iω² = ' + (I * w * w / 2).toFixed(1).replace('.', ',') + ' J'], 260);
    }
  };
  window.FIG_MOUNT && FIG_MOUNT();
})();
/* ===== mais exemplos interativos do Módulo 3 ===== */
(function () {
  const FIG = window.FIG, U = window.FIGU; if (!FIG || !U) return;
  const { arrow, txt, ball, box, panel, C } = U;
  const f = (v, d) => v.toFixed(d === undefined ? 2 : d).replace('.', ',');
  const H = "700 13px Inter";

  /* 1 · centro de massa: gangorra com duas massas */
  FIG.f_cm = { W: 720, H: 300,
    params: [{ id: 'm1', l: 'm₁', min: .5, max: 10, st: .5, v: 2, u: 'kg' }, { id: 'm2', l: 'm₂', min: .5, max: 10, st: .5, v: 6, u: 'kg' }, { id: 'd', l: 'distância', min: 1, max: 6, st: .1, v: 4, u: 'm' }],
    dica: 'O apoio fica sempre no CM: a barra equilibra ali. Repare que o CM puxa para o lado da massa maior, e que x_CM = m₂·d / (m₁ + m₂).',
    draw(g, W, H0, P) {
      const s = 90, x0 = 110, y = 150, xc = P.m2 * P.d / (P.m1 + P.m2);
      g.strokeStyle = C.ink2; g.lineWidth = 6; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + P.d * s, y); g.stroke();
      const r1 = 10 + 3 * Math.sqrt(P.m1), r2 = 10 + 3 * Math.sqrt(P.m2);
      ball(g, x0, y - r1, r1, C.cel, f(P.m1, 1)); ball(g, x0 + P.d * s, y - r2, r2, C.roy, f(P.m2, 1));
      const X = x0 + xc * s; g.fillStyle = C.ouro; g.beginPath(); g.moveTo(X, y + 4); g.lineTo(X - 18, y + 40); g.lineTo(X + 18, y + 40); g.closePath(); g.fill();
      txt(g, 'CM', X, y + 56, C.ouro, H);
      g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y + 80); g.lineTo(x0 + P.d * s, y + 80); g.stroke();
      txt(g, 'x = 0', x0, y + 95, C.ink2, '12px Inter'); txt(g, 'x = ' + f(P.d, 1), x0 + P.d * s, y + 95, C.ink2, '12px Inter');
      panel(g, W - 260, 14, ['x_CM = (m₁·0 + m₂·d)/(m₁ + m₂)', '= ' + f(P.m2, 1) + '·' + f(P.d, 1) + ' / ' + f(P.m1 + P.m2, 1), '= ' + f(xc) + ' m'], 245);
    } };

  /* 2 · colisão 2D elástica entre discos iguais */
  FIG.f_col2d = { W: 720, H: 340, dur: 4, auto: false,
    params: [{ id: 'b', l: 'mira (desvio)', min: 0, max: .95, st: .01, v: .5, d: 2 }],
    dica: 'Com massas iguais e choque elástico, os dois sempre saem formando 90° entre si. Em x e em y, o momento total antes = depois (veja as somas no painel).',
    draw(g, W, H0, P, t) {
      const r = 22, v = 160, yb = 170, xb = 380, phi = Math.asin(P.b), tc = (xb - 60 - 2 * r * Math.cos(phi)) / v;
      const ya = yb - 2 * r * P.b; let ax, ay, bx = xb, by = yb, va = [v, 0], vb = [0, 0];
      if (t < tc) { ax = 60 + v * t; ay = ya; }
      else { const T = t - tc; const ca = Math.cos(phi), sa = Math.sin(phi);
        vb = [v * ca * ca, v * ca * sa]; va = [v - vb[0], -vb[1]];
        const axc = 60 + v * tc; ax = axc + va[0] * T; ay = ya - va[1] * T; bx = xb + vb[0] * T; by = yb - vb[1] * T;
        const ex = va[0] * vb[0] + va[1] * vb[1]; if (P.b > .02 && P.b < .99) txt(g, Math.abs(ex) < 1 ? 'ângulo entre eles: 90°' : '', 560, 300, C.ok, H); }
      g.setLineDash([4, 4]); g.strokeStyle = C.line; g.beginPath(); g.moveTo(0, ya); g.lineTo(W, ya); g.stroke(); g.setLineDash([]);
      ball(g, ax, ay, r, C.cel, 'A'); ball(g, bx, by, r, C.roy, 'B');
      if (Math.hypot(...va) > 1) arrow(g, ax, ay, ax + va[0] * .4, ay - va[1] * .4, C.ouro, '', 3);
      if (Math.hypot(...vb) > 1) arrow(g, bx, by, bx + vb[0] * .4, by - vb[1] * .4, C.ouro, '', 3);
      const px = (va[0] + vb[0]) / v, py = (va[1] + vb[1]) / v;
      panel(g, 14, 14, ['massas iguais (m), v = 1 antes', 'p_x total = ' + f(px) + '·m·v (era 1)', 'p_y total = ' + f(Math.abs(py) < 1e-9 ? 0 : py) + '·m·v (era 0)'], 250);
    } };

  /* 3 · foguete: v = v_rel · ln(Mi/Mf) */
  FIG.f_fog = { W: 720, H: 320, dur: 6, auto: false,
    params: [{ id: 'u', l: 'v_rel (gás)', min: 500, max: 4000, st: 100, v: 2000, u: 'm/s', d: 0 }, { id: 'mf', l: 'massa final', min: 10, max: 90, st: 1, v: 25, u: '% de Mi', d: 0 }],
    dica: 'O foguete ganha velocidade jogando massa para trás. Quanto mais massa queima (Mf pequena) e mais rápido o gás sai, maior a velocidade final: v = v_rel·ln(Mi/Mf).',
    draw(g, W, H0, P, t) {
      const k = Math.min(1, t / 5), M = 1 - (1 - P.mf / 100) * k, v = P.u * Math.log(1 / M), vmax = P.u * Math.log(100 / P.mf);
      const x = 60 + 380 * k * k;
      box(g, x, 120, 90, 40, '#DCE3EC'); g.fillStyle = C.roy; g.fillRect(x + 4, 124, 82 * M, 32); g.fillStyle = C.bad; g.beginPath(); g.moveTo(x + 90, 120); g.lineTo(x + 120, 140); g.lineTo(x + 90, 160); g.fill();
      if (k < 1 && t > 0) for (let i = 0; i < 8; i++) ball(g, x - 8 - i * 12 - (t * 80 % 12), 140 + Math.sin(i * 2 + t * 9) * 6, 4, '#F2C996');
      txt(g, 'combustível', x + 45, 180, C.ink2, '12px Inter');
      const gx = 470, gy = 290, gw = 230, gh = 120; g.strokeStyle = C.ink2; g.lineWidth = 1.2; g.beginPath(); g.moveTo(gx, gy - gh); g.lineTo(gx, gy); g.lineTo(gx + gw, gy); g.stroke();
      g.strokeStyle = C.ouro; g.lineWidth = 2.4; g.beginPath(); for (let i = 0; i <= 60 * k; i++) { const kk = i / 60, MM = 1 - (1 - P.mf / 100) * kk, vv = P.u * Math.log(1 / MM); const X = gx + kk * gw, Y = gy - vv / (vmax || 1) * gh * .9; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke();
      txt(g, 'v × tempo', gx + gw / 2, gy - gh - 10, C.ink2, '12px Inter');
      panel(g, 14, 14, ['massa agora = ' + f(M * 100, 0) + ' % de Mi', 'v = v_rel·ln(Mi/M) = ' + f(v, 0) + ' m/s', 'v final = ' + f(vmax, 0) + ' m/s'], 260);
    } };

  /* 4 · rotação com α constante */
  FIG.f_rotvar = { W: 720, H: 330, dur: 8, reinit: true,
    params: [{ id: 'w0', l: 'ω₀', min: 0, max: 4, st: .1, v: 1, u: 'rad/s' }, { id: 'al', l: 'α', min: -1, max: 1, st: .05, v: .4, u: 'rad/s²' }, { id: 'r', l: 'raio do ponto', min: .2, max: 1, st: .05, v: .8, u: 'm' }],
    dica: 'As 5 equações da linha reta, girando: ω = ω₀ + αt e θ = ω₀t + ½αt². O ponto tem v = ω·r, aceleração tangencial a_t = α·r e centrípeta a_c = ω²·r.',
    draw(g, W, H0, P, t) {
      const w = P.w0 + P.al * t, th = P.w0 * t + P.al * t * t / 2, cx = 190, cy = 170, R = 120, rp = R * P.r;
      g.strokeStyle = '#0C8587'; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      for (let k = 0; k < 4; k++) { const a = -th + k * Math.PI / 2; g.strokeStyle = 'rgba(12,133,135,.4)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); g.stroke(); }
      const a = -th, px = cx + rp * Math.cos(a), py = cy + rp * Math.sin(a); ball(g, px, py, 7, C.ouro);
      const vv = w * P.r, tx = Math.sin(a), ty = -Math.cos(a);
      if (Math.abs(vv) > .01) arrow(g, px, py, px + tx * vv * 40 * Math.sign(1), py + ty * vv * 40, C.roy, 'v', 2.6);
      arrow(g, px, py, px + (cx - px) * Math.min(.9, w * w * P.r / 20), py + (cy - py) * Math.min(.9, w * w * P.r / 20), C.bad, 'a_c', 2);
      panel(g, 400, 20, ['t = ' + f(t) + ' s', 'ω = ω₀ + αt = ' + f(w) + ' rad/s', 'θ = ω₀t + ½αt² = ' + f(th) + ' rad (' + f(th / (2 * Math.PI), 2) + ' voltas)', 'v = ω·r = ' + f(vv) + ' m/s', 'a_t = α·r = ' + f(P.al * P.r) + ' m/s²', 'a_c = ω²·r = ' + f(w * w * P.r) + ' m/s²'], 300);
    } };

  /* 5 · momento de inércia: mesmo torque em aro, disco e esfera */
  FIG.f_iner = { W: 720, H: 300, dur: 6, reinit: true,
    params: [{ id: 'tau', l: 'torque igual nos três', min: .5, max: 4, st: .1, v: 2, u: 'N·m' }],
    dica: 'Mesma massa (2 kg), mesmo raio (0,5 m) e mesmo torque: quem tem menor I acelera mais (α = τ/I). A massa longe do eixo (aro) "resiste" mais ao giro.',
    draw(g, W, H0, P, t) {
      const M = 2, R = .5, L = [['aro', 1, '#6447BE'], ['disco', .5, '#0C8587'], ['esfera', .4, C.roy]];
      L.forEach(([n, k, col], i) => { const I = k * M * R * R, al = P.tau / I, th = al * t * t / 2, cx = 120 + i * 230, cy = 130, r = 70;
        g.strokeStyle = col; g.lineWidth = n === 'aro' ? 7 : 2; g.fillStyle = n === 'aro' ? 'transparent' : col + '33'; g.beginPath(); g.arc(cx, cy, r, 0, 7); n !== 'aro' && g.fill(); g.stroke();
        g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + r * Math.cos(-th), cy + r * Math.sin(-th)); g.stroke();
        txt(g, n, cx, cy + 92, col, H); txt(g, 'I = ' + f(I, 3) + ' kg·m²', cx, cy + 112, C.ink, '12px Inter');
        txt(g, 'α = ' + f(al, 1) + ' rad/s² · ω = ' + f(al * t, 1), cx, cy + 130, C.ink2, '12px Inter'); });
    } };

  /* 6 · torque na chave de boca */
  FIG.f_torque = { W: 720, H: 320,
    params: [{ id: 'F', l: 'força', min: 10, max: 200, st: 5, v: 100, u: 'N', d: 0 }, { id: 'r', l: 'onde segura', min: .05, max: .4, st: .01, v: .3, u: 'm' }, { id: 'ang', l: 'ângulo φ', min: 0, max: 180, st: 1, v: 90, u: '°', d: 0 }],
    dica: 'τ = r·F·sen φ. Segurar na ponta (r grande) e puxar perpendicular (φ = 90°) dá o maior torque. Puxar na direção da chave (φ = 0° ou 180°) dá torque zero.',
    draw(g, W, H0, P) {
      const cx = 140, cy = 170, s = 900, x = cx + P.r * s, ph = P.ang * Math.PI / 180, tau = P.r * P.F * Math.sin(ph);
      g.fillStyle = '#8FA3B8'; g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.lineTo(cx + 26 * Math.cos(a), cy + 26 * Math.sin(a)); } g.fill(); txt(g, 'porca', cx, cy + 46, C.ink2, '12px Inter');
      box(g, cx + 20, cy - 10, .42 * s, 20, '#C9D3DE');
      ball(g, x, cy, 8, C.ouro);
      const L = P.F * .6; arrow(g, x, cy, x + L * Math.cos(ph), cy - L * Math.sin(ph), C.roy, 'F', 3);
      g.strokeStyle = C.ink2; g.beginPath(); g.arc(x, cy, 30, -ph, 0, ph < 0); g.stroke(); txt(g, 'φ', x + 40, cy - 14, C.ink2, H);
      panel(g, 430, 210, ['τ = r·F·sen φ', '= ' + f(P.r) + ' · ' + f(P.F, 0) + ' · sen ' + f(P.ang, 0) + '°', '= ' + f(tau, 1) + ' N·m' + (Math.abs(tau) < .05 ? ' (não gira!)' : '')], 260);
    } };

  /* 7 · corrida na rampa: aro, disco, esfera e bloco sem atrito */
  FIG.f_rampa = { W: 720, H: 360, dur: 3, reinit: true,
    params: [{ id: 'th', l: 'inclinação', min: 10, max: 60, st: 1, v: 30, u: '°', d: 0 }],
    dica: 'Mesma rampa de 4 m para os quatro. a = g·sen θ / (1 + I_cm/MR²): o bloco sem atrito não gira e chega primeiro; entre os que rolam, a esfera ganha, depois o disco e por último o aro.',
    draw(g, W, H0, P, t) {
      const th = P.th * Math.PI / 180, L = 4, vis = Math.min(th, .45), x0 = 40, x1 = 420, lane = 82;
      const objs = [['bloco (sem atrito)', 0, C.bad], ['esfera maciça', .4, C.roy], ['disco', .5, '#0C8587'], ['aro', 1, '#6447BE']];
      objs.forEach(([n, c, col], i) => {
        const yb = 75 + i * lane, ya = yb - (x1 - x0) * Math.tan(vis) * .35;
        g.fillStyle = '#E4EAF1'; g.beginPath(); g.moveTo(x0, ya); g.lineTo(x1, yb); g.lineTo(x0, yb); g.closePath(); g.fill();
        const a = 9.8 * Math.sin(th) / (1 + c), d = Math.min(L, a * t * t / 2), k = d / L, tf = Math.sqrt(2 * L / a);
        const px = x0 + (x1 - x0) * k, py = ya + (yb - ya) * k, R = 11, ang = Math.atan2(yb - ya, x1 - x0);
        const cx = px + Math.sin(ang) * R, cy = py - Math.cos(ang) * R;
        if (c === 0) { g.save(); g.translate(cx, cy); g.rotate(ang); box(g, -11, -11, 22, 22, col); g.restore(); }
        else { const rot = d / .11; ball(g, cx, cy, R, c === 1 ? '#fff' : col); if (c === 1) { g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R - 2, 0, 7); g.stroke(); }
          g.strokeStyle = c === 1 ? col : '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * Math.cos(rot), cy + R * Math.sin(rot)); g.stroke(); }
        txt(g, n, 470, yb - 22, col, H, 'left'); txt(g, 'a = ' + f(a) + ' m/s² · chega em ' + f(tf) + ' s' + (d >= L ? ' ✓' : ''), 470, yb - 4, C.ink, '12px Inter', 'left');
      });
    } };
  /* 8 · momento angular de quem anda em linha reta */
  FIG.f_lin = { W: 720, H: 320, dur: 5, reinit: true,
    params: [{ id: 'd', l: 'distância r⊥', min: .5, max: 3, st: .1, v: 2, u: 'm' }, { id: 'v', l: 'v', min: .5, max: 3, st: .1, v: 1.5, u: 'm/s' }],
    dica: 'Mesmo andando em linha reta, a partícula tem momento angular em relação à origem O. Ele fica constante: r cresce, mas sen φ diminui na mesma proporção, e r·sen φ = r⊥ não muda.',
    draw(g, W, H0, P, t) {
      const m = 2, s = 70, ox = 120, oy = 270, x = -3 + P.v * t, X = ox + x * s, Y = oy - P.d * s;
      g.setLineDash([5, 5]); g.strokeStyle = C.line; g.beginPath(); g.moveTo(20, Y); g.lineTo(W - 20, Y); g.stroke(); g.setLineDash([]);
      ball(g, ox, oy, 5, C.ink); txt(g, 'O', ox - 14, oy + 10, C.ink, H);
      g.strokeStyle = C.ouro; g.lineWidth = 2; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox, Y); g.stroke(); g.setLineDash([]); txt(g, 'r⊥', ox - 18, (oy + Y) / 2, C.ouro, H);
      arrow(g, ox, oy, X, Y, C.ink2, 'r', 1.6);
      ball(g, X, Y, 12, C.roy, 'm'); arrow(g, X + 12, Y, X + 12 + P.v * 40, Y, C.roy, 'v', 3);
      const r = Math.hypot(x, P.d), sphi = P.d / r;
      panel(g, 400, 160, ['r = ' + f(r) + ' m · sen φ = ' + f(sphi, 3), 'ℓ = m·r·v·sen φ = ' + f(m * r * P.v * sphi) + ' kg·m²/s', '= m·r⊥·v (constante, m = 2 kg)'], 300);
    } };

  /* 9 · carrossel: criança anda para o centro */
  FIG.f_carr = { W: 720, H: 330, loop: true, reinit: false,
    params: [{ id: 'r', l: 'criança a', min: 0, max: 2, st: .05, v: 2, u: 'm do eixo' }],
    dica: 'Carrossel I = 200 kg·m², criança de 25 kg. Sem torque externo, L = (I_c + m·r²)·ω fica constante: quando a criança anda para o centro, o I total cai e o carrossel gira mais rápido.',
    init() { return { a: 0 }; },
    step(P, S, dt) { const It = 200 + 25 * P.r * P.r; S.a += (300 / It) * dt; },
    draw(g, W, H0, P, t, S) {
      const It = 200 + 25 * P.r * P.r, w = 300 / It, cx = 200, cy = 165, R = 130;
      g.fillStyle = '#E8EEFB'; g.strokeStyle = C.roy; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.stroke();
      for (let k = 0; k < 6; k++) { const a = S.a + k * Math.PI / 3; g.strokeStyle = 'rgba(36,83,199,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); g.stroke(); }
      ball(g, cx, cy, 6, C.ink); const rr = P.r / 2 * (R - 14); ball(g, cx + rr * Math.cos(S.a), cy + rr * Math.sin(S.a), 13, C.ouro, '🙂' === '' ? '' : '');
      panel(g, 400, 30, ['I total = 200 + 25·r² = ' + f(It, 0) + ' kg·m²', 'ω = L / I = ' + f(w) + ' rad/s', 'L = 300 kg·m²/s (constante)', 'K = ½Iω² = ' + f(It * w * w / 2, 0) + ' J'], 290);
    } };
  window.FIG_MOUNT && FIG_MOUNT();
})();
