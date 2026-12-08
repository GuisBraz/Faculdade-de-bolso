/* Química · figuras interativas das atividades */
(function () {
  const FIG = window.FIG, U = window.FIGU; if (!FIG || !U) return;
  const { arrow, txt, ball, box, panel, C } = U;
  /* pilha Fe / Ag (ED3 q10) */
  FIG.q_pilha = { W: 720, H: 380, loop: true,
    toggles: [{ id: 'el', v: true, l: v => (v ? '✓' : '✗') + ' elétrons' }, { id: 'io', v: true, l: v => (v ? '✓' : '✗') + ' íons na ponte salina' }],
    dica: 'O ferro (ânodo, −) se dissolve e solta elétrons; eles vão pelo fio até a prata (cátodo, +), onde o Ag⁺ vira Ag metálica. Na ponte salina, cátions vão para o lado da prata e ânions para o lado do ferro.',
    init() { return { k: 0 }; },
    step(P, S, dt) { S.k += dt; },
    draw(g, W, H, P, t, S) {
      const k = S.k || 0;
      const beq = (x, sol, lab) => { g.fillStyle = sol; g.fillRect(x + 4, 200, 192, 130); g.strokeStyle = '#5AA9E6'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 150); g.lineTo(x, 334); g.lineTo(x + 200, 334); g.lineTo(x + 200, 150); g.stroke(); txt(g, lab, x + 100, 350, C.ink2, '600 12px Inter'); };
      beq(60, 'rgba(160,200,140,.35)', 'solução de FeCl₂'); beq(460, 'rgba(150,180,230,.30)', 'solução de AgNO₃');
      box(g, 145, 130, 30, 170, '#7C8590'); txt(g, 'Fe', 160, 215, '#fff', '700 14px Inter');
      box(g, 545, 130, 30, 170, '#C9D3DE'); txt(g, 'Ag', 560, 215, C.ink, '700 14px Inter');
      txt(g, 'ÂNODO (−)', 182, 100, C.bad, '700 14px Inter', 'left'); txt(g, 'oxidação: Fe → Fe²⁺ + 2e⁻', 182, 118, C.ink, '600 12px Inter', 'left');
      txt(g, 'CÁTODO (+)', 538, 100, C.ok, '700 14px Inter', 'right'); txt(g, 'redução: Ag⁺ + e⁻ → Ag', 538, 118, C.ink, '600 12px Inter', 'right');
      g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(160, 130); g.lineTo(160, 40); g.lineTo(560, 40); g.lineTo(560, 130); g.stroke();
      box(g, 330, 26, 60, 28, '#fff'); txt(g, 'V', 360, 40, C.ink, '700 14px Inter');
      if (P.el) { const path = [[160, 130], [160, 40], [560, 40], [560, 130]], L = [90, 400, 90], tot = 580;
        for (let i = 0; i < 10; i++) { let d = ((i / 10 + k * .15) % 1) * tot, j = 0; while (d > L[j]) { d -= L[j]; j++; } const a = path[j], b = path[j + 1], u = d / L[j]; ball(g, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 5, '#FFC800'); }
        txt(g, 'e⁻ →', 270, 26, C.ouro, '700 13px Inter'); }
      g.strokeStyle = '#B9A08F'; g.lineWidth = 18; g.beginPath(); g.moveTo(230, 260); g.lineTo(230, 170); g.lineTo(490, 170); g.lineTo(490, 260); g.stroke(); txt(g, 'ponte salina', 360, 155, C.ink2, '600 12px Inter');
      if (P.io) for (let i = 0; i < 5; i++) { const u = (i / 5 + k * .12) % 1; ball(g, 250 + 220 * u, 170, 6, C.roy); ball(g, 470 - 220 * u, 170, 6, '#D9531A'); }
      if (P.io) { txt(g, 'cátions → lado da Ag', 360, 192, C.roy, '600 11px Inter'); txt(g, '← ânions → lado do Fe', 360, 205, '#D9531A', '600 11px Inter'); }
      for (let i = 0; i < 4; i++) { const u = (i / 4 + k * .2) % 1; ball(g, 180 + 30 * u, 290 - 60 * u, 5, '#5C8A3A'); }
      txt(g, 'Fe²⁺', 225, 285, '#5C8A3A', '700 11px Inter');
      for (let i = 0; i < 4; i++) { const u = (i / 4 + k * .2) % 1; ball(g, 520 + 22 * u, 230 + 50 * u, 5, '#185FA5'); }
      txt(g, 'Ag⁺', 505, 230, '#185FA5', '700 11px Inter');
    } };
  window.FIG_MOUNT && FIG_MOUNT();
})();
