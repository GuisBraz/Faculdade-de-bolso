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
