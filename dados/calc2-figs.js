/* Cálculo II · figuras das atividades (regiões com setinha e sólidos 3D) */
(function () {
  const R = window.FIGC; if (!R) return;
  const { reg, sol } = R;
  const C = { o: '#B7791F', r: '#2453C7' };
  const sq = Math.sqrt;
  /* Lista · Ex 1 */
  reg('c_l1', { xr: [-1.6, 1.6], yr: [-0.3, 2.6], passo: .5, I: { a: -1, b: 1, g1: x => 2 * x * x, g2: x => 1 + x * x },
    curvas: [{ f: x => 2 * x * x, lab: 'y = 2x²', lx: 1.38, ly: 1.75, cor: C.o }, { f: x => 1 + x * x, lab: 'y = 1 + x²', lx: -1.15, ly: 2.5, cor: C.r }],
    pts: [[-1, 2, '(−1, 2)'], [1, 2, '(1, 2)']], limV: x => 'y de ' + (2 * x * x).toFixed(2).replace('.', ',') + ' (2x²) até ' + (1 + x * x).toFixed(2).replace('.', ',') + ' (1 + x²)',
    dica: 'Vertical: sempre entra na 2x² e sai na 1 + x² → uma integral só. Troque para horizontal: perto de y = 1,5 a setinha atravessa a região duas vezes → precisaria dividir.' });
  /* Ex 2 */
  reg('c_l2r', { xr: [-0.4, 2.6], yr: [-0.4, 4.6], I: { a: 0, b: 2, g1: x => x * x, g2: x => 2 * x },
    curvas: [{ f: x => x * x, lab: 'y = x²', lx: 2.2, ly: 4.4, cor: C.o, x: [-0.3, 2.15] }, { f: x => 2 * x, lab: 'y = 2x', lx: 1.3, ly: 3.4, cor: C.r, x: [-0.2, 2.3] }],
    pts: [[2, 4, '(2, 4)']], limV: x => 'y de x² = ' + (x * x).toFixed(2).replace('.', ',') + ' até 2x = ' + (2 * x).toFixed(2).replace('.', ',') });
  sol('c_l2s', { f: (x, y) => x * x + y * y, I: { a: 0, b: 2, g1: x => x * x, g2: x => 2 * x }, esc: [1, 1, .25], V: '216/35 ≈ 6,171' });
  /* Ex 3 */
  reg('c_l3', { xr: [-3.6, 5.6], yr: [-2.8, 4.8], modo: 'h', II: { c: -2, d: 4, h1: y => y * y / 2 - 3, h2: y => y + 1 },
    curvas: [{ fy: y => y * y / 2 - 3, lab: 'y² = 2x + 6', lx: -2.2, ly: 3.6, cor: C.o, y: [-2.8, 4.6] }, { f: x => x - 1, lab: 'y = x − 1', lx: 4.6, ly: 2.7, cor: C.r }],
    pts: [[-1, -2, '(−1, −2)'], [5, 4, '(5, 4)']], limH: y => 'x de y²/2 − 3 = ' + (y * y / 2 - 3).toFixed(2).replace('.', ',') + ' até y + 1 = ' + (y + 1).toFixed(2).replace('.', ','),
    dica: 'Horizontal: sempre entra na parábola e sai na reta. Teste a vertical à esquerda de x = −1: ela entra e sai na própria parábola, então a de baixo muda → dividiria em duas.' });
  /* Ex 4 */
  reg('c_l4r', { xr: [-0.2, 1.4], yr: [-0.2, 1.2], passo: .5, I: { a: 0, b: 1, g1: x => x / 2, g2: x => 1 - x / 2 },
    curvas: [{ f: x => 1 - x / 2, lab: 'y = 1 − x/2', lx: .7, ly: .85, cor: C.r }, { f: x => x / 2, lab: 'y = x/2', lx: .7, ly: .18, cor: C.o }],
    pts: [[1, .5, '(1, ½)'], [0, 1, '(0, 1)']], limV: x => 'y de x/2 até 1 − x/2' });
  sol('c_l4s', { f: (x, y) => Math.max(0, 2 - x - 2 * y), I: { a: 0, b: 1, g1: x => x / 2, g2: x => 1 - x / 2 }, esc: [1, 1, .6], V: '1/3 ≈ 0,333', rot: [[0, 0, 2, '(0, 0, 2)'], [1, .5, 0, '(1, ½, 0)'], [0, 1, 0, '(0, 1, 0)']] });
  /* Ex 5 */
  reg('c_l5', { xr: [-1.6, 2.6], yr: [-0.5, 4.6], I: { a: -1, b: 2, g1: x => x * x, g2: x => x + 2 },
    curvas: [{ f: x => x * x, lab: 'y = x²', lx: -1.35, ly: 2.6, cor: C.o }, { f: x => x + 2, lab: 'y = x + 2', lx: .6, ly: 3.4, cor: C.r }],
    pts: [[-1, 1, '(−1, 1)'], [2, 4, '(2, 4)']], limV: x => 'y de x² até x + 2 · altura = ' + (x + 2 - x * x).toFixed(2).replace('.', ',') });
  /* Ex 6 */
  reg('c_l6', { xr: [-0.3, 1.6], yr: [-0.2, 2.3], passo: .5, partes: [{ II: { c: 0, d: 1, h1: () => 0, h2: y => y } }, { II: { c: 1, d: 2, h1: () => 0, h2: y => 2 - y } }],
    curvas: [{ f: x => x, lab: 'y = x', lx: 1.42, ly: 1.25, cor: C.o, x: [0, 1.4] }, { f: x => 2 - x, lab: 'y = 2 − x', lx: 1.2, ly: .55, cor: C.r, x: [0, 1.6] }, { f: () => 1, lab: '', cor: 'rgba(20,37,74,.35)', x: [0, 1] }],
    pts: [[1, 1, '(1, 1)'], [0, 2, '(0, 2)']], modo: 'h', limV: x => 'y de x até 2 − x (uma integral só)', limH: y => y <= 1 ? 'x de 0 até y (1ª integral)' : 'x de 0 até 2 − y (2ª integral)',
    dica: 'Na horizontal a borda direita muda em y = 1: por isso eram duas integrais. Troque para a vertical: entra em y = x, sai em y = 2 − x → uma só.' });
  /* Ex 7 */
  reg('c_l7', { xr: [-0.3, 1.5], yr: [-0.2, 1.3], passo: .5, I: { a: 0, b: 1, g1: x => x, g2: () => 1 },
    curvas: [{ f: x => x, lab: 'y = x', lx: 1.2, ly: 1.15, cor: C.o, x: [0, 1.25] }, { f: () => 1, lab: 'y = 1', lx: .5, ly: 1.12, cor: C.r, x: [0, 1] }],
    pts: [[1, 1, '(1, 1)']], limV: x => 'y de x até 1 (ordem original)', limH: y => 'x de 0 até y (ordem invertida)' });
  /* Ex 8 */
  reg('c_l8r', { xr: [-0.2, 1.4], yr: [-0.2, 1.3], passo: .5, I: { a: 0, b: 1, g1: () => 0, g2: x => x },
    curvas: [{ f: x => x, lab: 'y = x', lx: 1.2, ly: 1.15, cor: C.o, x: [0, 1.2] }, { fy: () => 1, lab: 'x = 1', lx: 1.15, ly: .4, cor: C.r, y: [0, 1] }],
    pts: [[1, 1, '(1, 1)']], limV: x => 'y de 0 até x' });
  sol('c_l8s', { f: x => Math.exp(-x * x), I: { a: 0, b: 1, g1: () => 0, g2: x => x }, esc: [1, 1, 1], V: '(1 − e⁻¹)/2 ≈ 0,316' });
  /* Ex 9 */
  reg('c_l9', { xr: [-0.3, 3.2], yr: [-0.4, 8.4], modo: 'v', II: { c: 0, d: 4, h1: y => sq(y), h2: y => sq(8 - y) },
    curvas: [{ f: x => x * x, lab: 'x = √y (y = x²)', lx: 1.55, ly: 6.5, cor: C.o, x: [0, 2.9] }, { f: x => 8 - x * x, lab: 'x = √(8 − y)', lx: .95, ly: 8.1, cor: C.r, x: [0, 2.83] }],
    pts: [[2, 4, '(2, 4)'], [2 * Math.SQRT2, 0, '(2√2, 0)']], limV: x => x <= 2 ? 'y de 0 até x² (1ª integral)' : 'y de 0 até 8 − x² (2ª integral)', limH: y => 'x de √y até √(8 − y) (ordem original)',
    dica: 'Vertical: a curva de cima muda em x = 2 (de y = x² para y = 8 − x²) → por isso a resposta tem duas integrais.' });
  /* Ex 10 */
  reg('c_l10', { xr: [-1.5, 0.6], yr: [-2.5, 0.6], passo: .5, I: { a: -1, b: 0, g1: () => -2, g2: x => 2 * x }, modo: 'h',
    curvas: [{ f: x => 2 * x, lab: 'y = 2x', lx: -.15, ly: -.75, cor: C.o, x: [-1.2, .2] }, { f: () => -2, lab: 'y = −2', lx: -.5, ly: -2.2, cor: C.r, x: [-1, 0] }],
    pts: [[-1, -2, '(−1, −2)']], limV: x => 'y de −2 até 2x (ordem original)', limH: y => 'x de y/2 até 0 (ordem invertida)' });
  /* Ex 11 */
  reg('c_l11', { xr: [-0.4, 6.5], yr: [-0.4, 2.8], partes: [{ I: { a: 0, b: 2, g1: () => 0, g2: x => x } }, { I: { a: 2, b: 6, g1: () => 0, g2: x => sq(Math.max(0, 6 - x)) } }], modo: 'h',
    curvas: [{ f: x => x, lab: 'y = x', lx: 2.5, ly: 2.6, cor: C.o, x: [0, 2.6] }, { fy: y => 6 - y * y, lab: 'x = 6 − y²', lx: 4.5, ly: 1.7, cor: C.r, y: [0, 2.4] }],
    pts: [[2, 2, '(2, 2)'], [6, 0, '(6, 0)']], limH: y => 'x de y até 6 − y² (integral única)', limV: x => x <= 2 ? 'y de 0 até x (1ª integral)' : 'y de 0 até √(6 − x) (2ª integral)' });
  /* Aula 16 */
  sol('c_a1a', { f: (x, y) => x + sq(y), I: { a: 0, b: 2, g1: () => 1, g2: () => 4 }, esc: [1, 1, .6], V: '46/3 ≈ 15,333' });
  sol('c_a1b', { f: (x, y) => x * Math.exp(x) / y, I: { a: 0, b: 1, g1: () => 1, g2: () => 2 }, esc: [1, 1, .6], V: 'ln 2 ≈ 0,693' });
  sol('c_a1c', { f: (x, y) => 1 / ((x + y) * (x + y)), I: { a: 0, b: 1, g1: () => 1, g2: () => 2 }, esc: [1, 1, 2], V: 'ln(4/3) ≈ 0,288' });
  sol('c_a2', { f: (x, y) => 1 + Math.exp(x) * Math.sin(y), I: { a: -1, b: 1, g1: () => 0, g2: () => Math.PI }, esc: [1, 1, .5], V: '2π + 2e − 2/e ≈ 11,98' });
  sol('c_a3', { f: (x, y) => 10 + x * x + 3 * y * y, I: { a: 0, b: 1, g1: () => 0, g2: () => 2 }, esc: [1, 1, .1], V: '86/3 ≈ 28,667' });
  window.FIG_MOUNT && FIG_MOUNT();
})();
