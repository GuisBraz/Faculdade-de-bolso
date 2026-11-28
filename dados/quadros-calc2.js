/* FACULDADE DE BOLSO · quadros escritos à mão de Cálculo II ("Ver no quadro")
   Mesmo formato de dados/quadros-gaal.js.
   Chaves: x0…x48 = exemplos das aulas do Módulo 2 · i1…i42 = Módulos 1 e 3 (integrais) · Q + número = questões da lista (ex.: Q14).
   Figuras desenhadas aqui mesmo em SVG: P2 (plano xy), S3 (superfície 3D), ARV (árvore da cadeia) e esboços. */
(function () {
  const Q = window.FDB_QUADROS = window.FDB_QUADROS || {};
  const K = { ink: '#14254A', o: '#B7791F', b: '#2453C7', g: '#22884A', r: '#C73A2C', p: '#6447BE', m: '#55667D' };
  const F = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
  const txt = (x, y, t, c, s, a) => '<text x="' + n1(x) + '" y="' + n1(y) + '" font-size="' + (s || 13) + '" fill="' + (c || K.ink) + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' font-family="FDB Kalam,Kalam,cursive">' + t + '</text>';
  const seta = (x1, y1, x2, y2, c, w) => {
    const g = Math.atan2(y2 - y1, x2 - x1), h = 9;
    return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2 - Math.cos(g) * 4) + '" y2="' + n1(y2 - Math.sin(g) * 4) + '" stroke="' + c + '" stroke-width="' + (w || 2.4) + '" stroke-linecap="round"/>'
      + '<path d="M' + n1(x2) + ',' + n1(y2) + ' L' + n1(x2 - h * Math.cos(g - .42)) + ',' + n1(y2 - h * Math.sin(g - .42)) + ' L' + n1(x2 - h * Math.cos(g + .42)) + ',' + n1(y2 - h * Math.sin(g + .42)) + ' z" fill="' + c + '"/>';
  };
  const svg = (W, H, inner, cls) => '<svg class="' + (cls || 'fig') + '" viewBox="0 0 ' + W + ' ' + H + '" role="img">' + inner + '</svg>';
  const lado = (...f) => '<div class="figr">' + f.join('') + '</div>';

  /* ---------- P2: plano xy com eixos, região, curvas, pontos e setas ---------- */
  function P2(o) {
    const W = o.w || 340, H = o.h || 250, pad = 24, [x0, x1] = o.x, [y0, y1] = o.y;
    const s = Math.min((W - 2 * pad) / (x1 - x0), (H - 2 * pad) / (y1 - y0));
    const cx = (W - (x1 - x0) * s) / 2, cy = (H - (y1 - y0) * s) / 2;
    const X = x => cx + (x - x0) * s, Y = y => H - cy - (y - y0) * s;
    let g = '';
    if (o.fill) {
      const n = o.n || 80, d = (x1 - x0) / n, ny = Math.ceil((y1 - y0) / d); let r = '';
      for (let j = 0; j < ny; j++) {
        const y = y0 + (j + .5) * d; let st = null;
        for (let i = 0; i <= n; i++) {
          const x = x0 + (i + .5) * d, inn = i < n && o.fill(x, y);
          if (inn && st === null) st = i;
          if (!inn && st !== null) { r += '<rect x="' + n1(X(x0 + st * d)) + '" y="' + n1(Y(y0 + (j + 1) * d)) + '" width="' + n1((i - st) * d * s + .7) + '" height="' + n1(d * s + .7) + '"/>'; st = null }
        }
      }
      g += '<g fill="' + (o.fc || 'rgba(30,98,201,.20)') + '">' + r + '</g>';
    }
    if (o.tk) for (let t = Math.ceil(x0 / o.tk) * o.tk; t <= x1; t += o.tk) if (Math.abs(t) > 1e-9) g += '<line x1="' + n1(X(t)) + '" y1="' + n1(Y(0) - 3) + '" x2="' + n1(X(t)) + '" y2="' + n1(Y(0) + 3) + '" stroke="' + K.m + '"/>' + txt(X(t), Y(0) + 15, String(t).replace('.', ','), K.m, 10, 'middle');
    if (o.tk) for (let t = Math.ceil(y0 / o.tk) * o.tk; t <= y1; t += o.tk) if (Math.abs(t) > 1e-9) g += '<line x1="' + n1(X(0) - 3) + '" y1="' + n1(Y(t)) + '" x2="' + n1(X(0) + 3) + '" y2="' + n1(Y(t)) + '" stroke="' + K.m + '"/>' + txt(X(0) - 6, Y(t) + 4, String(t).replace('.', ','), K.m, 10, 'end');
    const ax = o.ax || ['x', 'y'];
    if (y0 <= 0 && y1 >= 0) g += seta(X(x0), Y(0), X(x1) + 6, Y(0), K.ink, 1.3) + txt(X(x1) + 2, Y(0) - 7, ax[0], K.ink, 13, 'end');
    if (x0 <= 0 && x1 >= 0) g += seta(X(0), Y(y0), X(0), Y(y1) - 6, K.ink, 1.3) + txt(X(0) + 7, Y(y1) + 4, ax[1], K.ink, 13);
    const id = 'c' + Math.random().toString(36).slice(2, 8);
    g += '<clipPath id="' + id + '"><rect x="' + n1(X(x0)) + '" y="' + n1(Y(y1)) + '" width="' + n1((x1 - x0) * s) + '" height="' + n1((y1 - y0) * s) + '"/></clipPath><g clip-path="url(#' + id + ')">';
    (o.cv || []).forEach(c => {
      const pts = [], N = c.N || 160;
      for (let i = 0; i <= N; i++) {
        let p;
        if (c.p) { const t = c.t[0] + (c.t[1] - c.t[0]) * i / N; p = c.p(t) } else { const x = x0 + (x1 - x0) * i / N; p = [x, c.f(x)] }
        pts.push(isFinite(p[1]) && isFinite(p[0]) ? n1(X(p[0])) + ',' + n1(Y(p[1])) : null);
      }
      let d = '', on = false; pts.forEach(q => { if (q) { d += (on ? ' L' : ' M') + q; on = true } else on = false });
      g += '<path d="' + d + '" fill="none" stroke="' + (c.c || K.b) + '" stroke-width="' + (c.w || 2.2) + '"' + (c.d ? ' stroke-dasharray="7 5"' : '') + '/>';
      if (c.l) g += txt(X(c.l[0]), Y(c.l[1]), c.l[2], c.c || K.b, 12);
    });
    g += '</g>';
    (o.ar || []).forEach(a => { g += seta(X(a[0]), Y(a[1]), X(a[2]), Y(a[3]), a[4] || K.o); if (a[5]) g += txt(X(a[2]) + (a[6] || 6), Y(a[3]) + (a[7] || -6), a[5], a[4] || K.o, 13) });
    (o.pt || []).forEach(p => { g += '<circle cx="' + n1(X(p[0])) + '" cy="' + n1(Y(p[1])) + '" r="4.2" fill="' + (p[2] || K.o) + '"/>'; if (p[3]) g += txt(X(p[0]) + (p[4] || 7), Y(p[1]) + (p[5] || -7), p[3], p[2] || K.o, 12) });
    (o.tx || []).forEach(t => { g += txt(X(t[0]), Y(t[1]), t[2], t[3] || K.m, t[4] || 12, t[5]) });
    return svg(W, H, g);
  }

  /* ---------- S3: superfície z = f(x, y) em perspectiva (malha) ---------- */
  function S3(o) {
    const W = o.w || 360, H = o.h || 250, n = o.n || 18, [a, b] = o.x, [c, d] = o.y, zs = o.zs || 1;
    const ya = o.yaw != null ? o.yaw : -0.75, pi = o.pitch != null ? o.pitch : 0.55;
    const P = (x, y, z) => { const u = x * Math.cos(ya) - y * Math.sin(ya), dep = x * Math.sin(ya) + y * Math.cos(ya); return [u, -z * zs * Math.cos(pi) - dep * Math.sin(pi)] };
    const L = [], pts = [];
    const ok = (x, y) => { const z = o.f(x, y); return isFinite(z) && (!o.cut || o.cut(x, y)) ? z : NaN };
    for (let i = 0; i <= n; i++) for (const dir of [0, 1]) {
      const line = [];
      for (let j = 0; j <= 60; j++) {
        const x = dir ? a + (b - a) * i / n : a + (b - a) * j / 60, y = dir ? c + (d - c) * j / 60 : c + (d - c) * i / n, z = ok(x, y);
        line.push(isFinite(z) ? P(x, y, z) : null);
      }
      L.push(line);
    }
    const ex = [];
    L.forEach(l => l.forEach(p => p && ex.push(p)));
    const axl = o.axes === false ? [] : [[[0, 0, 0], [b * 1.25, 0, 0], 'x'], [[0, 0, 0], [0, d * 1.25, 0], 'y'], [[0, 0, 0], [0, 0, (o.zmax || 1) * 1.15], 'z']];
    axl.forEach(([p, q]) => { ex.push(P(...p)); ex.push(P(...q)) });
    (o.pt || []).forEach(p => ex.push(P(p[0], p[1], p[2] != null ? p[2] : o.f(p[0], p[1]))));
    const mnx = Math.min(...ex.map(p => p[0])), mxx = Math.max(...ex.map(p => p[0])), mny = Math.min(...ex.map(p => p[1])), mxy = Math.max(...ex.map(p => p[1]));
    const s = Math.min((W - 40) / (mxx - mnx), (H - 30) / (mxy - mny)), ox = (W - (mxx - mnx) * s) / 2 - mnx * s, oy = (H - (mxy - mny) * s) / 2 - mny * s;
    const T = p => [ox + p[0] * s, oy + p[1] * s];
    let g = '';
    axl.forEach(([p, q, l]) => { const A = T(P(...p)), B = T(P(...q)); g += seta(A[0], A[1], B[0], B[1], K.m, 1.2) + txt(B[0] + 4, B[1] - 3, l, K.m, 12) });
    L.forEach(l => { let dd = '', on = false; l.forEach(p => { if (p) { const q = T(p); dd += (on ? ' L' : ' M') + n1(q[0]) + ',' + n1(q[1]); on = true } else on = false }); g += '<path d="' + dd + '" fill="none" stroke="' + (o.c || K.b) + '" stroke-opacity=".5" stroke-width="1"/>' });
    (o.pt || []).forEach(p => { const z = p[2] != null ? p[2] : o.f(p[0], p[1]), q = T(P(p[0], p[1], z)); g += '<circle cx="' + n1(q[0]) + '" cy="' + n1(q[1]) + '" r="5" fill="' + (p[3] || K.o) + '" stroke="#fff" stroke-width="1.4"/>'; if (p[4]) g += txt(q[0] + (p[5] || 8), q[1] + (p[6] || -8), p[4], p[3] || K.o, 13) });
    return svg(W, H, g);
  }

  /* ---------- árvore da regra da cadeia ---------- */
  function ARV(top, mid, leaf) {
    const W = 300, H = 170, mx = mid.map((_, i) => W / 2 + (i - (mid.length - 1) / 2) * 120), lx = leaf.map((_, i) => W / 2 + (i - (leaf.length - 1) / 2) * 120);
    let g = '';
    mid.forEach((m, i) => { g += '<line x1="150" y1="34" x2="' + mx[i] + '" y2="78" stroke="' + K.ink + '" stroke-width="1.6"/>'; leaf.forEach((l, j) => { g += '<line x1="' + mx[i] + '" y1="98" x2="' + lx[j] + '" y2="140" stroke="' + K.b + '" stroke-width="1.6"/>' }) });
    const no = (x, y, t, c) => '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#fff" stroke="' + c + '" stroke-width="2"/>' + txt(x, y + 5, t, c, 15, 'middle');
    g += no(150, 22, top, K.o); mid.forEach((m, i) => { g += no(mx[i], 88, m, K.ink) }); leaf.forEach((l, j) => { g += no(lx[j], 152, l, K.b) });
    return svg(W, H, g);
  }

  /* árvore com a derivada escrita em cada galho e os caminhos até a variável destacados */
  function ARV2(alvo) {
    const W = 340, H = 210; let g = '';
    const no = (x, y, t, c) => '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#fff" stroke="' + c + '" stroke-width="2"/>' + txt(x, y + 5, t, c, 15, 'middle');
    const ed = (x1, y1, x2, y2, lab, on, dx, dy) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (on ? K.o : K.m) + '" stroke-width="' + (on ? 3 : 1.4) + '"' + (on ? '' : ' stroke-dasharray="5 4"') + '/>' + txt((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, lab, on ? K.o : K.m, 12, 'middle');
    g += ed(170, 34, 90, 92, '∂z/∂x', 1, -30, 0) + ed(170, 34, 250, 92, '∂z/∂y', 1, 30, 0);
    g += ed(90, 108, 40, 172, '∂x/∂s', alvo === 's', -28, 0) + ed(90, 108, 140, 172, '∂x/∂t', alvo === 't', 26, 0);
    g += ed(250, 108, 200, 172, '∂y/∂s', alvo === 's', -26, 0) + ed(250, 108, 300, 172, '∂y/∂t', alvo === 't', 28, 0);
    g += no(170, 22, 'z', K.ink) + no(90, 100, 'x', K.ink) + no(250, 100, 'y', K.ink);
    [[40, 's'], [140, 't'], [200, 's'], [300, 't']].forEach(([x, l]) => { g += no(x, 184, l, l === alvo ? K.o : K.b) });
    return svg(W, H, g);
  }

  /* árvore de 3 galhos, cada um com uma só variável t embaixo (questão 7, método da professora) */
  function ARV3(top, mid) {
    const W = 360, H = 220, mx = mid.length === 2 ? [110, 250] : [70, 180, 290]; let g = '';
    const no = (x, y, t, c) => '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#fff" stroke="' + c + '" stroke-width="2"/>' + txt(x, y + 5, t, c, 15, 'middle');
    mid.forEach((m, i) => {
      g += '<line x1="180" y1="36" x2="' + mx[i] + '" y2="88" stroke="' + K.o + '" stroke-width="2"/>' + (mx[i] === 180 ? txt(188, 66, '∂' + top + '/∂' + m, K.o, 12) : txt((180 + mx[i]) / 2 + Math.sign(mx[i] - 180) * 34, 60, '∂' + top + '/∂' + m, K.o, 12, 'middle'));
      g += '<line x1="' + mx[i] + '" y1="118" x2="' + mx[i] + '" y2="172" stroke="' + K.b + '" stroke-width="2"/>' + txt(mx[i] + 8, 150, 'd' + m + '/dt', K.b, 12);
      g += no(mx[i], 103, m, K.ink) + no(mx[i], 187, 't', K.b);
    });
    g += no(180, 22, top, K.o);
    return svg(W, H, g);
  }

  /* ---------- esboços ---------- */
  const CHAPA = (L, C, e) => svg(320, 170, '<path d="M40,110 L180,140 L290,95 L150,68 Z" fill="rgba(30,98,201,.12)" stroke="' + K.ink + '" stroke-width="2"/><path d="M40,110 L40,124 L180,154 L180,140 M180,154 L290,109 L290,95" fill="none" stroke="' + K.ink + '" stroke-width="2"/>'
    + txt(100, 145, L, K.o, 14, 'middle') + txt(248, 138, C, K.o, 14, 'middle') + txt(26, 124, e, K.b, 13, 'end'));
  const TANQUE = (r, h) => svg(260, 200, '<ellipse cx="110" cy="40" rx="60" ry="16" fill="rgba(30,98,201,.12)" stroke="' + K.ink + '" stroke-width="2"/><path d="M50,40 L50,160 A60,16 0 0 0 170,160 L170,40" fill="none" stroke="' + K.ink + '" stroke-width="2"/><path d="M50,160 A60,16 0 0 1 170,160" fill="none" stroke="' + K.ink + '" stroke-width="1.4" stroke-dasharray="5 4"/>'
    + seta(110, 40, 170, 40, K.o, 2) + txt(140, 32, r, K.o, 14, 'middle') + seta(190, 160, 190, 40, K.b, 2) + seta(190, 40, 190, 160, K.b, 2) + txt(200, 104, h, K.b, 14));
  const CONE = svg(260, 200, '<ellipse cx="110" cy="150" rx="70" ry="18" fill="rgba(30,98,201,.12)" stroke="' + K.ink + '" stroke-width="2"/><path d="M40,150 L110,24 L180,150" fill="none" stroke="' + K.ink + '" stroke-width="2"/><line x1="110" y1="24" x2="110" y2="150" stroke="' + K.m + '" stroke-dasharray="5 4"/>'
    + seta(110, 150, 196, 150, K.o, 2.2) + txt(150, 172, 'r ↑ 1,8 cm/s', K.o, 13, 'middle') + seta(214, 40, 214, 110, K.b, 2.2) + txt(206, 32, 'h ↓ 2,5 cm/s', K.b, 13, 'middle'));
  const CAIXA = (a, b, c, tampa) => svg(300, 190, (tampa === false ? '' : '<path d="M60,70 L200,70 L250,40 L110,40 Z" fill="rgba(30,98,201,.10)" stroke="' + K.ink + '" stroke-width="2"/>')
    + '<path d="M60,70 L60,160 L200,160 L200,70 M200,160 L250,130 L250,40 L200,70" fill="none" stroke="' + K.ink + '" stroke-width="2"/>' + (tampa === false ? '<path d="M60,70 L110,40 L250,40" fill="none" stroke="' + K.ink + '" stroke-width="2"/><path d="M60,70 L200,70" stroke="' + K.ink + '" stroke-width="2"/>' : '')
    + '<path d="M60,160 L110,130 L250,130 M110,130 L110,40" fill="none" stroke="' + K.m + '" stroke-dasharray="5 4"/>'
    + txt(130, 180, a, K.o, 14, 'middle') + txt(238, 158, b, K.o, 14, 'middle') + txt(48, 120, c, K.b, 14, 'end'));
  const BOLA = svg(240, 160, '<circle cx="80" cy="80" r="62" fill="none" stroke="' + K.ink + '" stroke-width="2"/><ellipse cx="80" cy="80" rx="62" ry="18" fill="none" stroke="' + K.ink + '" stroke-width="1.4" stroke-dasharray="5 4"/>'
    + '<circle cx="80" cy="80" r="2.5" fill="' + K.ink + '"/>' + txt(66, 98, 'centro', K.m, 11)
    + '<circle cx="104" cy="36" r="4" fill="' + K.o + '"/>' + txt(112, 34, '(1, 2, 2) · 120°', K.o, 13)
    + seta(104, 36, 127, 106, K.b, 2.4) + '<circle cx="128" cy="110" r="4" fill="' + K.b + '"/>' + txt(136, 114, '(2, 1, 3)', K.b, 13) + txt(122, 72, 'v', K.b, 13));
  /* rosa dos ventos da montanha (∇h = (−1, −3,2)) */
  const ROSA = (extra) => P2({ x: [-4, 4], y: [-4, 4], w: 300, h: 260, ax: ['', ''],
    ar: [[0, 0, -1, -3.2, K.ink, '∇h', 6, 12]].concat(extra || []), pt: [[0, 0, K.o, '(50, 80)', 6, 16]],
    tx: [[0.15, 3.6, 'N', K.m, 12], [0.15, -3.8, 'S', K.m, 12], [3.4, 0.25, 'L', K.m, 12], [-3.9, 0.25, 'O', K.m, 12]] });

  /* ---------- quadros ---------- */
  const q = {};

  /* ===== Aula 1 · funções de várias variáveis ===== */
  q.x0 = { t: 'Peso da chapa: P(L, C, e) = L·C·e·7850·9,8', r: 'Receita: tudo em metro → troca cada letra pelo número → volume × densidade × g',
    b: [CHAPA('C = 2 m', 'L = 1 m', 'e = 10 mm'),
      '#Unidades | tudo em metro',
      '10 mm = 10/1000 = «o|0,01 m»',
      '#Substitui',
      'P(1; 2; 0,01) = 1 · 2 · 0,01 · 7850 · 9,8',
      '#Conta em partes',
      'volume: 1 · 2 · 0,01 = «b|0,02 m³»',
      'massa: 0,02 · 7850 = «b|157 kg»',
      'peso: 157 · 9,8 = «o|1538,6 N»',
      '=P ≈ 1539 N (≈ 157 kg de massa)'] };
  q.x5 = { t: 'f(x, y) = √(x + y + 1) / (x − 1)', r: 'Receita: valor → troca os números · domínio → cada "perigo" vira uma condição',
    b: ['#Valor', 'f(3, 2) = √(3 + 2 + 1)/(3 − 1) = «o|√6/2» ≈ 1,22',
      '#Domínio',
      { c: [['*raiz', 'x + y + 1 ≥ 0', '→ y ≥ −x − 1', '~ sobre e acima da reta'], ['*fração', 'x − 1 ≠ 0', '→ x ≠ 1', '~ tira a reta vertical']] },
      P2({ x: [-3, 3], y: [-3, 3], tk: 1, fill: (x, y) => y >= -x - 1 && Math.abs(x - 1) > .06, cv: [{ f: x => -x - 1, c: K.b, l: [-2.9, 2.3, 'y = −x − 1'] }, { p: t => [1, t], t: [-3, 3], c: K.r, d: 1, l: [1.1, -2.6, 'x = 1 (fora)'] }] }),
      '=f(3, 2) = √6/2 · D = {x + y + 1 ≥ 0 e x ≠ 1}'] };
  q.x7 = { t: 'g(x, y) = √(9 − x² − y²)', r: 'Receita: domínio → raiz ≥ 0 · imagem → menor e maior valor que a função atinge',
    b: ['#Domínio | raiz ≥ 0', '9 − x² − y² ≥ 0 → «o|x² + y² ≤ 9»', '~ disco de raio 3',
      '#Imagem | menor e maior valor',
      { c: [['*centro (0, 0)', '√9 = «o|3»', '~ topo'], ['*borda x² + y² = 9', '√0 = «o|0»', '~ chão']] },
      lado(P2({ x: [-4, 4], y: [-4, 4], w: 260, h: 240, tk: 1, fill: (x, y) => x * x + y * y <= 9, cv: [{ p: t => [3 * Math.cos(t), 3 * Math.sin(t)], t: [0, 6.3], c: K.b }] }),
        S3({ f: (x, y) => Math.sqrt(Math.max(0, 9 - x * x - y * y)), cut: (x, y) => x * x + y * y <= 9.001, x: [-3, 3], y: [-3, 3], n: 16, zmax: 3, pt: [[0, 0, null, K.o, 'topo 3']] })),
      '=D = {x² + y² ≤ 9} · Im = [0, 3] · meia esfera de raio 3'] };
  q.x9 = { t: 'f(x, y, z) = e<sup>√(z − x² − y²)</sup>', r: 'Receita: valor → troca · domínio → raiz ≥ 0 · imagem → de quanto a quanto a raiz vai',
    b: ['#Valor', 'f(2, −1, 6) = e<sup>√(6 − 4 − 1)</sup> = e<sup>√1</sup> = «o|e»',
      '#Domínio | raiz ≥ 0', 'z − x² − y² ≥ 0 → «o|z ≥ x² + y²»',
      S3({ f: (x, y) => x * x + y * y, x: [-1.5, 1.5], y: [-1.5, 1.5], n: 14, zs: .8, zmax: 4.5, pt: [[0, 0, 2.2, K.g, 'domínio: dentro e acima']] }),
      '#Imagem', 'raiz: de 0 até ∞ → e<sup>0</sup> = «o|1» até ∞',
      '=f = e · D = {z ≥ x² + y²} · Im = [1, ∞)'] };
  q.x12 = { t: '(c) Outros tanques com 12π m³', r: 'Receita: deixa uma letra livre → isola a outra → escolhe e calcula',
    b: ['12π = π r² h → «o|r² · h = 12»',
      { c: [['*isola h', 'h = 12/r²'], ['*isola r', 'r = √(12/h)']] },
      '#Escolhe e calcula',
      { c: [['*r = 1', 'h = 12'], ['*r = 2', 'h = 3'], ['*r = 3', 'h = 12/9 ≈ 1,33']] },
      P2({ x: [0, 4], y: [0, 13], w: 300, h: 230, ax: ['r', 'h'], cv: [{ f: r => 12 / (r * r), c: K.b, l: [2.3, 5, 'h = 12/r²'] }], pt: [[1, 12, K.o, '(1, 12)'], [2, 3, K.o, '(2, 3)'], [3, 1.333, K.o, '(3; 1,33)']] }),
      '~ h > 0: h = 0 divide por zero → o domínio aparecendo na prática',
      '=r² · h = 12 → infinitos tanques com 12π m³'] };

  /* ===== Aula 2 · curvas de nível ===== */
  q.x13 = { t: 'Curvas de nível de f(x, y) = 6 − 3x − 2y', r: 'Receita: iguala a k → isola o y → uma curva para cada k',
    b: ['6 − 3x − 2y = k', '−2y = k − 6 + 3x → «o|y = −(3/2)x + (6 − k)/2»',
      { c: [['*k = −6', 'y = −1,5x + 6'], ['*k = 0', 'y = −1,5x + 3'], ['*k = 6', 'y = −1,5x'], ['*k = 12', 'y = −1,5x − 3']] },
      P2({ x: [-4, 5], y: [-5, 7], w: 300, h: 260, tk: 2, cv: [-6, 0, 6, 12].map((k, i) => ({ f: x => -1.5 * x + (6 - k) / 2, c: [K.p, K.b, K.g, K.o][i], l: [[1, 5.6], [-0.9, 5.6], [-2.9, 5.6], [1.2, -4.3]][i].concat('k = ' + k) })) }),
      '~ mesma inclinação −3/2: retas paralelas e igualmente espaçadas (o gráfico é um plano)',
      '=4 retas paralelas de inclinação −3/2'] };
  q.x14 = { t: 'Curvas de nível de g(x, y) = √(9 − x² − y²)', r: 'Receita: iguala a k → eleva ao quadrado → reconhece a circunferência',
    b: ['√(9 − x² − y²) = k → eleva ao quadrado', '9 − x² − y² = k² → «o|x² + y² = 9 − k²»',
      { c: [['*k = 0', 'raio 3'], ['*k = 1', 'raio √8 ≈ 2,83'], ['*k = 2', 'raio √5 ≈ 2,24'], ['*k = 3', 'raio 0 → só o ponto']] },
      P2({ x: [-3.6, 3.6], y: [-3.6, 3.6], w: 280, h: 260, tk: 1, cv: [3, Math.sqrt(8), Math.sqrt(5)].map((r, i) => ({ p: t => [r * Math.cos(t), r * Math.sin(t)], t: [0, 6.3], c: [K.b, K.g, K.o][i] })), pt: [[0, 0, K.r, 'k = 3']] }),
      '~ cada vez mais juntas perto da borda: ali a meia esfera fica íngreme',
      '=circunferências concêntricas de raio √(9 − k²)'] };
  q.x17 = { t: 'Isocusto: C(x, y) = 80x + 50y = 4000', r: 'Receita: trava o k → vira uma reta → acha pontos zerando uma variável',
    b: ['80x + 50y = «o|4000» → uma reta',
      { c: [['*só solda (y = 0)', '80x = 4000', 'x = «o|50 h»'], ['*só pintura (x = 0)', '50y = 4000', 'y = «o|80 h»'], ['*misto (x = 25)', '2000 + 50y = 4000', 'y = «o|40 h»']] },
      P2({ x: [0, 60], y: [0, 90], w: 300, h: 250, tk: 20, ax: ['x (solda)', 'y (pintura)'], cv: [{ f: x => (4000 - 80 * x) / 50, c: K.b }], pt: [[50, 0, K.o, '(50, 0)', -10, -10], [0, 80, K.o, '(0, 80)'], [25, 40, K.o, '(25, 40)']] }),
      '=a reta 80x + 50y = 4000 é a curva de mesmo custo'] };

  /* ===== Aula 3 · derivadas parciais ===== */
  q.x19 = { t: 'z = x · e<sup>3y</sup>', r: 'Receita: quem não é a variável vira número e fica multiplicando',
    b: [{ c: [['*z<sub>x</sub> → y congelado', 'e<sup>3y</sup> é número → fica', '(x)′ = 1', 'z<sub>x</sub> = «o|e<sup>3y</sup>»'], ['*z<sub>y</sub> → x congelado', 'x é número → fica', '(e<sup>3y</sup>)′ = e<sup>3y</sup>·«b|3»', 'z<sub>y</sub> = «o|3x e<sup>3y</sup>»']] },
      '~ o 3 vem da cadeia: (3y)′ = 3',
      '=z<sub>x</sub> = e<sup>3y</sup> · z<sub>y</sub> = 3x e<sup>3y</sup>'] };
  q.x22 = { t: 'f(x, y) = ln(x² + y²) em (1, 2)', r: 'Receita: deriva com letras → só no fim troca o ponto',
    b: ['#ln | (dentro)′ ÷ dentro',
      { c: [['*f<sub>x</sub>', '2x/(x² + y²)'], ['*f<sub>y</sub>', '2y/(x² + y²)']] },
      '#No ponto (1, 2)', 'x² + y² = 1 + 4 = «b|5»', 'f<sub>x</sub>(1, 2) = 2/5 = «o|0,4»', 'f<sub>y</sub>(1, 2) = 4/5 = «o|0,8»',
      '=f<sub>x</sub>(1, 2) = 0,4 · f<sub>y</sub>(1, 2) = 0,8'] };
  q.x26 = { t: 'Placa: T(x, y) = 100 − 2x² − y² em (2, 1)', r: 'Receita: T<sub>x</sub> e T<sub>y</sub> → troca o ponto → °C por unidade',
    b: [{ c: [['*T<sub>x</sub> = −4x', 'T<sub>x</sub>(2, 1) = «o|−8»'], ['*T<sub>y</sub> = −2y', 'T<sub>y</sub>(2, 1) = «o|−2»']] },
      P2({ x: [-3, 3], y: [-3, 3], w: 280, h: 250, tk: 1, cv: [1, 2, 3].map((r, i) => ({ p: t => [r / Math.SQRT2 * Math.cos(t), r * Math.sin(t)], t: [0, 6.3], c: [K.o, K.p, K.b][i], d: 1 })), ar: [[2, 1, 1.2, 1, K.r, 'cai 8 em x', -40, -10], [2, 1, 2, .6, K.g, 'cai 2 em y', 6, 14]], pt: [[2, 1, K.ink, '(2, 1)', 6, -10]], tx: [[-0.6, 0.25, 'quente', K.o, 11]] }),
      '=em x cai 8 °C por unidade · em y cai 2 °C por unidade'] };
  /* ===== Aula 4 · derivadas de ordem superior ===== */
  q.x32 = { t: 'Derivadas segundas de f(x, y) = x³ + x²y³ − 2y²', r: 'Receita: 1ª ordem → deriva de novo → confere as mistas',
    b: ['#1ª ordem', 'f<sub>x</sub> = 3x² + 2xy³ · f<sub>y</sub> = 3x²y² − 4y',
      '#2ª ordem',
      { c: [['*de f<sub>x</sub>', 'f<sub>xx</sub> = «o|6x + 2y³»', 'f<sub>xy</sub> = «o|6xy²»'], ['*de f<sub>y</sub>', 'f<sub>yx</sub> = «o|6xy²»', 'f<sub>yy</sub> = «o|6x²y − 4»']] },
      '~ f<sub>xy</sub> = f<sub>yx</sub> «g|✓»',
      '=f<sub>xx</sub> = 6x + 2y³ · f<sub>xy</sub> = f<sub>yx</sub> = 6xy² · f<sub>yy</sub> = 6x²y − 4'] };
  q.x33 = { t: 'f<sub>xyyz</sub> de f(x, y, z) = 1 − 2xy²z + x²y', r: 'Receita: deriva na ordem dos índices, uma letra por vez',
    b: ['x → f<sub>x</sub> = −2y²z + 2xy', 'y → f<sub>xy</sub> = −4yz + 2x', 'y → f<sub>xyy</sub> = −4z', 'z → f<sub>xyyz</sub> = «o|−4»', '=f<sub>xyyz</sub> = −4'] };
  q.x35 = { t: 'Chapa soldada · 2ª ordem', r: 'Receita: D = T<sub>xx</sub>·T<sub>yy</sub> − (T<sub>xy</sub>)² → sinal de D e de T<sub>xx</sub>',
    b: ['T<sub>xx</sub> = −2 · T<sub>yy</sub> = −4 · T<sub>xy</sub> = 0', 'D = (−2)(−4) − 0² = «o|8» > 0', 'T<sub>xx</sub> < 0 → «g|MÁXIMO» (morro)',
      S3({ f: (x, y) => 3 - x * x - 2 * y * y, x: [-1.5, 1.5], y: [-1.2, 1.2], n: 14, zs: .7, zmax: 3, pt: [[0, 0, null, K.r, 'mais quente']] }),
      '~ ponto frio no centro (T = 20 + x² + y²) daria vale: mínimo',
      '=(0, 0) é máximo: o ponto mais quente, a própria solda'] };
  q.x36 = { t: 'u(x, t) = cos(2x + 2ct) satisfaz u<sub>tt</sub> = c²u<sub>xx</sub>?', r: 'Receita: deriva 2× em x e 2× em t → compara',
    b: [{ c: [['*em x', 'u<sub>x</sub> = −2 sen(2x + 2ct)', 'u<sub>xx</sub> = «o|−4 cos(2x + 2ct)»'], ['*em t', 'u<sub>t</sub> = −2c sen(2x + 2ct)', 'u<sub>tt</sub> = «o|−4c² cos(2x + 2ct)»']] },
      '#Testa', 'c²·u<sub>xx</sub> = −4c² cos(2x + 2ct) = u<sub>tt</sub> «g|✓»',
      P2({ x: [0, 6.5], y: [-1.4, 1.4], w: 340, h: 170, ax: ['x', 'u'], cv: [{ f: x => Math.cos(2 * x), c: K.b, l: [5.4, 1.15, 't = 0'] }, { f: x => Math.cos(2 * x + 1), c: K.o, d: 1, l: [3.7, 1.15, 'depois'] }] }),
      '~ a onda anda para a esquerda mantendo a forma',
      '=Sim: u<sub>tt</sub> = c² u<sub>xx</sub>'] };

  /* ===== Aula 5 · regra da cadeia ===== */
  q.x39 = { t: 'Cone: V = πr²h/3', r: 'Receita: árvore → parciais → taxa com sinal (h diminui → negativo)',
    b: [CONE,
      { c: [['*∂V/∂r', '2πrh/3', 'r′ = «g|+1,8»'], ['*∂V/∂h', 'πr²/3', 'h′ = «r|−2,5»']] },
      'dV/dt = (2π·120·150/3)(1,8) + (π·120²/3)(−2,5)', ' = π(12 000·1,8 − 4 800·2,5) = π(21 600 − 12 000)', ' = «o|9 600π»',
      '=dV/dt = 9 600π ≈ 30 159 cm³/s (o volume aumenta)'] };
  q.x40 = { t: 'z = eˣ sen y, x = st², y = s²t', r: 'Receita: árvore com s e t → cada caminho até a variável é um termo',
    b: [ARV('z', ['x', 'y'], ['s', 't']),
      { c: [['*parciais de z', 'z<sub>x</sub> = eˣ sen y', 'z<sub>y</sub> = eˣ cos y'], ['*x = st²', 'x<sub>s</sub> = t²', 'x<sub>t</sub> = 2st'], ['*y = s²t', 'y<sub>s</sub> = 2st', 'y<sub>t</sub> = s²']] },
      '#∂z/∂s | caminhos até s', ' = eˣ sen y · «b|t²» + eˣ cos y · «b|2st»',
      '#∂z/∂t | caminhos até t', ' = eˣ sen y · «b|2st» + eˣ cos y · «b|s²»',
      '=∂z/∂s = t² e<sup>st²</sup> sen(s²t) + 2st e<sup>st²</sup> cos(s²t) · ∂z/∂t = 2st e<sup>st²</sup> sen(s²t) + s² e<sup>st²</sup> cos(s²t)'] };
  /* ===== Aula 6 · gradiente ===== */
  q.x43 = { t: 'Montanha · 4a) andando para o sul', r: 'Receita: direção → unitário? → D<sub>u</sub>h = ∇h · u → sinal diz sobe/desce',
    b: ['∇h(50, 80) = (−1, −3,2)', 'sul → u = (0, −1) · ‖u‖ = 1 «g|✓»',
      ROSA([[0, 0, 0, -2.4, K.b, 'u (sul)', 8, 8]]),
      'D<sub>u</sub>h = (−1, −3,2)·(0, −1) = 0 + 3,2 = «o|3,2» > 0',
      '=sobe, 3,2 m de altura a cada metro andado'] };
  q.x44 = { t: 'Montanha · 4b) andando para o noroeste', r: 'Receita: noroeste = (−1, 1) → normaliza → D<sub>u</sub>h',
    b: ['noroeste → v = (−1, 1) · ‖v‖ = √2', 'u = (−1/√2 , 1/√2)',
      ROSA([[0, 0, -1.8, 1.8, K.b, 'u (NO)', -50, -4]]),
      'D<sub>u</sub>h = (−1)(−1/√2) + (−3,2)(1/√2) = −2,2/√2', 'racionaliza: −1,1√2 ≈ «o|−1,56» < 0',
      '=desce, 1,56 m a cada metro'] };
  q.x45 = { t: 'Montanha · 4c) subida mais íngreme', r: 'Receita: subida máxima → direção do ∇h · taxa = ‖∇h‖',
    b: ['direção: «b|o próprio ∇h» = −1 î − 3,2 ĵ', ROSA(),
      'taxa máx = ‖∇h‖ = √(1 + 10,24) = √11,24 ≈ «o|3,35»',
      '=direção −î − 3,2ĵ · taxa ≈ 3,35 m/m'] };
  /* ===== Aula 7 · máximos e mínimos ===== */
  q.x47 = { t: 'f(x, y) = x² + y² − 2x − 6y + 14', r: 'Receita: zera as derivadas → testa a 2ª ordem em CADA ponto → classifica → calcula o valor',
    b: ['#Pontos críticos | f<sub>x</sub> = 0 e f<sub>y</sub> = 0',
      { c: [['*f<sub>x</sub> → y congelado', '2x − 2 = 0 → x = 1'], ['*f<sub>y</sub> → x congelado', '2y − 6 = 0 → y = 3']] },
      '→ «o|(1, 3)»',
      '#Teste do D | D = f<sub>xx</sub>·f<sub>yy</sub> − (f<sub>xy</sub>)²',
      'f<sub>xx</sub> = 2 · f<sub>yy</sub> = 2 · f<sub>xy</sub> = 0', 'D = 2·2 − 0² = 4 > 0 e f<sub>xx</sub> > 0 → «g|MÍNIMO»',
      '#Valor', 'f(1, 3) = 1 + 9 − 2 − 18 + 14 = «o|4»',
      S3({ f: (x, y) => (x - 1) ** 2 + (y - 3) ** 2 + 4, x: [-1, 3], y: [1, 5], n: 14, zs: .5, zmax: 12, pt: [[1, 3, null, K.g, 'mínimo (1, 3, 4)']] }),
      '~ completando quadrados: (x − 1)² + (y − 3)² + 4 → vale com fundo na altura 4',
      '=mínimo local 4 em (1, 3) · sem máximo e sem sela'] };
  /* ===== Lista ===== */
  q.x1 = { t: 'f(x, y) = 2x + y', r: 'Receita: troca x e y pelos números do par, sempre na ordem (x, y)',
    b: [{ c: [['*f(1, 3)', '2·1 + 3', ' = «o|5»'], ['*f(0, 0)', '2·0 + 0', ' = «o|0»'], ['*f(2, −4)', '2·2 + (−4)', ' = 4 − 4 = «o|0»']] },
      '~ pares diferentes podem dar o mesmo valor: (0, 0) e (2, −4) estão na mesma curva de nível',
      '=f(1, 3) = 5 · f(0, 0) = 0 · f(2, −4) = 0'] };
  q.x2 = { t: 'Domínio de t(f, n) = L / (f · n)', r: 'Receita: procura o que pode quebrar → divisão: denominador ≠ 0',
    b: ['#O que pode quebrar?', 'divisão → «r|f · n ≠ 0»',
      '#Produto = 0 quando um fator = 0', 'f ≠ 0 «b|e» n ≠ 0',
      P2({ x: [-3, 3], y: [-3, 3], ax: ['f', 'n'], fill: (x, y) => Math.abs(x) > .08 && Math.abs(y) > .08, fc: 'rgba(30,98,201,.16)', cv: [{ f: () => 0, c: K.r, d: 1 }, { p: t => [0, t], t: [-3, 3], c: K.r, d: 1 }], fill2: 0,
        tx: [[0.4, 2.5, 'fisicamente: f > 0 e n > 0', K.g, 12]], pt: [] }),
      '~ os eixos (tracejados) ficam de fora: neles f = 0 ou n = 0 → máquina parada',
      '=D = {(f, n) | f ≠ 0 e n ≠ 0} · na prática f > 0 e n > 0'] };
  q.x3 = { t: 'Tampo semiesférico z = √(R² − x² − y²)', r: 'Receita: raiz → o de dentro ≥ 0 → isola → reconhece a figura',
    b: ['#Raiz | dentro ≥ 0', 'R² − x² − y² ≥ 0', 'x² + y² ≤ «o|R²»',
      '~ é o círculo de raio R; com o "≤", o disco cheio',
      lado(P2({ x: [-1.5, 1.5], y: [-1.5, 1.5], w: 260, h: 230, fill: (x, y) => x * x + y * y <= 1, cv: [{ p: t => [Math.cos(t), Math.sin(t)], t: [0, 6.3], c: K.b }], ar: [[0, 0, 0.71, 0.71, K.o, 'R', 4, 4]] }),
        S3({ f: (x, y) => Math.sqrt(Math.max(0, 1 - x * x - y * y)), cut: (x, y) => x * x + y * y <= 1.0001, x: [-1, 1], y: [-1, 1], n: 16, zmax: 1, axes: false })),
      '=D = {x² + y² ≤ R²} · o disco da base do tampo'] };
  q.x4 = { t: 'Domínio de g(x, y) = ln(x − y)', r: 'Receita: ln → o de dentro > 0 (estritamente) → isola o y',
    b: ['#ln | dentro > 0', 'x − y > 0', '«o|y < x»',
      P2({ x: [-3, 3], y: [-3, 3], tk: 1, fill: (x, y) => y < x, cv: [{ f: x => x, c: K.r, d: 1, l: [1.6, 2.2, 'y = x'] }] }),
      '~ tracejado: a reta y = x fica de fora (é > e não ≥)',
      '=D = {(x, y) | y < x} · abaixo da reta'] };
  q.x18 = { t: 'f(x, y) = 3x − 2y⁴', r: 'Receita: f<sub>x</sub> → y congelado · f<sub>y</sub> → x congelado',
    b: [{ c: [['*f<sub>x</sub> → y congelado', '3x → 3 / −2y⁴ → 0', 'f<sub>x</sub> = «o|3»'], ['*f<sub>y</sub> → x congelado', '3x → 0 / −2y⁴ → −2·4y³', 'f<sub>y</sub> = «o|−8y³»']] },
      '~ o −2 multiplica o 4y³: não esqueça o sinal (o gabarito esqueceu)',
      '=f<sub>x</sub> = 3 · f<sub>y</sub> = −8y³'] };
  q.x20 = { t: 'z = (2x + 3y)<sup>10</sup>', r: 'Receita: cadeia → derivada de fora × derivada de dentro',
    b: ['#Fora | igual nas duas', '10(2x + 3y)<sup>9</sup>',
      { c: [['*z<sub>x</sub>', 'dentro em x: «b|2»', '10(2x + 3y)<sup>9</sup>·2', ' = «o|20(2x + 3y)<sup>9</sup>»'], ['*z<sub>y</sub>', 'dentro em y: «b|3»', '10(2x + 3y)<sup>9</sup>·3', ' = «o|30(2x + 3y)<sup>9</sup>»']] },
      '~ só muda a derivada de dentro',
      '=z<sub>x</sub> = 20(2x + 3y)<sup>9</sup> · z<sub>y</sub> = 30(2x + 3y)<sup>9</sup>'] };
  q.Q1a = Object.assign({}, q.x18, { t: '1a) f(x, y) = 3x − 2y⁴' });
  q.Q1b = Object.assign({}, q.x19, { t: '1b) z = x e<sup>3y</sup>' });
  q.Q1c = Object.assign({}, q.x20, { t: '1c) z = (2x + 3y)<sup>10</sup>' });
  q.Q1d = { t: '1d) f(x, y) = ln(x + √(x² + y²)) · f<sub>x</sub>(3, 4)', r: 'Receita: troca a raiz por expoente ½ → ln u: (1/u) · u′ → deriva o de dentro (cadeia na raiz) → troca o ponto no fim',
    b: ['f(x, y) = ln(x + «b|(x² + y²)<sup>1/2</sup>»)',
      '~ raiz vira expoente ½: fica mais fácil derivar',
      '#Regra do ln | (ln u)′ = (1/u) · u′',
      '~ u = x + (x² + y²)<sup>1/2</sup> → a fração é sempre a mesma; o que muda é o parêntese',
      { c: [['*f<sub>x</sub> → y congelado', 'f<sub>x</sub> = ' + F('1', 'x + √(x² + y²)') + '·(«o|1» + ' + F('1', '2') + '(x² + y²)<sup>−1/2</sup>·«b|2x»)', '~ derivada de x = 1 · da raiz: ½(…)<sup>−1/2</sup> · (de dentro) 2x'], ['*f<sub>y</sub> → x congelado', 'f<sub>y</sub> = ' + F('1', 'x + √(x² + y²)') + '·(«o|0» + ' + F('1', '2') + '(x² + y²)<sup>−1/2</sup>·«b|2y»)', '~ x é número → derivada 0 · de dentro: 2y']] },
      '#No ponto (3, 4) | f<sub>x</sub>(3, 4)',
      '√(9 + 16) = √25 = «b|5» → (x² + y²)<sup>−1/2</sup> = 1/5',
      'f<sub>x</sub>(3, 4) = ' + F('1', '3 + 5') + '·(1 + ' + F('1', '2') + '·' + F('1', '5') + '·6)',
      ' = ' + F('1', '8') + '·(1 + ' + F('3', '5') + ') = ' + F('1', '8') + '·' + F('8', '5') + ' = «o|' + F('1', '5') + '»',
      '~ simplificando antes: f<sub>x</sub> = 1/√(x² + y²) → 1/5 também (confere)',
      '=f<sub>x</sub>(3, 4) = 1/5'] };
  q.Q2 = { t: '2) Chapa: T(x, y) = 60/(1 + x² + y²)', r: 'Receita: escreve com expoente −1 → cadeia → troca (1, 2) no fim',
    b: ['T = 60·(1 + x² + y²)<sup>−1</sup>',
      { c: [['*T<sub>x</sub>', '−60(1 + x² + y²)<sup>−2</sup>·«b|2x»', ' = −120x/(1 + x² + y²)²'], ['*T<sub>y</sub>', '−60(1 + x² + y²)<sup>−2</sup>·«b|2y»', ' = −120y/(1 + x² + y²)²']] },
      '#Em (1, 2)', '1 + 1 + 4 = 6 → 6² = «b|36»', 'T<sub>x</sub> = −120/36 = «o|−10/3»', 'T<sub>y</sub> = −240/36 = «o|−20/3»',
      P2({ x: [-3, 3], y: [-3, 3], w: 270, h: 250, tk: 1, cv: [1, 2, 2.6].map((r, i) => ({ p: t => [r * Math.cos(t), r * Math.sin(t)], t: [0, 6.3], c: [K.o, K.p, K.b][i], d: 1 })), pt: [[1, 2, K.ink, '(1, 2)']], tx: [[-0.6, 0.25, 'quente', K.o, 11]] }),
      '~ negativas: saindo do centro quente, a temperatura cai (mais rápido em y)',
      '=T<sub>x</sub>(1, 2) = −10/3 °C/m · T<sub>y</sub>(1, 2) = −20/3 °C/m'] };
  q.Q3 = { t: '3) z = sen x · cos y, x = πt, y = √t', r: 'Receita: árvore → parciais × derivadas em t',
    b: [ARV('z', ['x', 'y'], ['t']),
      { c: [['*parciais', 'z<sub>x</sub> = cos x · cos y', 'z<sub>y</sub> = −sen x · sen y'], ['*derivadas em t', 'x′ = π', 'y′ = ' + F('1', '2√t')]] },
      'dz/dt = z<sub>x</sub>·x′ + z<sub>y</sub>·y′',
      '=dz/dt = π cos x cos y − ' + F('sen x sen y', '2√t')] };
  q.Q4 = { t: '4) z = x²y³, x = s cos t, y = s sen t', r: 'Receita: árvore com a derivada em cada galho → segue os caminhos até a variável → multiplica no caminho e soma os caminhos',
    b: ['∂z/∂s = ? e ∂z/∂t = ?',
      '#∂z/∂s | caminhos que chegam em s',
      lado(ARV2('s'), '<div>' + 'ramo do x: ∂z/∂x · ∂x/∂s<br>ramo do y: ∂z/∂y · ∂y/∂s' + '</div>'),
      '∂z/∂s = ' + F('∂z', '∂x') + '·' + F('∂x', '∂s') + ' + ' + F('∂z', '∂y') + '·' + F('∂y', '∂s'),
      { c: [['*derivadas de z', '∂z/∂x = «o|2xy³»', '∂z/∂y = «o|3x²y²»'], ['*derivadas em s', '∂x/∂s = «b|cos t»', '∂y/∂s = «b|sen t»']] },
      '∂z/∂s = «o|2xy³»·«b|cos t» + «o|3x²y²»·«b|sen t»',
      '#∂z/∂t | caminhos que chegam em t',
      lado(ARV2('t'), '<div>' + 'ramo do x: ∂z/∂x · ∂x/∂t<br>ramo do y: ∂z/∂y · ∂y/∂t' + '</div>'),
      '∂z/∂t = ' + F('∂z', '∂x') + '·' + F('∂x', '∂t') + ' + ' + F('∂z', '∂y') + '·' + F('∂y', '∂t'),
      '~ x = s cos t → ∂x/∂t = −s sen t · y = s sen t → ∂y/∂t = s cos t',
      '∂z/∂t = «o|2xy³»·«b|(−s·sen t)» + «o|3x²y²»·«b|s·cos t»',
      '~ se quiser tudo em s e t: troca x = s cos t e y = s sen t (∂z/∂s vira 5s⁴cos²t sen³t)',
      '=∂z/∂s = 2xy³ cos t + 3x²y² sen t · ∂z/∂t = −2sxy³ sen t + 3sx²y² cos t'] };
  q.Q5 = { t: '5) z = f(x, y), x = g(t), y = h(t) · dz/dt para t = 3', r: 'Receita: árvore → fórmula da cadeia → troca pelas funções dadas → leva para t = 3 → acha o ponto (x, y) → números',
    b: [lado(ARV3('z', ['x', 'y']), '<div>x = g(t) · y = h(t)<br><br>g(3) = 2 · h(3) = 7<br>g′(3) = 5 · h′(3) = −4<br>f<sub>x</sub>(2, 7) = 6 · f<sub>y</sub>(2, 7) = −8</div>'),
      '#Fórmula pelos caminhos | 2 caminhos até t',
      F('dz', 'dt') + ' = ' + F('∂z', '∂x') + '·' + F('dx', 'dt') + ' + ' + F('∂z', '∂y') + '·' + F('dy', 'dt'),
      ' = f<sub>x</sub>(x, y)·«b|g′(t)» + f<sub>y</sub>(x, y)·«b|h′(t)»',
      '~ ∂z/∂x é f<sub>x</sub> · dx/dt é g′(t), porque x = g(t)',
      '#Leva para t = 3 | acha o ponto',
      ' = f<sub>x</sub>(x, y)·g′(3) + f<sub>y</sub>(x, y)·h′(3)',
      'em t = 3: x = g(3) = 2 · y = h(3) = 7 → ponto «b|(2, 7)»',
      ' = f<sub>x</sub>(2, 7)·g′(3) + f<sub>y</sub>(2, 7)·h′(3)',
      '~ por isso a questão dá f<sub>x</sub> e f<sub>y</sub> justamente em (2, 7)',
      ' = 6·5 − 8·(−4) = 30 + 32 = «o|62»',
      '=dz/dt = 62 em t = 3'] };
  q.Q6 = { t: '6) Inseto: x = √(1 + t), y = 2 + t/3', r: 'Receita: acha o ponto em t = 3 → derivadas em t → cadeia',
    b: ['em t = 3: x = √4 = 2 · y = 2 + 1 = 3 → «b|(2, 3)»',
      { c: [['*x′', '1/(2√(1 + t))', 't = 3: «o|1/4»'], ['*y′', '1/3', '«o|1/3»']] },
      P2({ x: [0, 3.5], y: [1.5, 5], w: 280, h: 230, tk: 1, cv: [{ p: t => [Math.sqrt(1 + t), 2 + t / 3], t: [0, 8], c: K.b, l: [2.4, 4.4, 'caminho'] }], ar: [[2, 3, 2 + 0.25 * 3, 3 + 3 / 3 * 1, K.o, 'velocidade', 6, 0]], pt: [[2, 3, K.ink, 't = 3', 6, 16]] }),
      'dT/dt = T<sub>x</sub>·x′ + T<sub>y</sub>·y′ = 4·(1/4) + 3·(1/3)', ' = 1 + 1 = «o|2»',
      '=dT/dt = 2 °C/s'] };
  q.Q7 = { t: '7) Caixa: ℓ = 1, w = h = 2 · ℓ e w aumentam 2 m/s, h diminui 3 m/s', r: 'Receita: escreve a fórmula → árvore (cada medida depende de t) → regra da cadeia → deriva → troca os números no instante',
    b: [lado(CAIXA('ℓ', 'w', 'h'), '<div>ℓ = 1 · w = h = 2<br><br>«o|dℓ/dt = 2 m/s»<br>«o|dw/dt = 2 m/s»<br>«o|dh/dt = −3 m/s»<br><span style="font-size:.8em;color:#888">h diminui → taxa negativa</span></div>'),
      '#(a) Volume | V = ℓwh',
      ARV3('V', ['ℓ', 'w', 'h']),
      '~ 3 caminhos até t → 3 parcelas somadas',
      F('dV', 'dt') + ' = ' + F('∂V', '∂ℓ') + '·' + F('dℓ', 'dt') + ' + ' + F('∂V', '∂w') + '·' + F('dw', 'dt') + ' + ' + F('∂V', '∂h') + '·' + F('dh', 'dt'),
      { c: [['*∂V/∂ℓ', 'w, h congelados', '«o|wh»'], ['*∂V/∂w', 'ℓ, h congelados', '«o|ℓh»'], ['*∂V/∂h', 'ℓ, w congelados', '«o|ℓw»']] },
      F('dV', 'dt') + ' = wh·«b|2» + ℓh·«b|2» + ℓw·«b|(−3)»',
      '~ no instante ℓ = 1, w = h = 2:',
      ' = 2·2·2 + 1·2·2 − 3·1·2 = 8 + 4 − 6 = «o|6 m³/s»',
      '#(b) Área | A = 2wℓ + 2hw + 2ℓh',
      ARV3('A', ['w', 'ℓ', 'h']),
      F('dA', 'dt') + ' = ' + F('∂A', '∂w') + '·' + F('dw', 'dt') + ' + ' + F('∂A', '∂ℓ') + '·' + F('dℓ', 'dt') + ' + ' + F('∂A', '∂h') + '·' + F('dh', 'dt'),
      { c: [['*∂A/∂w', '2ℓ + 2h', ' = 2 + 4 = «o|6»'], ['*∂A/∂ℓ', '2w + 2h', ' = 4 + 4 = «o|8»'], ['*∂A/∂h', '2ℓ + 2w', ' = 2 + 4 = «o|6»']] },
      '~ cada parcial: só os termos que têm a letra; os outros viram 0',
      ' = (2ℓ + 2h)·«b|2» + (2w + 2h)·«b|2» + (2w + 2ℓ)·«b|(−3)»',
      '~ no instante: (2·1 + 2·2)·2 + (2·2 + 2·2)·2 + (2·2 + 2·1)·(−3)',
      F('dA', 'dt') + ' = 6·«b|2» + 8·«b|2» + 6·«b|(−3)» = 12 + 16 − 18 = «o|10 m²/s»',
      '#(c) Diagonal | D = √(w² + ℓ² + h²) = (w² + ℓ² + h²)<sup>1/2</sup>',
      ARV3('D', ['w', 'ℓ', 'h']),
      '~ no instante: D = √(4 + 1 + 4) = √9 = «b|3»',
      F('∂D', '∂w') + ' = ' + F('1', '2') + '(w² + ℓ² + h²)<sup>−1/2</sup>·«b|2w» = ' + F('w', 'D'),
      '~ igual para os outros: ∂D/∂ℓ = ℓ/D · ∂D/∂h = h/D',
      { c: [['*∂D/∂w', '2/3'], ['*∂D/∂ℓ', '1/3'], ['*∂D/∂h', '2/3']] },
      F('dD', 'dt') + ' = ' + F('2', '3') + '·«b|2» + ' + F('1', '3') + '·«b|2» + ' + F('2', '3') + '·«b|(−3)» = ' + F('4 + 2 − 6', '3') + ' = «o|0»',
      '~ a diagonal fica parada nesse instante: o que ℓ e w ganham, h perde',
      '=(a) dV/dt = 6 m³/s · (b) dA/dt = 10 m²/s · (c) dD/dt = 0 m/s'] };
  q.Q8 = { t: '8) f(x, y) = 5xy² − 4x³y, P(1, 2), u = ⟨5/13, 12/13⟩', r: 'Receita: gradiente → no ponto → u unitário? → D<sub>u</sub>f = ∇f · u',
    b: ['#(a) Gradiente', { c: [['*f<sub>x</sub> → y congelado', '5y² − 12x²y'], ['*f<sub>y</sub> → x congelado', '10xy − 4x³']] },
      '∇f = «o|⟨5y² − 12x²y , 10xy − 4x³⟩»',
      '#(b) No ponto P(1, 2)', '⟨5·4 − 12·2 , 10·2 − 4⟩ = ⟨20 − 24 , 20 − 4⟩ = «o|⟨−4, 16⟩»',
      '#(c) D<sub>u</sub>f | u já é unitário?', '(5/13)² + (12/13)² = 25/169 + 144/169 = 1 «g|✓»',
      P2({ x: [-5, 3], y: [-1, 17], w: 260, h: 270, tk: 4, ar: [[0, 0, -4, 16, K.o, '∇f', -30, 0], [0, 0, 5 / 13 * 7, 12 / 13 * 7, K.b, 'u']], pt: [[0, 0, K.ink, 'P', 6, 16]] }),
      'D<sub>u</sub>f = −4·(5/13) + 16·(12/13) = (−20 + 192)/13 = «o|172/13»',
      '=(a) ⟨5y² − 12x²y, 10xy − 4x³⟩ · (b) ⟨−4, 16⟩ · (c) 172/13 ≈ 13,23'] };
  q.Q9 = { t: '9) f(x, y, z) = x e<sup>2yz</sup>, P(3, 0, 2), u = ⟨2/3, −2/3, 1/3⟩', r: 'Receita: três parciais → no ponto → D<sub>u</sub>f = ∇f · u',
    b: ['#(a) Gradiente', { c: [['*f<sub>x</sub>', 'e<sup>2yz</sup>'], ['*f<sub>y</sub>', 'x·e<sup>2yz</sup>·«b|2z»', ' = 2xz e<sup>2yz</sup>'], ['*f<sub>z</sub>', 'x·e<sup>2yz</sup>·«b|2y»', ' = 2xy e<sup>2yz</sup>']] },
      '#(b) No ponto', 'y = 0 → e<sup>0</sup> = «b|1»', '∇f(P) = ⟨1 , 2·3·2 , 0⟩ = «o|⟨1, 12, 0⟩»',
      '#(c) D<sub>u</sub>f', '~ u: 4/9 + 4/9 + 1/9 = 1 «g|✓»', '1·(2/3) + 12·(−2/3) + 0 = (2 − 24)/3 = «o|−22/3»',
      '=(a) ⟨e<sup>2yz</sup>, 2xz e<sup>2yz</sup>, 2xy e<sup>2yz</sup>⟩ · (b) ⟨1, 12, 0⟩ · (c) −22/3'] };
  q.Q10 = { t: '10) f(x, y) = 1 + 2x√y em (3, 4), v = ⟨4, −3⟩', r: 'Receita: gradiente no ponto → normaliza v → produto escalar',
    b: [{ c: [['*f<sub>x</sub>', '2√y', '(3, 4): «o|4»'], ['*f<sub>y</sub>', '2x · ' + F('1', '2√y') + ' = ' + F('x', '√y'), '(3, 4): «o|3/2»']] },
      '∇f(3, 4) = ⟨4 , 3/2⟩',
      '#Unitário', '|v| = √(16 + 9) = 5 → u = ⟨4/5 , −3/5⟩',
      P2({ x: [-1, 5], y: [-3, 2.5], w: 280, h: 230, tk: 1, ar: [[0, 0, 4, 1.5, K.o, '∇f', 4, -4], [0, 0, 4 / 5 * 3, -3 / 5 * 3, K.b, 'u', 6, 12]], pt: [[0, 0, K.ink, '(3, 4)', -46, -8]] }),
      'D<sub>u</sub>f = 4·(4/5) + (3/2)·(−3/5) = 16/5 − 9/10 = «o|23/10»',
      '=D<sub>u</sub>f = 23/10 = 2,3'] };
  q.Q11 = { t: '11) f = x eʸ + y eᶻ + z eˣ em (0, 0, 0), v = ⟨5, 1, −2⟩', r: 'Receita: três parciais → na origem → normaliza v',
    b: [{ c: [['*f<sub>x</sub>', 'eʸ + z eˣ', '→ 1'], ['*f<sub>y</sub>', 'x eʸ + eᶻ', '→ 1'], ['*f<sub>z</sub>', 'y eᶻ + eˣ', '→ 1']] },
      '~ na origem: e⁰ = 1 e os termos com x, y ou z somem',
      '∇f(0, 0, 0) = «o|⟨1, 1, 1⟩»', '|v| = √(25 + 1 + 4) = √30',
      'D<sub>u</sub>f = (5 + 1 − 2)/√30 = «o|4/√30»',
      '=D<sub>u</sub>f = 4/√30 ≈ 0,73'] };
  q.Q12 = { t: '12) f(x, y) = √(xy) em P(2, 8) na direção de Q(5, 4)', r: 'Receita: v = Q − P → normaliza → gradiente no ponto → produto escalar',
    b: [{ c: [['*f<sub>x</sub>', F('y', '2√(xy)'), 'P: 8/8 = «o|1»'], ['*f<sub>y</sub>', F('x', '2√(xy)'), 'P: 2/8 = «o|1/4»']] },
      '~ em P: √(2·8) = 4 → 2√(xy) = 8',
      '#Direção', 'v = Q − P = (5 − 2 , 4 − 8) = ⟨3, −4⟩ · |v| = 5 → u = ⟨3/5 , −4/5⟩',
      P2({ x: [0, 6], y: [2, 10], w: 260, h: 250, tk: 2, ar: [[2, 8, 5, 4, K.b, 'v', 6, 0]], pt: [[2, 8, K.o, 'P(2, 8)'], [5, 4, K.ink, 'Q(5, 4)']] }),
      'D<sub>u</sub>f = 1·(3/5) + (1/4)·(−4/5) = 3/5 − 1/5 = «o|2/5»',
      '=D<sub>u</sub>f = 2/5'] };
  q.Q13 = { t: '13) Taxa máxima de f(x, y) = sen(xy) em (1, 0)', r: 'Receita: taxa máxima = ‖∇f‖, na direção do próprio ∇f',
    b: [{ c: [['*f<sub>x</sub>', 'y·cos(xy)', '(1, 0): «o|0»'], ['*f<sub>y</sub>', 'x·cos(xy)', '(1, 0): «o|1»']] },
      '∇f(1, 0) = ⟨0, 1⟩', '‖∇f‖ = √(0 + 1) = «o|1»',
      '=taxa máxima 1, na direção ⟨0, 1⟩'] };
  q.Q14 = { t: '14) Bola de metal: T ∝ 1/distância', r: 'Receita: monta T com K → acha K pelo dado → vetor direção unitário → gradiente → D<sub>u</sub>T = ∇T · u⃗',
    b: ['#Monta T e acha o K',
      'T(x, y, z) = ' + F('K', '√(x² + y² + z²)'),
      'T(1, 2, 2) = 120 «b|(dado no problema)»',
      'substituindo: ' + F('K', '√(1² + 2² + 2²)') + ' = 120 → ' + F('K', '3') + ' = 120 → «o|K = 360»',
      'T(x, y, z) = ' + F('360', '√(x² + y² + z²)') + ' = «o|360·(x² + y² + z²)<sup>−1/2</sup>»',
      '~ escreve com expoente: fica fácil derivar pela regra da potência',
      '#Direção | u⃗ = v⃗ / ‖v⃗‖',
      BOLA,
      { s: ['v⃗ = (2, 1, 3) − (1, 2, 2) = (1, −1, 1)', '‖v⃗‖ = √(1² + (−1)² + 1²) = √3', 'u⃗ = ' + F('v⃗', '‖v⃗‖') + ' = «o|(1/√3 , −1/√3 , 1/√3)»'], a: '' },
      '#Gradiente | ∇T = (T<sub>x</sub>, T<sub>y</sub>, T<sub>z</sub>)',
      'T<sub>x</sub> = 360·(−1/2)·(x² + y² + z²)<sup>−3/2</sup>·«b|2x»',
      '~ o −1/2 desce, o expoente vira −3/2 e a cadeia traz o 2x (o 2 corta com o 1/2)',
      '∇T = ( ' + F('−360x', '(x² + y² + z²)<sup>3/2</sup>') + ' , ' + F('−360y', '(x² + y² + z²)<sup>3/2</sup>') + ' , ' + F('−360z', '(x² + y² + z²)<sup>3/2</sup>') + ' )',
      '#Substitui no ponto | (1, 2, 2)',
      '1 + 4 + 4 = 9 → 9<sup>3/2</sup> = «o|27»',
      '∇T(1, 2, 2) = ( ' + F('−360·1', '27') + ' , ' + F('−360·2', '27') + ' , ' + F('−360·2', '27') + ' ) = «o|( −40/3 , −80/3 , −80/3 )»',
      '#Assim | D<sub>u</sub>T = ∇T · u⃗',
      'D<sub>u</sub>T(1, 2, 2) = (−40/3 , −80/3 , −80/3) · (1/√3 , −1/√3 , 1/√3)',
      ' = ' + F('−40 + 80 − 80', '3√3') + ' = «o|−40/(3√3)»',
      '~ negativo: indo para (2, 1, 3) a temperatura cai',
      '=D<sub>u</sub>T(1, 2, 2) = −40/(3√3) ≈ −7,7 °C/u.c.'] };
  q.Q15 = { t: '15) Potencial V = 5x² − 3xy + xyz em P(3, 4, 5)', r: 'Receita: gradiente no ponto → (a) u unitário e produto · (b) direção = ∇V · (c) taxa máx = ‖∇V‖',
    b: ['#Gradiente', { c: [['*V<sub>x</sub>', '10x − 3y + yz', '30 − 12 + 20 = «o|38»'], ['*V<sub>y</sub>', '−3x + xz', '−9 + 15 = «o|6»'], ['*V<sub>z</sub>', 'xy', '3·4 = «o|12»']] },
      '∇V(3, 4, 5) = ⟨38, 6, 12⟩',
      '#(a) direção de v = i + j − k', '|v| = √3 (não é unitário!) → u = ⟨1, 1, −1⟩/√3',
      'D<sub>u</sub>V = (38 + 6 − 12)/√3 = «o|32/√3» ≈ 18,48',
      '#(b) varia mais rápido | direção do ∇V', '«o|⟨38, 6, 12⟩»',
      '#(c) taxa máxima | ‖∇V‖', '√(1444 + 36 + 144) = √1624 = «o|2√406» ≈ 40,3',
      '~ compare: na direção de v deu 18,48 < 40,3',
      '=(a) 32/√3 · (b) ⟨38, 6, 12⟩ · (c) 2√406 ≈ 40,3'] };
  q.Q16a = { t: '16a) f(x, y) = 9 − 2x + 4y − x² − 4y²', r: 'Receita: ① f<sub>x</sub> e f<sub>y</sub> → ② iguala a zero e resolve o sistema (todos os pontos) → ③ derivadas de 2ª ordem → ④ D em CADA ponto → ⑤ valor de f',
    b: ['~ ponto crítico = onde as duas inclinações (f<sub>x</sub> e f<sub>y</sub>) zeram ao mesmo tempo: a superfície fica “plana” → pode ser topo, fundo ou sela',
      '#Derivadas de 1ª ordem | termo a termo',
      { c: [['*f<sub>x</sub> → y congelado (vira número)', '9 → 0', '−2x → «b|−2»', '4y → 0 <small style="opacity:.6">(só tem y: é constante)</small>', '−x² → «b|−2x»', '−4y² → 0', 'f<sub>x</sub> = «o|−2 − 2x»'], ['*f<sub>y</sub> → x congelado (vira número)', '9 → 0', '−2x → 0 <small style="opacity:.6">(só tem x: é constante)</small>', '4y → «b|4»', '−x² → 0', '−4y² → «b|−8y»', 'f<sub>y</sub> = «o|4 − 8y»']] },
      '#Iguala a zero | f<sub>x</sub> = 0 e f<sub>y</sub> = 0',
      { s: ['−2 − 2x = 0', '4 − 8y = 0'], a: 'cada equação tem uma letra só: resolve direto' },
      { c: [['*1ª equação', '−2x = 2', 'x = 2/(−2)', '«o|x = −1»'], ['*2ª equação', '−8y = −4', 'y = −4/(−8)', '«o|y = 1/2»']] },
      'um único ponto crítico: «b|P = (−1, 1/2)»',
      '#Derivadas de 2ª ordem | deriva de novo',
      { c: [['*f<sub>xx</sub>', '(−2 − 2x) em x', ' = «o|−2»'], ['*f<sub>yy</sub>', '(4 − 8y) em y', ' = «o|−8»'], ['*f<sub>xy</sub>', '(−2 − 2x) em y', ' = «o|0» <small style="opacity:.6">(não tem y)</small>']] },
      '#Teste do D | D = f<sub>xx</sub>·f<sub>yy</sub> − (f<sub>xy</sub>)²',
      { c: [['*D > 0 e f<sub>xx</sub> > 0', '«g|MÍNIMO» (fundo)', '~ curva para cima'], ['*D > 0 e f<sub>xx</sub> < 0', '«g|MÁXIMO» (topo)', '~ curva para baixo'], ['*D < 0', '«r|SELA»', '~ sobe num lado, desce no outro'], ['*D = 0', 'teste não decide']] },
      'D = (−2)·(−8) − 0² = «o|16»',
      'D = 16 > 0 → é extremo · f<sub>xx</sub> = −2 < 0 → «g|MÁXIMO»',
      '#Valor no ponto | f(−1, 1/2)',
      '9 − 2·(«b|−1») + 4·(«b|1/2») − («b|−1»)² − 4·(«b|1/2»)²',
      ' = 9 + 2 + 2 − 1 − 4·(1/4) = 9 + 2 + 2 − 1 − 1 = «o|11»',
      S3({ f: (x, y) => 9 - 2 * x + 4 * y - x * x - 4 * y * y, x: [-3, 1], y: [-0.5, 1.5], n: 14, zs: .25, zmax: 11, pt: [[-1, 0.5, null, K.g, 'máx (−1; 0,5; 11)']] }),
      '~ o gráfico confere: um “morro” com o topo em (−1; 0,5; 11)',
      '=máximo local f(−1, 1/2) = 11 · não há mínimo nem sela'] };
  q.Q16b = { t: '16b) f(x, y) = x² + y² + x²y + 4', r: 'Receita: ① f<sub>x</sub> e f<sub>y</sub> → ② iguala a zero e resolve o sistema (todos os pontos) → ③ derivadas de 2ª ordem → ④ D em CADA ponto → ⑤ valor de f',
    b: ['~ ponto crítico = onde as duas inclinações (f<sub>x</sub> e f<sub>y</sub>) zeram ao mesmo tempo: a superfície fica “plana” → pode ser topo, fundo ou sela',
      '#Derivadas de 1ª ordem | termo a termo',
      { c: [['*f<sub>x</sub> → y congelado', 'x² → «b|2x»', 'y² → 0', 'x²y → «b|2x·y» <small style="opacity:.6">(y é número multiplicando)</small>', '4 → 0', 'f<sub>x</sub> = «o|2x + 2xy»'], ['*f<sub>y</sub> → x congelado', 'x² → 0', 'y² → «b|2y»', 'x²y → «b|x²» <small style="opacity:.6">(x² é número multiplicando)</small>', '4 → 0', 'f<sub>y</sub> = «o|2y + x²»']] },
      '#Iguala a zero | o sistema',
      { s: ['2x + 2xy = 0', '2y + x² = 0'], a: 'começa pela que dá para fatorar' },
      '2x + 2xy = «o|2x(1 + y)» = 0',
      '~ produto = 0 → um dos fatores é 0. NÃO divida por x: perderia o caso x = 0',
      '2x = 0 → «b|x = 0» · ou · 1 + y = 0 → «b|y = −1»',
      '~ cada caso vai na 2ª equação (2y + x² = 0) para achar a outra letra',
      { c: [['*caso x = 0', '2y + 0² = 0', '2y = 0 → y = 0', '«o|P₁ = (0, 0)»'], ['*caso y = −1', '2·(−1) + x² = 0', 'x² = 2 → x = ±√2', '«o|P₂ = (√2, −1)» e «o|P₃ = (−√2, −1)»']] },
      'três pontos críticos → o teste é feito em «b|cada um»',
      '#Derivadas de 2ª ordem | deriva de novo',
      { c: [['*f<sub>xx</sub>', '(2x + 2xy) em x', ' = «o|2 + 2y»'], ['*f<sub>yy</sub>', '(2y + x²) em y', ' = «o|2»'], ['*f<sub>xy</sub>', '(2x + 2xy) em y', ' = «o|2x»']] },
      '~ f<sub>xx</sub> e f<sub>xy</sub> têm letras → troca o ponto antes de montar o D',
      '#Teste do D em cada ponto | D = f<sub>xx</sub>·f<sub>yy</sub> − (f<sub>xy</sub>)²',
      { c: [['*D > 0 e f<sub>xx</sub> > 0', '«g|MÍNIMO» (fundo)', '~ curva para cima'], ['*D > 0 e f<sub>xx</sub> < 0', '«g|MÁXIMO» (topo)', '~ curva para baixo'], ['*D < 0', '«r|SELA»', '~ sobe num lado, desce no outro'], ['*D = 0', 'teste não decide']] },
      { c: [['*(0, 0)', 'f<sub>xx</sub> = 2 + 2·0 = 2', 'f<sub>yy</sub> = 2', 'f<sub>xy</sub> = 2·0 = 0', 'D = 2·2 − 0² = 4', 'D > 0 e f<sub>xx</sub> > 0 → «g|MÍNIMO»'], ['*(√2, −1)', 'f<sub>xx</sub> = 2 + 2·(−1) = 0', 'f<sub>yy</sub> = 2', 'f<sub>xy</sub> = 2√2', 'D = 0·2 − (2√2)² = −8', 'D < 0 → «r|SELA»'], ['*(−√2, −1)', 'f<sub>xx</sub> = 0', 'f<sub>yy</sub> = 2', 'f<sub>xy</sub> = −2√2', 'D = 0 − (−2√2)² = −8', 'D < 0 → «r|SELA»']] },
      '~ (2√2)² = 4·2 = 8 · ao quadrado o sinal some, por isso os dois dão −8',
      '#Valores | troca cada ponto em f',
      'f(0, 0) = 0 + 0 + 0 + 4 = «o|4»',
      'f(±√2, −1) = («b|2») + («b|1») + («b|2»)·(«b|−1») + 4 = 2 + 1 − 2 + 4 = «o|5»',
      '~ x² = 2 · y² = 1 · x²y = 2·(−1)',
      S3({ f: (x, y) => Math.min(x * x + y * y + x * x * y + 4, 9), x: [-2.2, 2.2], y: [-2, 1.4], n: 18, zs: .45, zmax: 9, pt: [[0, 0, null, K.g, 'mín 4'], [1.414, -1, null, K.r, 'sela'], [-1.414, -1, null, K.r, 'sela']] }),
      '=mínimo local = 4 em (0, 0) · pontos de sela em (√2, −1) e (−√2, −1), com f = 5 · não há máximo'] };
  q.Q16c = { t: '16c) f(x, y) = x³ − 12xy + 8y³', r: 'Receita: ① f<sub>x</sub> e f<sub>y</sub> → ② iguala a zero e resolve o sistema (todos os pontos) → ③ derivadas de 2ª ordem → ④ D em CADA ponto → ⑤ valor de f',
    b: ['~ ponto crítico = onde as duas inclinações (f<sub>x</sub> e f<sub>y</sub>) zeram ao mesmo tempo: a superfície fica “plana” → pode ser topo, fundo ou sela',
      '#Derivadas de 1ª ordem | termo a termo',
      { c: [['*f<sub>x</sub> → y congelado', 'x³ → «b|3x²»', '−12xy → «b|−12y» <small style="opacity:.6">(−12y é número multiplicando x)</small>', '8y³ → 0', 'f<sub>x</sub> = «o|3x² − 12y»'], ['*f<sub>y</sub> → x congelado', 'x³ → 0', '−12xy → «b|−12x»', '8y³ → «b|24y²»', 'f<sub>y</sub> = «o|−12x + 24y²»']] },
      '#Iguala a zero | isola uma letra em cada',
      { s: ['3x² − 12y = 0', '−12x + 24y² = 0'], a: 'as duas letras aparecem nas duas: isola e substitui' },
      { c: [['*1ª equação', '12y = 3x²', 'y = 3x²/12', '«o|y = x²/4»'], ['*2ª equação', '12x = 24y²', 'x = 24y²/12', '«o|x = 2y²»']] },
      '#Substitui | y = x²/4 dentro de x = 2y²',
      'x = 2·(x²/4)² = 2·x⁴/16 = «b|x⁴/8»',
      '~ multiplica por 8: 8x = x⁴',
      'x⁴ − 8x = 0 → põe x em evidência → «o|x(x³ − 8) = 0»',
      '~ de novo produto = 0: não divida por x',
      'x = 0 · ou · x³ = 8 → x = ∛8 = 2',
      '~ volta em y = x²/4 para achar o y de cada x',
      { c: [['*x = 0', 'y = 0²/4 = 0', '«o|P₁ = (0, 0)»'], ['*x = 2', 'y = 2²/4 = 1', '«o|P₂ = (2, 1)»']] },
      '#Derivadas de 2ª ordem | deriva de novo',
      { c: [['*f<sub>xx</sub>', '(3x² − 12y) em x', ' = «o|6x»'], ['*f<sub>yy</sub>', '(−12x + 24y²) em y', ' = «o|48y»'], ['*f<sub>xy</sub>', '(3x² − 12y) em y', ' = «o|−12»']] },
      '#Teste do D em cada ponto | D = f<sub>xx</sub>·f<sub>yy</sub> − (f<sub>xy</sub>)²',
      { c: [['*D > 0 e f<sub>xx</sub> > 0', '«g|MÍNIMO» (fundo)', '~ curva para cima'], ['*D > 0 e f<sub>xx</sub> < 0', '«g|MÁXIMO» (topo)', '~ curva para baixo'], ['*D < 0', '«r|SELA»', '~ sobe num lado, desce no outro'], ['*D = 0', 'teste não decide']] },
      { c: [['*(0, 0)', 'f<sub>xx</sub> = 6·0 = 0', 'f<sub>yy</sub> = 48·0 = 0', 'f<sub>xy</sub> = −12', 'D = 0·0 − (−12)² = −144', 'D < 0 → «r|SELA»'], ['*(2, 1)', 'f<sub>xx</sub> = 6·2 = 12', 'f<sub>yy</sub> = 48·1 = 48', 'f<sub>xy</sub> = −12', 'D = 12·48 − 144 = 576 − 144 = 432', 'D > 0 e f<sub>xx</sub> > 0 → «g|MÍNIMO»']] },
      '#Valores | troca cada ponto em f',
      'f(0, 0) = 0 − 0 + 0 = «o|0»',
      'f(2, 1) = 2³ − 12·2·1 + 8·1³ = 8 − 24 + 8 = «o|−8»',
      S3({ f: (x, y) => Math.max(Math.min(x ** 3 - 12 * x * y + 8 * y ** 3, 12), -10), x: [-1.5, 3], y: [-1, 1.8], n: 18, zs: .3, zmax: 12, pt: [[2, 1, null, K.g, 'mín −8'], [0, 0, null, K.r, 'sela']] }),
      '=mínimo local = −8 em (2, 1) · ponto de sela em (0, 0), com f = 0 · não há máximo'] };
  q.Q17 = { t: '17) Três números positivos com soma 100 e produto máximo', r: 'Receita: usa a soma para tirar uma variável → zera as derivadas → resolve o sistema',
    b: ['#Tira o z | x + y + z = 100', 'z = 100 − x − y', 'P = xy(100 − x − y) = 100xy − x²y − xy²',
      '#Zera as derivadas',
      { c: [['*P<sub>x</sub>', '100y − 2xy − y²', ' = y(100 − 2x − y) = 0'], ['*P<sub>y</sub>', '100x − x² − 2xy', ' = x(100 − x − 2y) = 0']] },
      '~ x, y > 0: não podem ser os fatores x ou y',
      { s: ['2x + y = 100', 'x + 2y = 100'], a: '→ subtrai: x − y = 0 → x = y → 3x = 100' },
      'x = y = «o|100/3» → z = 100 − 200/3 = «o|100/3»',
      '=os três valem 100/3 (produto máximo quando são iguais)'] };
  q.Q18 = { t: '18) Caixa de volume máximo com as 12 arestas somando c', r: 'Receita: vínculo das arestas tira o z → V(x, y) → V<sub>x</sub> = 0 e V<sub>y</sub> = 0 → resolve por substituição',
    b: [lado(CAIXA('x', 'y', 'z'), '<div>4 arestas de cada tamanho<br>(4 de x, 4 de y, 4 de z)</div>'),
      '#Vínculo | soma das arestas = c',
      '4x + 4y + 4z = c', '4(x + y + z) = c → x + y + z = c/4', '→ «o|z = c/4 − x − y»',
      '#Volume em x e y',
      'V = xyz', 'V(x, y) = xy · (c/4 − x − y)', 'V(x, y) = xy·' + F('c', '4') + ' − x²y − xy²',
      { s: ['V<sub>x</sub> = y·' + F('c', '4') + ' − 2xy − y²', 'V<sub>y</sub> = x·' + F('c', '4') + ' − x² − 2xy'], a: '' },
      '#Pontos críticos | V<sub>x</sub> = 0 e V<sub>y</sub> = 0',
      { c: [['*(I) V<sub>x</sub> = 0', 'y·c/4 − 2xy − y² = 0', '→ y·(c/4 − 2x − y) = 0', '«r|y = 0» (não serve) ou c/4 − 2x − y = 0', '→ «o|y = c/4 − 2x»'], ['*(II) V<sub>y</sub> = 0', 'x·c/4 − x² − 2xy = 0', '→ x·(c/4 − x − 2y) = 0', '«r|x = 0» (não serve)', '→ «o|c/4 − x − 2y = 0» (II*)']] },
      '~ caixa com lado zero não tem volume: descarta y = 0 e x = 0',
      '#Substitui y na eq. (II*)',
      'c/4 − x − 2·(c/4 − 2x) = 0', 'c/4 − x − c/2 + 4x = 0', '3x − c/4 = 0 → 3x = c/4 → «o|x = c/12»',
      '#Volta no y e no z',
      'y = c/4 − 2·' + F('c', '12') + ' = ' + F('c', '4') + ' − ' + F('c', '6') + ' = ' + F('3c − 2c', '12') + ' = «o|c/12»',
      'z = c/4 − x − y = ' + F('c', '4') + ' − ' + F('c', '12') + ' − ' + F('c', '12') + ' = «o|c/12»',
      '=x = y = z = c/12: um cubo de aresta c/12'] };
  q.Q19 = { t: '19) Caixa sem tampa com 32 000 cm³ e menos papelão', r: 'Receita: vínculo do volume tira o z → área em x e y → zera as derivadas → testa o D',
    b: [CAIXA('x', 'y', 'z', false),
      '#Vínculo | xyz = 32 000', 'z = 32 000/(xy)',
      '#Área (sem tampa)', 'S = xy + 2xz + 2yz = «o|xy + 64 000/y + 64 000/x»',
      '#Zera as derivadas', { c: [['*S<sub>x</sub>', 'y − 64 000/x² = 0'], ['*S<sub>y</sub>', 'x − 64 000/y² = 0']] },
      'simetria: x = y → x³ = 64 000 → x = «o|40» → z = 32 000/1600 = «o|20»',
      '#Teste do D', 'S<sub>xx</sub> = 128 000/x³ = 2 · S<sub>yy</sub> = 2 · S<sub>xy</sub> = 1 → D = 4 − 1 = 3 > 0 e S<sub>xx</sub> > 0 → «g|MÍNIMO»',
      '=base quadrada de 40 cm × 40 cm e altura 20 cm'] };

  /* ================= MÓDULO 1 · Integrais (aulas 1 a 11) ================= */
  const INT = (a, b) => '∫<sub>' + a + '</sub><sup>' + b + '</sup>';
  q.i1 = { t: 'Primitivas mais gerais', r: 'Receita: pergunte "quem derivado dá isso?" → tabela → + C',
    b: [{ c: [['*a) sen x', '(−cos x)′ = sen x', '→ «o|−cos x + C»'], ['*b) 1/x', '(ln |x|)′ = 1/x', '→ «o|ln |x| + C»'], ['*c) xⁿ', 'sobe 1 e divide', '→ «o|' + F('xⁿ⁺¹', 'n + 1') + ' + C»']] },
      '~ o + C aparece porque a derivada de qualquer número é 0',
      '=a) −cos x + C · b) ln |x| + C · c) xⁿ⁺¹/(n + 1) + C'] };
  q.i2 = { t: 'f′(x) = 4x + 5 e f(2) = 3', r: 'Receita: primitiva com + C → substitui o ponto dado → acha C',
    b: ['#Primitiva | xⁿ → xⁿ⁺¹/(n + 1)', 'f(x) = 4 · ' + F('x²', '2') + ' + 5x + C = «b|2x² + 5x + C»',
      '#Usar f(2) = 3 | troca x por 2', '2 · 2² + 5 · 2 + C = 3', '8 + 10 + C = 3 → «o|C = −15»',
      '=f(x) = 2x² + 5x − 15'] };
  q.i3 = { t: 'f″ = −2 + 12x − 12x², f(0) = 4, f′(0) = 12', r: 'Receita: primitiva duas vezes → uma constante em cada → uma condição para cada',
    b: ['#1ª primitiva | acha f′', 'f′(x) = −2x + 6x² − 4x³ + «b|C₁»', 'f′(0) = 12 → «o|C₁ = 12»',
      '#2ª primitiva | acha f', 'f(x) = −x² + 2x³ − x⁴ + 12x + «b|C₂»', 'f(0) = 4 → «o|C₂ = 4»',
      '~ f″ → duas primitivas → duas constantes',
      '=f(x) = −x⁴ + 2x³ − x² + 12x + 4'] };
  q.i4 = { t: 'Área sob y = x² com 4 retângulos', r: 'Receita: Δx = (b − a)/n → alturas nas pontas → soma f · Δx',
    b: [P2({ x: [-0.1, 1.15], y: [-0.1, 1.1], w: 300, h: 220, fill: (x, y) => { const k = Math.min(3, Math.floor(x * 4)); return x >= 0 && x <= 1 && y >= 0 && y <= ((k + 1) / 4) ** 2 }, fc: 'rgba(224,96,26,.22)', cv: [{ f: x => x * x, c: K.b, w: 2.6 }], tx: [[0.6, 0.15, 'direita', K.o, 12]] }),
      '#Largura | Δx = (1 − 0)/4', 'Δx = «b|1/4»',
      { c: [['*esquerda (0, ¼, ½, ¾)', '¼ · (0 + 1/16 + 4/16 + 9/16)', ' = 14/64 = «o|0,21875»'], ['*direita (¼, ½, ¾, 1)', '¼ · (1/16 + 4/16 + 9/16 + 1)', ' = 30/64 = «o|0,46875»']] },
      '~ x² cresce: a esquerda fica abaixo, a direita fica acima',
      '=0,21875 < A < 0,46875 (a exata é 1/3)'] };
  q.i5 = { t: '∫ₐᵇ c dx pela definição', r: 'Receita: Δx = (b − a)/n → todas as alturas valem c → soma → limite',
    b: ['#Soma | n retângulos iguais', 'Σ c · ' + F('b − a', 'n') + ' = n · c · ' + F('b − a', 'n') + ' = «b|c(b − a)»', '~ o n cancela: a soma nem depende de n',
      '#Limite | n → ∞', 'lim c(b − a) = «o|c(b − a)»',
      '=∫ₐᵇ c dx = c(b − a): altura × base'] };
  q.i6 = { t: 'Derivada de g(x) = ∫₀ˣ √(1 + t²) dt', r: 'Receita: TFC 1 → derivar a integral de a até x devolve o integrando com t → x',
    b: ['#TFC parte 1 | d/dx ∫ₐˣ f(t) dt = f(x)', 'f(t) = √(1 + t²)', 'g′(x) = «o|√(1 + x²)»', '~ não precisa integrar nada', '=g′(x) = √(1 + x²)'] };
  q.i7 = { t: 'Área sob y = x² de 0 até 1', r: 'Receita: primitiva → F(b) − F(a)',
    b: ['#Primitiva | x² → x³/3', '#TFC parte 2 | F(1) − F(0)', F('1³', '3') + ' − ' + F('0³', '3') + ' = «o|1/3»', '~ o mesmo 1/3 da soma de Riemann, sem limite nenhum', '=A = 1/3'] };
  q.i8 = { t: '∫ sen x: de 0 a π e de 0 a 2π', r: 'Receita: primitiva → F(b) − F(a) → para área, separe onde f troca de sinal',
    b: [P2({ x: [-0.3, 6.6], y: [-1.3, 1.3], w: 340, h: 180, fill: (x, y) => x >= 0 && x <= 6.283 && (Math.sin(x) >= 0 ? y >= 0 && y <= Math.sin(x) : y <= 0 && y >= Math.sin(x)), cv: [{ f: Math.sin, c: K.b, w: 2.6 }], tx: [[1.3, 0.4, '+2', K.g, 15], [4.4, -0.55, '−2', K.r, 15]] }),
      '#Primitiva | sen x → −cos x',
      { c: [['*de 0 a π', '−cos π + cos 0', ' = 1 + 1 = «o|2»'], ['*de 0 a 2π', '−cos 2π + cos 0', ' = −1 + 1 = «r|0»']] },
      '#Área de 0 a 2π | some os módulos', '|2| + |−2| = «o|4»',
      '=área [0, π] = 2 · ∫₀<sup>2π</sup> = 0 · área [0, 2π] = 4'] };
  q.i9 = { t: '∫₁³ eˣ dx e ∫₃⁶ dx/x', r: 'Receita: primitiva da tabela → F(b) − F(a)',
    b: [{ c: [['*eˣ → eˣ', 'e³ − e¹', ' = «o|e³ − e» ≈ 17,4'], ['*1/x → ln x', 'ln 6 − ln 3', ' = ln(6/3) = «o|ln 2» ≈ 0,693']] },
      '~ ln a − ln b = ln(a/b)', '=e³ − e · ln 2'] };
  q.i10 = { t: '∫ sen x cos x dx', r: 'Receita: u = o "de dentro" → du → troca tudo → integra → volta para x',
    b: ['#Escolher u | a derivada aparece fora', 'u = «b|sen x» → du = «b|cos x dx»',
      '#Trocar | ∫ u du', '∫ u du = u²/2 + C',
      '#Voltar | u = sen x', '«o|sen²x/2 + C»', '=∫ sen x cos x dx = sen²x/2 + C'] };
  q.i11 = { t: '∫₁ᵉ (ln x)/x dx', r: 'Receita: u = ln x → du = dx/x → troca os limites → integra em u',
    b: ['#Escolher u | ln x, porque (ln x)′ = 1/x está fora', 'u = ln x → du = ' + F('1', 'x') + ' dx',
      '#Limites novos | x → u', { c: [['*x = 1', 'u = ln 1 = «b|0»'], ['*x = e', 'u = ln e = «b|1»']] },
      '#Integrar | sem voltar para x', '∫₀¹ u du = ' + F('u²', '2') + ' |₀¹ = «o|1/2»', '=1/2'] };
  q.i12 = { t: '∫ √(2x + 1) dx e ∫ x/√(1 − 4x²) dx', r: 'Receita: u = de dentro da raiz → ajusta o número do du → potência → volta',
    b: [{ c: [['*d) u = 2x + 1', 'du = 2 dx → dx = du/2', '∫ u<sup>1/2</sup> du/2', ' = ½ · u<sup>3/2</sup>/(3/2)', ' = «o|⅓(2x + 1)<sup>3/2</sup> + C»'], ['*e) u = 1 − 4x²', 'du = −8x dx → x dx = −du/8', '∫ u<sup>−1/2</sup>(−du/8)', ' = −⅛ · u<sup>1/2</sup>/(1/2)', ' = «o|−¼√(1 − 4x²) + C»']] },
      '~ o número que falta no du entra dividindo', '=d) ⅓(2x + 1)<sup>3/2</sup> + C · e) −¼√(1 − 4x²) + C'] };
  q.i13 = { t: '∫₁² dx/(3 − 5x)² e ∫ (2x + 5)/(x² + 5x − 3) dx', r: 'Receita: u = de dentro → em definida troque os limites → em ∫du/u dá ln',
    b: ['#f) u = 3 − 5x | du = −5 dx', 'limites: x = 1 → u = −2 · x = 2 → u = −7',
      '−⅕ ∫₋₂<sup>−7</sup> u⁻² du = −⅕ [−1/u]₋₂<sup>−7</sup> = −⅕(1/7 − 1/2) = «o|1/14»',
      '#g) u = x² + 5x − 3 | du = (2x + 5) dx', '~ o numerador é exatamente du', '∫ du/u = «o|ln |x² + 5x − 3| + C»',
      '=f) 1/14 · g) ln |x² + 5x − 3| + C'] };
  q.i14 = { t: '∫ ln x dx', r: 'Receita: LIATE → u = ln x, dv = dx → uv − ∫ v du',
    b: [{ c: [['*u (deriva)', 'u = ln x', 'du = «b|dx/x»'], ['*dv (integra)', 'dv = dx', 'v = «b|x»']] },
      '#Fórmula | uv − ∫ v du', 'x ln x − ∫ x · ' + F('1', 'x') + ' dx = x ln x − ∫ 1 dx',
      '«o|x ln x − x + C»', '~ conferindo: (x ln x − x)′ = ln x + 1 − 1 = ln x «g|✓»', '=x ln x − x + C'] };
  q.i15 = { t: '∫ t² eᵗ dt', r: 'Receita: LIATE (A antes de E) → partes → sobrou ∫ t eᵗ → partes de novo',
    b: ['#1ª vez | u = t², dv = eᵗ dt', 'du = 2t dt · v = eᵗ', 't²eᵗ − 2«b|∫ t eᵗ dt»',
      '#2ª vez | u = t, dv = eᵗ dt', 'du = dt · v = eᵗ', '∫ t eᵗ dt = t eᵗ − eᵗ',
      '#Juntar | cuidado com o −2', 't²eᵗ − 2(t eᵗ − eᵗ) = «o|eᵗ(t² − 2t + 2) + C»',
      '=eᵗ(t² − 2t + 2) + C'] };
  q.i16 = { t: 'Área sob y = x e<sup>−x</sup> de 0 a 4', r: 'Receita: área = ∫ (f ≥ 0) → partes (u = x) → F(4) − F(0)',
    b: [P2({ x: [-0.3, 4.4], y: [-0.08, 0.45], w: 320, h: 180, fill: (x, y) => x >= 0 && x <= 4 && y >= 0 && y <= x * Math.exp(-x), cv: [{ f: x => x * Math.exp(-x), c: K.b, w: 2.6 }] }),
      { c: [['*u', 'u = x → du = dx'], ['*dv', 'dv = e<sup>−x</sup> dx → v = «b|−e<sup>−x</sup>»']] },
      '#Primitiva | uv − ∫ v du', '−x e<sup>−x</sup> − ∫ (−e<sup>−x</sup>) dx = «b|−e<sup>−x</sup>(x + 1)»',
      '#De 0 a 4 | F(4) − F(0)', '−5e<sup>−4</sup> − (−1) = «o|1 − 5e<sup>−4</sup>» ≈ 0,908',
      '=Área = 1 − 5e<sup>−4</sup> ≈ 0,908'] };
  q.i17 = { t: '∫ (x³ + x)/(x − 1) dx', r: 'Receita: grau de cima ≥ grau de baixo → divida primeiro → integre o quociente e o resto',
    b: ['#Divisão | (x³ + x) ÷ (x − 1)', 'quociente «b|x² + x + 2» · resto «b|2»',
      F('x³ + x', 'x − 1') + ' = x² + x + 2 + ' + F('2', 'x − 1'),
      '#Integrar | termo a termo', '«o|x³/3 + x²/2 + 2x + 2 ln |x − 1| + C»',
      '=x³/3 + x²/2 + 2x + 2 ln |x − 1| + C'] };
  q.i18 = { t: '∫ (x² + 2x − 1)/(2x³ + 3x² − 2x) dx', r: 'Receita: fatore → caso I (A/x + B/(2x − 1) + C/(x + 2)) → raízes acham A, B, C → ln',
    b: ['#Fatorar | evidência e Bhaskara', '2x³ + 3x² − 2x = x(2x² + 3x − 2) = «b|x(2x − 1)(x + 2)»',
      '#Montar | lineares distintos', 'x² + 2x − 1 = A(2x − 1)(x + 2) + Bx(x + 2) + Cx(2x − 1)',
      { c: [['*x = 0', '−1 = −2A', '«o|A = ½»'], ['*x = ½', '¼ = B · 5/4', '«o|B = ⅕»'], ['*x = −2', '−1 = 10C', '«o|C = −1/10»']] },
      '#Integrar | cada fração vira ln', '½ ln |x| + ⅕ · ½ ln |2x − 1| − 1/10 ln |x + 2| + K', '~ o ½ extra vem de u = 2x − 1',
      '=½ ln |x| + 1/10 ln |2x − 1| − 1/10 ln |x + 2| + K'] };
  q.i19 = { t: '∫ (2x² − x + 4)/(x³ + 4x) dx', r: 'Receita: x(x² + 4) → caso III: A/x + (Bx + C)/(x² + 4) → iguale coeficientes → ln e arctg',
    b: ['#Montar | x² + 4 não fatora (Δ < 0)', '2x² − x + 4 = A(x² + 4) + (Bx + C)x = (A + B)x² + Cx + 4A',
      { s: ['A + B = 2', 'C = −1', '4A = 4'], a: '→ «o|A = 1 · B = 1 · C = −1»' },
      '#Separar | três integrais', '∫ ' + F('1', 'x') + ' + ∫ ' + F('x', 'x² + 4') + ' − ∫ ' + F('1', 'x² + 4'),
      { c: [['*1/x', '«o|ln |x|»'], ['*x/(x² + 4)', 'u = x² + 4', '«o|½ ln(x² + 4)»'], ['*1/(x² + 2²)', 'fórmula com a = 2', '«o|½ arctg(x/2)»']] },
      '=ln |x| + ½ ln(x² + 4) − ½ arctg(x/2) + K'] };
  q.i20 = { t: 'Área entre y = eˣ e y = x, de 0 a 1', r: 'Receita: de cima − de baixo → integre de a até b',
    b: [P2({ x: [-0.3, 1.3], y: [-0.3, 2.9], w: 260, h: 240, fill: (x, y) => x >= 0 && x <= 1 && y >= x && y <= Math.exp(x), cv: [{ f: Math.exp, c: K.o, w: 2.6, l: [1.05, 2.75, 'eˣ'] }, { f: x => x, c: K.b, w: 2.6, l: [1.05, 1.15, 'x'] }] }),
      '#Cima e baixo | eˣ > x em [0, 1]', 'A = ∫₀¹ (eˣ − x) dx',
      '#Integrar | primitiva', '[eˣ − x²/2]₀¹ = (e − ½) − (1 − 0) = «o|e − 1,5» ≈ 1,22', '=A = e − 1,5 ≈ 1,22'] };
  q.i21 = { t: 'Área entre y = x − 1 e y² = 2x + 6', r: 'Receita: escreva x em função de y → interseções em y → direita − esquerda',
    b: [P2({ x: [-3.5, 6], y: [-3, 5], w: 300, h: 250, tk: 2, fill: (x, y) => y >= -2 && y <= 4 && x <= y + 1 && x >= y * y / 2 - 3, cv: [{ p: t => [t * t / 2 - 3, t], t: [-3, 4.2], c: K.b, w: 2.4 }, { f: x => x - 1, c: K.o, w: 2.4 }], pt: [[-1, -2, K.r, '(−1, −2)'], [5, 4, K.r, '(5, 4)', -40, -8]] }),
      '#Tudo em y | x = …', { c: [['*reta (direita)', 'x = «b|y + 1»'], ['*parábola (esquerda)', 'x = «b|y²/2 − 3»']] },
      '#Interseções | y + 1 = y²/2 − 3', 'y² − 2y − 8 = 0 → «b|y = −2 e y = 4»',
      '#Integrar | direita − esquerda', '∫₋₂⁴ (−y²/2 + y + 4) dy', ' = [−y³/6 + y²/2 + 4y]₋₂⁴', ' = 40/3 − (−14/3) = «o|18»',
      '=A = 18 u.a.'] };
  q.i22 = { t: 'Área entre y = 0, y = x e y = −x + 5', r: 'Receita: em x o teto muda (duas integrais) · em y é uma só',
    b: [P2({ x: [-0.5, 5.6], y: [-0.5, 3.2], w: 300, h: 190, tk: 1, fill: (x, y) => y >= 0 && y <= x && y <= 5 - x, cv: [{ f: x => x, c: K.b }, { f: x => 5 - x, c: K.o }], pt: [[2.5, 2.5, K.r, '(5/2, 5/2)']] }),
      { c: [['*em x', '∫₀<sup>5/2</sup> x dx + ∫<sub>5/2</sub>⁵ (5 − x) dx', ' = 25/8 + 25/8', ' = «o|25/4»'], ['*em y', 'direita 5 − y · esquerda y', '∫₀<sup>5/2</sup> (5 − 2y) dy', ' = [5y − y²]₀<sup>5/2</sup> = «o|25/4»']] },
      '~ em y foi uma integral só: escolha a variável que não divide a região', '=A = 25/4 u.a.'] };
  q.i23 = { t: 'Volume da esfera de raio r', r: 'Receita: círculo girando no eixo x → fatia = disco de raio y → A(x) = πy² → integre de −r a r',
    b: ['#Fatia | disco de raio y', 'x² + y² = r² → y² = «b|r² − x²»', 'A(x) = π(r² − x²)',
      '#Integrar | de −r a r', 'π[r²x − x³/3]₋ᵣʳ = π[(r³ − r³/3) − (−r³ + r³/3)]', ' = π · «o|(4/3)r³»', '=V = (4/3)πr³'] };
  q.i24 = { t: '√x de 0 a 1 em torno do eixo x', r: 'Receita: encosta no eixo → disco → raio = √x → V = ∫ π raio²',
    b: ['#Raio | distância até o eixo x', 'R = √x → A(x) = π(√x)² = «b|πx»', '#Integrar | 0 a 1', '∫₀¹ πx dx = π · ½ = «o|π/2»', '=V = π/2'] };
  q.i25 = { t: 'y = x³, y = 8, x = 0 em torno do eixo y', r: 'Receita: eixo vertical → fatias em y → x em função de y → disco',
    b: ['#Tudo em y | x = ∛y', 'raio = x = «b|y<sup>1/3</sup>», y de 0 a 8',
      '#Integrar | π ∫ raio² dy', 'π∫₀⁸ y<sup>2/3</sup> dy = π · ⅗ y<sup>5/3</sup> |₀⁸ = π · ⅗ · 32 = «o|96π/5»', '~ 8<sup>5/3</sup> = (∛8)⁵ = 2⁵ = 32', '=V = 96π/5'] };
  q.i26 = { t: 'y = x e y = x² girando em y = 2 e em x = −1', r: 'Receita: raio = DISTÂNCIA até a reta do eixo → R = mais longe, r = mais perto → π(R² − r²)',
    b: ['#(a) eixo y = 2 | fatias em x', { c: [['*R (mais longe)', '2 − x²'], ['*r (mais perto)', '2 − x']] },
      'π∫₀¹ [(2 − x²)² − (2 − x)²] dx = π∫₀¹ (x⁴ − 5x² + 4x) dx = π(⅕ − ⁵⁄₃ + 2) = «o|8π/15»',
      '#(b) eixo x = −1 | fatias em y', { c: [['*R', '√y + 1'], ['*r', 'y + 1']] },
      'π∫₀¹ [(√y + 1)² − (y + 1)²] dy = π∫₀¹ (2√y − y − y²) dy = π(4/3 − ½ − ⅓) = «o|π/2»',
      '=(a) 8π/15 · (b) π/2'] };
  q.i27 = { t: 'Cascas: y = x e y = x² em torno do eixo y', r: 'Receita: faixa vertical (paralela ao eixo) → raio = x · altura = cima − baixo → 2π∫',
    b: [{ c: [['*raio', 'até o eixo y: «b|x»'], ['*altura', '«b|x − x²»']] },
      '#Integrar | 2π ∫ raio · altura', '2π∫₀¹ x(x − x²) dx = 2π∫₀¹ (x² − x³) dx = 2π(⅓ − ¼) = «o|π/6»', '=V = π/6'] };
  q.i28 = { t: 'Cascas: √x de 0 a 1 em torno do eixo x', r: 'Receita: eixo horizontal → faixa horizontal → cascas em y',
    b: ['#Faixa em y | de x = y² até x = 1', { c: [['*raio', 'até o eixo x: «b|y»'], ['*altura', '«b|1 − y²»']] },
      '#Integrar', '2π∫₀¹ y(1 − y²) dy = 2π(½ − ¼) = «o|π/2»', '~ mesmo resultado dos discos «g|✓»', '=V = π/2'] };
  q.i29 = { t: 'y = x − x² em torno da reta x = 2', r: 'Receita: eixo x = 2 → raio = 2 − x · altura = x − x² → 2π∫',
    b: ['#Limites | x − x² = 0', 'x = 0 e x = 1', { c: [['*raio', 'até x = 2: «b|2 − x»'], ['*altura', '«b|x − x²»']] },
      '#Integrar', '2π∫₀¹ (2 − x)(x − x²) dx = 2π∫₀¹ (x³ − 3x² + 2x) dx', ' = 2π(¼ − 1 + 1) = «o|π/2»', '=V = π/2'] };

  /* ================= MÓDULO 3 · Integrais duplas ================= */
  q.i30 = { t: '∬ (x − 3y²) dA nas duas ordens', r: 'Receita: integral de dentro com a outra letra congelada → depois a de fora',
    b: [{ c: [['*dy primeiro (x congelado)', '∫₁² (x − 3y²) dy = [xy − y³]₁²', ' = x − 7', '∫₀² (x − 7) dx = «o|−12»'], ['*dx primeiro (y congelado)', '∫₀² (x − 3y²) dx = [x²/2 − 3y²x]₀²', ' = 2 − 6y²', '∫₁² (2 − 6y²) dy = «o|−12»']] },
      '~ Fubini: num retângulo a ordem não muda o valor', '=−12 nas duas ordens'] };
  q.i31 = { t: 'Volume sob z = 16 − x² − 2y² em [0, 2] × [0, 2]', r: 'Receita: V = ∬ f dA → iterada → de dentro → de fora',
    b: ['#Montar | dy dx', 'V = ∫₀² ∫₀² (16 − x² − 2y²) dy dx',
      '#De dentro | x congelado', '[16y − x²y − ⅔y³]₀² = 32 − 2x² − 16/3 = «b|80/3 − 2x²»',
      '#De fora', '∫₀² (80/3 − 2x²) dx = 160/3 − 16/3 = «o|48»', '=V = 48'] };
  q.i32 = { t: '∬ x²y dA em [0, 3] × [1, 2]', r: 'Receita: f = g(x) · h(y) → separa em duas integrais simples e multiplica',
    b: [{ c: [['*∫₀³ x² dx', ' = 27/3 = «b|9»'], ['*∫₁² y dy', ' = (4 − 1)/2 = «b|3/2»']] }, '9 · 3/2 = «o|27/2»', '=∬ x²y dA = 27/2'] };
  q.i37 = { t: 'Aula 25/11 · Ex. 1a · ∫₀³ ∫₁² x²y dy dx', r: 'Receita: resolva a integral de dentro primeiro (a outra letra é constante) → depois a de fora',
    b: ['f(x, y) = x²y · y: 1 → 2 e x: 0 → 3',
      '#De dentro (dy) | ∫ y dy = y²/2', '∫₁² x²y dy → x² · «b|y²/2» |₁² → x²·2²/2 − x²·1²/2', '→ 2x² − x²/2 → (4x² − x²)/2 = «b|3x²/2»', '~ x fica parado como constante',
      '#De fora (dx) | ∫ x² dx = x³/3', '∫₀³ 3x²/2 dx → 3/2 · x³/3 |₀³', '→ 3/2 · (27/3 − 0) → 3/2 · 9 = «o|27/2»', '=27/2 u.v. = 13,5'] };
  q.i38 = { t: 'Aula 25/11 · Ex. 1b · ∫₁² ∫₀³ x²y dx dy', r: 'Receita: agora dx está dentro → y é a constante → depois a de fora em y',
    b: [{ c: [['*dentro (dx)', '∫₀³ x²y dx', '→ y · x³/3 |₀³', '→ «b|9y»'], ['*fora (dy)', '∫₁² 9y dy', '→ 9 · y²/2 |₁²', '→ 9(2 − 1/2) = «o|27/2»']] },
      '~ mesmo retângulo R, só mudou a ordem → «g|✓ mesmo resultado» (Fubini)', '=a) = b) = 27/2 u.v.'] };
  q.i39 = { t: 'Aula 25/11 · Ex. 2 · volume sob o paraboloide x² + 2y² + z = 16', r: 'Receita: isole z (é o teto) → ache a base R no plano xy → V = ∬ f dA, de dentro para fora',
    b: ['#Teto e base | V = ∬ f(x, y) dA', 'x² + 2y² + z = 16 → «b|z = 16 − x² − 2y²»', 'planos x = 0, y = 0, x = 2, y = 2 → R = [0, 2] × [0, 2]',
      { c: [['*altura nos cantos', 'f(0, 0) = 16 · f(2, 0) = 12', 'f(0, 2) = 8 · f(2, 2) = 4'], ['*conclusão', 'sempre > 0', '→ o teto fica acima de R «g|✓»']] },
      '#De dentro (dx) | y é constante', '∫₀² (16 − x² − 2y²) dx → 16x − «b|x³/3» − 2y²x |₀²', '→ 16·2 − 2³/3 − 2y²·2 − 0 → «b|32 − 8/3 − 4y²»',
      '#De fora (dy) | ∫ y² dy = y³/3', '∫₀² (32 − 8/3 − 4y²) dy → 32y − 8y/3 − 4y³/3 |₀²', '→ 64 − 16/3 − 32/3 → 64 − 48/3 → 64 − 16 = «o|48»', '~ bate com a resposta do slide «g|✓»', '=V = 48 u.v.'] };
  q.i40 = { t: 'Praticando · Ex. 1a · ∫₁⁴ ∫₀² (x + √y) dx dy', r: 'Receita: de dentro (dx, √y é constante) → de fora (dy) → substitui os limites',
    b: ['#Dentro (dx) | √y é constante', 'x²/2 + x√y |₀² → 2²/2 + 2√y → «b|2 + 2y^½»',
      '#Fora (dy) | ∫ y^½ dy = y^{3/2} ÷ 3/2', '2y + 2·y^{3/2}/(3/2) → 2y + (4/3)y^{3/2} |₁⁴', '~ dividir por 3/2 = multiplicar por 2/3',
      '#Limites | 4^{3/2} = √4³ = 8', '2·4 + (4/3)·8 − (2·1 + (4/3)·1)', '→ 8 + 32/3 − 2 − 4/3 → 6 + 28/3 → (18 + 28)/3 = «o|46/3» «g|✓»', '=46/3'] };
  q.i41 = { t: 'Praticando · Ex. 1b · ∫₀¹ ∫₁² x eˣ / y dy dx', r: 'Receita: de dentro (dy, x eˣ é constante) → de fora por partes',
    b: ['#Dentro (dy) | ∫ 1/y dy = ln y', 'x eˣ · ln y |₁² → x eˣ(ln 2 − ln 1) = «b|ln 2 · x eˣ»', '~ ln 1 = 0',
      '#Fora (dx) | partes: u = x, dv = eˣ dx', 'ln 2 · ∫₀¹ x eˣ dx → ln 2 · (x eˣ − eˣ) |₀¹', '→ ln 2 · [(e − e) − (0 − 1)] → ln 2 · 1 = «o|ln 2» «g|✓»', '=ln 2'] };
  q.i42 = { t: 'Praticando · Ex. 1c · ∫₁² ∫₀¹ 1/(x + y)² dx dy', r: 'Receita: de dentro (dx, y é constante) → de fora com ln → propriedades do ln',
    b: ['#Dentro (dx) | ∫ (x+y)⁻² dx = −(x+y)⁻¹', '−1/(x + y) |₀¹ → −1/(1 + y) + 1/y = «b|1/y − 1/(1 + y)»',
      '#Fora (dy) | ∫ 1/y dy = ln y', 'ln y − ln(1 + y) |₁² → (ln 2 − ln 3) − (ln 1 − ln 2)', '→ 2 ln 2 − ln 3 → ln 4 − ln 3 = «o|ln(4/3)» «g|✓»',
      '~ 2 ln 2 = ln 2² · ln a − ln b = ln(a/b)', '=ln(4/3)'] };
  q.i33 = { t: 'Volume sob z = x² + y² sobre a região entre y = 2x e y = x²', r: 'Receita: desenhe → tipo I (y de baixo até y de cima) → de dentro → de fora',
    b: [P2({ x: [-0.5, 2.6], y: [-0.5, 4.6], w: 240, h: 260, tk: 1, fill: (x, y) => x >= 0 && x <= 2 && y >= x * x && y <= 2 * x, cv: [{ f: x => 2 * x, c: K.o, l: [0.75, 3.3, 'y = 2x'] }, { f: x => x * x, c: K.b, l: [1.7, 1.1, 'y = x²'] }] }),
      '#Região | tipo I', '0 ≤ x ≤ 2 · «b|x² ≤ y ≤ 2x»',
      '#De dentro | ∫ (x² + y²) dy', '[x²y + y³/3]<sub>x²</sub><sup>2x</sup> = 14x³/3 − x⁴ − x⁶/3',
      '#De fora | 0 a 2', '56/3 − 32/5 − 128/21 = (1960 − 672 − 640)/105 = «o|216/35»', '=V = 216/35 ≈ 6,17'] };
  q.i34 = { t: '∬ xy dA, região entre y = x − 1 e y² = 2x + 6', r: 'Receita: em x a região quebra → tipo II (x da esquerda até x da direita)',
    b: ['#Região | tipo II', '−2 ≤ y ≤ 4 · «b|y²/2 − 3 ≤ x ≤ y + 1»',
      '#De dentro | y congelado', '∫ xy dx = ' + F('x²', '2') + ' y → ' + F('y', '2') + '[(y + 1)² − (y²/2 − 3)²]', ' = −y⁵/8 + 2y³ + y² − 4y',
      '#De fora | −2 a 4', '[−y⁶/48 + y⁴/2 + y³/3 − 2y²]₋₂⁴ = «o|36»', '=∬ xy dA = 36'] };
  q.i35 = { t: 'Inverter ∫₀² ∫<sub>x²</sub>⁴ f dy dx', r: 'Receita: leia a região → desenhe → releia na horizontal',
    b: [P2({ x: [-0.5, 2.6], y: [-0.5, 4.6], w: 220, h: 250, tk: 1, fill: (x, y) => x >= 0 && x <= 2 && y >= x * x && y <= 4, cv: [{ f: x => x * x, c: K.b, l: [1.4, 1.2, 'y = x²'] }, { f: () => 4, c: K.o }], ar: [[-0.3, 2.2, 1.5, 2.2, K.p]] }),
      '#Ler | vertical', '0 ≤ x ≤ 2 · x² ≤ y ≤ 4',
      '#Reler | horizontal', '0 ≤ y ≤ 4 · «b|0 ≤ x ≤ √y»', '~ na reta horizontal, x sai do eixo e vai até a parábola',
      '=∫₀⁴ ∫₀<sup>√y</sup> f(x, y) dx dy'] };
  q.i36 = { t: '∫₀¹ ∫<sub>√y</sub>¹ e<sup>x³</sup> dx dy', r: 'Receita: ∫ e<sup>x³</sup> dx não sai → inverta a ordem → substituição',
    b: ['#Ler | 0 ≤ y ≤ 1 · √y ≤ x ≤ 1', '~ é a região abaixo de y = x², com 0 ≤ x ≤ 1',
      '#Reler | vertical', '0 ≤ x ≤ 1 · «b|0 ≤ y ≤ x²»', '∫₀¹ ∫₀<sup>x²</sup> e<sup>x³</sup> dy dx',
      '#De dentro | e<sup>x³</sup> é número', 'e<sup>x³</sup> · y |₀<sup>x²</sup> = «b|x² e<sup>x³</sup>»',
      '#De fora | u = x³, du = 3x² dx', '⅓ ∫₀¹ eᵘ du = «o|(e − 1)/3»', '=(e − 1)/3 ≈ 0,573'] };

  Q.calc2 = q;
})();
