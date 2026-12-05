/* Cálculo II · figuras interativas do conteúdo do Módulo 3 (aulas 16 e 17) */
(function () {
  const R = window.FIGC; if (!R) return;
  const { reg, sol } = R, C = { o: '#B7791F', r: '#2453C7' };
  reg('k_ex1', { xr: [-1.6, 1.6], yr: [-0.3, 2.6], passo: .5, I: { a: -1, b: 1, g1: x => 2 * x * x, g2: x => 1 + x * x },
    curvas: [{ f: x => 2 * x * x, lab: 'y = 2x²', lx: 1.38, ly: 1.75, cor: C.o }, { f: x => 1 + x * x, lab: 'y = 1 + x²', lx: -1.15, ly: 2.5, cor: C.r }],
    pts: [[-1, 2, '(−1, 2)'], [1, 2, '(1, 2)']], limV: x => 'y de 2x² até 1 + x²',
    dica: 'Vertical: entra sempre na 2x² e sai na 1 + x² → uma integral. Horizontal acima de y = 1: a setinha atravessa a região duas vezes → teria que dividir.' });
  reg('k_ex4', { xr: [-0.3, 1.5], yr: [-0.2, 1.3], passo: .5, I: { a: 0, b: 1, g1: x => x, g2: () => 1 },
    curvas: [{ f: x => x, lab: 'y = x', lx: 1.2, ly: 1.15, cor: C.o, x: [0, 1.25] }, { f: () => 1, lab: 'y = 1', lx: .5, ly: 1.12, cor: C.r, x: [0, 1] }],
    pts: [[1, 1, '(1, 1)']], limV: () => 'y de x até 1 → ∫ sen(y²) dy: sem primitiva', limH: y => 'x de 0 até y → aparece o fator y que salva' });
  reg('k_ex5', { xr: [-0.2, 2.5], yr: [-0.3, 1.0], passo: .5, modo: 'h', I: { a: 1, b: 2, g1: () => 0, g2: x => Math.log(x) },
    curvas: [{ f: x => Math.log(x), lab: 'y = ln x  (x = eʸ)', lx: 1.2, ly: .85, cor: C.o, x: [.6, 2.4] }, { fy: () => 2, lab: 'x = 2', lx: 2.25, ly: .35, cor: C.r, y: [0, Math.log(2)] }],
    pts: [[2, Math.log(2), '(2, ln 2)'], [1, 0, '(1, 0)']], limV: () => 'y de 0 até ln x (ordem original)', limH: y => 'x de eʸ até 2 (ordem nova)' });
  sol('k_area', { f: () => 1, I: { a: 0, b: 1, g1: x => x * x, g2: x => x }, esc: [1, 1, .6], V: '1/6 ≈ 0,167', n0: 10,
    dica: 'Um sólido de altura 1 em cima da região: o volume dele tem o mesmo número que a área da base.' });
  window.FIG_MOUNT && FIG_MOUNT();
})();
