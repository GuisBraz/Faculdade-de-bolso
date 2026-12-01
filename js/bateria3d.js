/* FACULDADE DE BOLSO · Química · Bateria de chumbo-ácido em 3D (partida, alternador, faróis, arriada)
   three.js r128 carregado sob demanda (mesmo pacote da Oficina de Usinagem) */
(function () {
  const root = document.getElementById('b3');
  if (!root) return;
  const $ = id => document.getElementById(id);
  const B = 'https://cdn.jsdelivr.net/npm/three@0.128.0/';
  const F = [['build/three.min.js', 'sha384-CI3ELBVUz9XQO+97x6nwMDPosPR5XvsxW2ua7N1Xeygeh1IxtgqtCkGfQY9WWdHu'],
    ['examples/js/controls/OrbitControls.js', 'sha384-wagZhIFgY4hD+7awjQjR4e2E294y6J2HSnd8eTNc15ZubTeQeVRZwhQJ+W6hnBsf']];
  const um = ([src, sri]) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = B + src; s.integrity = sri; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  let started = false;
  const io = new IntersectionObserver(es => { es.forEach(e => { vis = e.isIntersecting; if (vis && !started) { started = true; F.reduce((a, f) => a.then(() => um(f)), Promise.resolve()).then(init).catch(() => { $('b3Msg').textContent = 'Não consegui carregar o motor 3D (sem internet?). Recarregue a página para tentar de novo.'; }); } }); }, { rootMargin: '200px' });
  let vis = false; io.observe(root);

  /* ---------------- textos de cada etapa ---------------- */
  const EQ = s => '<div class="b3-eq">' + s + '</div>';
  const TXT = {
    repouso: { t: '① Carregada, carro desligado', v: () => 11.9 + 0.75 * q, d: 'circuito aberto',
      h: '<p>Cada célula tem uma placa de <b>chumbo esponjoso</b> (Pb, polo <b>−</b>) e uma de <b>dióxido de chumbo</b> (PbO₂, polo <b>+</b>) mergulhadas em <b>ácido sulfúrico</b> (H⁺ e SO₄²⁻ soltos na água). Seis células em série dão os 12 V.</p>' +
        '<p>Com a chave desligada o circuito está <b>aberto</b>: os elétrons não têm caminho para sair, então <b>nenhuma reação anda</b>. A "vontade" de reagir está guardada como diferença de potencial: ~2,1 V por célula, ~12,6 V na bateria cheia.</p>' +
        '<p>Note que a placa negativa não é "carregada de elétrons" guardados numa caixa: a energia está nas <b>substâncias</b> (Pb e PbO₂ de um lado, ácido forte do outro). É energia química.</p>' },
    partida: { t: '② Partida: girando a chave', v: () => 9.8 + 0.8 * q, d: 'motor de arranque',
      h: '<p>Girar a chave <b>fecha o circuito</b> até o motor de arranque, que puxa uma corrente enorme (100 a 300 A). Agora os elétrons têm por onde ir, e a reação espontânea dispara. Repare no <b>sentido</b>: os elétrons saem da placa de <b>Pb (−)</b>, passam pelo motor e entram na placa de <b>PbO₂ (+)</b>.</p>' +
        '<p><b>Ânodo · placa negativa · oxidação</b> (Pb: 0 → +2)</p>' + EQ('Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2 e⁻') +
        '<p><b>Cátodo · placa positiva · redução</b> (Pb: +4 → +2)</p>' + EQ('PbO₂(s) + 4 H⁺(aq) + SO₄²⁻(aq) + 2 e⁻ → PbSO₄(s) + 2 H₂O(l)') +
        '<p><b>Global da descarga</b></p>' + EQ('Pb + PbO₂ + 4 H⁺ + 2 SO₄²⁻ → 2 PbSO₄ + 2 H₂O') +
        '<p>No modelo: as bolinhas <b style="color:#C8A21A">amarelas (SO₄²⁻)</b> vão para as <b>duas</b> placas e viram a camada <b>branca de PbSO₄</b>; as <b style="color:#E0567A">rosa (H⁺)</b> vão para a placa de PbO₂, e de lá saem <b style="color:#4FA3E0">águas (H₂O)</b>. O ácido fica mais fraco (veja a densidade). A tensão cai um pouco durante a partida porque a corrente é muito alta.</p>' },
    alternador: { t: '③ Motor ligado: o alternador recarrega', v: () => 14.4, d: 'alternador',
      h: '<p>Com o motor funcionando, a correia gira o <b>alternador</b>, um gerador que entrega ~<b>14,4 V</b>, mais do que os ~12,6 V da bateria. Por ser "mais forte", ele <b>empurra os elétrons ao contrário</b>: tira elétrons da placa de PbO₂ e enfia na placa de Pb. Não é "outra reação": é <b>a mesma reação andando de trás para frente</b>, à força. Isso é uma <b>eletrólise</b> (reação não espontânea forçada por uma fonte externa).</p>' +
        '<p><b>Placa negativa · redução</b> (Pb: +2 → 0) · nesta etapa ela é o <b>cátodo</b>, mas o sinal continua −</p>' + EQ('PbSO₄(s) + 2 e⁻ → Pb(s) + SO₄²⁻(aq)') +
        '<p><b>Placa positiva · oxidação</b> (Pb: +2 → +4) · nesta etapa ela é o <b>ânodo</b>, mas o sinal continua +</p>' + EQ('PbSO₄(s) + 2 H₂O(l) → PbO₂(s) + 4 H⁺(aq) + SO₄²⁻(aq) + 2 e⁻') +
        '<p><b>Global da carga</b> (a descarga ao contrário)</p>' + EQ('2 PbSO₄ + 2 H₂O → Pb + PbO₂ + 4 H⁺ + 2 SO₄²⁻') +
        '<p>No modelo: a camada branca de PbSO₄ <b>some</b>, o SO₄²⁻ e o H⁺ <b>voltam para a solução</b> e a água é consumida: o ácido volta a ficar forte. Só dá para fazer isso porque o PbSO₄ ficou <b>grudado nas placas</b>. Ao mesmo tempo o alternador alimenta o resto do carro (ignição, rádio, faróis).</p>' },
    farol: { t: '④ Motor desligado, farol esquecido aceso', v: () => 11.7 + 0.8 * q, d: 'faróis',
      h: '<p>Desligou o carro, mas deixou o farol aceso. O alternador parou, então só sobra a <b>descarga</b>: as mesmas reações da partida, só que <b>devagar</b> (uns 10 A em vez de 200 A).</p>' + EQ('Pb + PbO₂ + 4 H⁺ + 2 SO₄²⁻ → 2 PbSO₄ + 2 H₂O') +
        '<p>Aos poucos as <b>duas placas ficam cobertas de PbSO₄</b> e o ácido vira quase só água. Quando as placas ficam praticamente iguais, acaba a diferença de potencial entre elas: não há mais "cachoeira" para os elétrons descerem.</p>' },
    arriada: { t: '⑤ Bateria arriada', v: () => 11.6, d: 'nada acontece',
      h: '<p>Placas cobertas de PbSO₄, ácido fraco, tensão baixa demais: o motor de arranque nem gira. A reação parou por falta de reagente (Pb, PbO₂ e ácido foram gastos).</p>' +
        '<p><b>Como salvar:</b> uma "chupeta" ou um carregador faz o papel do alternador e força a reação de volta (etapa ③). <b>Por que não deixar arriada:</b> com o tempo o PbSO₄ fininho vira cristais grandes e duros que não voltam mais (é a <b>sulfatação</b>): a bateria perde capacidade para sempre.</p>' +
        '<p>Use os botões para recarregar com o alternador ou recomeçar o ciclo.</p>' }
  };

  let THREE, scene, cam, ren, ctl, q = 1, mode = 'repouso', speed = 1, tour = null, tourT = 0;
  const EL = [], ION = [];
  let coat = [], elec, eMat, devs = {}, plates = {};

  function label(text, color, size) {
    const c = document.createElement('canvas'), g = c.getContext('2d'); const fs = 64;
    g.font = '700 ' + fs + 'px Inter, system-ui, sans-serif'; const w = g.measureText(text).width + 40;
    c.width = w; c.height = fs + 30; g.font = '700 ' + fs + 'px Inter, system-ui, sans-serif';
    g.fillStyle = 'rgba(255,255,255,.88)'; const r = 18; g.beginPath(); g.moveTo(r, 0); g.arcTo(w, 0, w, c.height, r); g.arcTo(w, c.height, 0, c.height, r); g.arcTo(0, c.height, 0, 0, r); g.arcTo(0, 0, w, 0, r); g.fill();
    g.fillStyle = color; g.textBaseline = 'middle'; g.fillText(text, 20, c.height / 2 + 2);
    const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearFilter;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
    const k = size || .5; s.scale.set(k * w / c.height, k, 1); s.renderOrder = 10; return s;
  }

  /* caminho dos elétrons no sentido da descarga: dentro da placa de Pb → terminal − → aparelho → terminal + → dentro da placa de PbO₂ */
  const PATH = [[1.2, -1.2], [1.2, 2.4], [1.2, 3.9], [0.75, 3.9], [-0.75, 3.9], [-1.2, 3.9], [-1.2, 2.4], [-1.2, -1.2]];
  let SEG = [], LEN = 0;
  function pathPt(u) { let d = ((u % 1) + 1) % 1 * LEN; for (const s of SEG) { if (d <= s.l) { const k = d / s.l; return [s.a[0] + (s.b[0] - s.a[0]) * k, s.a[1] + (s.b[1] - s.a[1]) * k]; } d -= s.l; } return PATH[PATH.length - 1]; }

  function init() {
    THREE = window.THREE;
    for (let i = 0; i < PATH.length - 1; i++) { const a = PATH[i], b = PATH[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); SEG.push({ a, b, l }); LEN += l; }
    const cv = $('b3Cv');
    ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    scene = new THREE.Scene();
    cam = new THREE.PerspectiveCamera(40, 1, .1, 100); cam.position.set(4.5, 3.2, 9.5);
    ctl = new THREE.OrbitControls(cam, cv); ctl.target.set(0, 1.1, 0); ctl.enableDamping = true; ctl.minDistance = 5; ctl.maxDistance = 18; ctl.update();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, .9));
    const dl = new THREE.DirectionalLight(0xffffff, .7); dl.position.set(4, 8, 6); scene.add(dl);

    /* caixa da célula */
    const box = new THREE.Mesh(new THREE.BoxGeometry(6, 4.2, 3), new THREE.MeshPhongMaterial({ color: 0xdfe6ef, transparent: true, opacity: .12, depthWrite: false }));
    box.position.y = .1; scene.add(box);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: 0x14254a, transparent: true, opacity: .5 })); edges.position.copy(box.position); scene.add(edges);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(6.1, .22, 3.1), new THREE.MeshPhongMaterial({ color: 0x2b3340, transparent: true, opacity: .55 })); lid.position.y = 2.3; scene.add(lid);
    /* eletrólito */
    elec = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.2, 2.8), eMat = new THREE.MeshPhongMaterial({ color: 0x3f8fd8, transparent: true, opacity: .28, depthWrite: false }));
    elec.position.y = -.4; scene.add(elec);
    /* placas */
    const mk = (x, col) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.28, 3.4, 2.4), new THREE.MeshPhongMaterial({ color: col, shininess: 20 })); m.position.set(x, -.3, 0); scene.add(m); return m; };
    plates.pos = mk(-1.2, 0x6b3f22); plates.neg = mk(1.2, 0x8c949e);
    /* camada de PbSO₄ (as duas faces de cada placa) */
    [-1.2, 1.2].forEach(x => [-1, 1].forEach(sd => { const c = new THREE.Mesh(new THREE.BoxGeometry(.03, 3.4, 2.4), new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); c.position.set(x + sd * .16, -.3, 0); scene.add(c); coat.push(c); }));
    /* terminais e fios */
    [-1.2, 1.2].forEach((x, i) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .5, 24), new THREE.MeshPhongMaterial({ color: i ? 0x555b66 : 0xb7302a })); t.position.set(x, 2.6, 0); scene.add(t); });
    const wire = new THREE.Line(new THREE.BufferGeometry().setFromPoints(PATH.slice(1, -1).map(p => new THREE.Vector3(p[0], p[1], 0))), new THREE.LineBasicMaterial({ color: 0x14254a }));
    scene.add(wire);
    /* aparelhos no circuito */
    const dev = (txt, col) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, .75, .75), new THREE.MeshPhongMaterial({ color: col })); g.add(b); const l = label(txt, '#14254A', .42); l.position.set(0, .75, 0); g.add(l); g.position.set(0, 3.9, 0); g.visible = false; scene.add(g); return g; };
    devs.partida = dev('motor de arranque', 0x9aa3af); devs.alternador = dev('alternador (14,4 V)', 0x2453c7); devs.farol = dev('faróis', 0xf2c94c);
    devs.chave = dev('chave desligada', 0xdfe6ef); devs.arriada = devs.chave;
    /* rótulos */
    const L = (t, c, x, y, z, s) => { const l = label(t, c, s); l.position.set(x, y, z); scene.add(l); return l; };
    L('PbO₂ · polo +', '#B7302A', -2.1, 3.0, 0, .38); L('Pb · polo −', '#14254A', 2.1, 3.0, 0, .38);
    L('H₂SO₄(aq)', '#2453C7', 0, -2.25, 1.6, .34);
    /* elétrons */
    const eg = new THREE.SphereGeometry(.075, 12, 10), em = new THREE.MeshBasicMaterial({ color: 0xffd23a });
    for (let i = 0; i < 46; i++) { const m = new THREE.Mesh(eg, em); m.userData.u = i / 46; m.userData.z = (Math.random() - .5) * .14; scene.add(m); EL.push(m); }
    /* íons */
    const ig = { so4: [new THREE.SphereGeometry(.11, 12, 10), 0xe8c21a], h: [new THREE.SphereGeometry(.06, 10, 8), 0xe0567a], w: [new THREE.SphereGeometry(.085, 10, 8), 0x4fa3e0] };
    for (let i = 0; i < 160; i++) { const m = new THREE.Mesh(ig.so4[0], new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); m.visible = false; m.userData = { on: false }; scene.add(m); ION.push(m); }
    ION.ig = ig;

    const rs = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    new ResizeObserver(rs).observe(cv); rs();
    bind(); setMode('repouso'); $('b3Msg').textContent = 'Arraste para girar · role ou pince para dar zoom';
    let last = performance.now();
    (function loop(now) { requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; if (!vis) return; step(dt * speed); ctl.update(); ren.render(scene, cam); })(last);
  }

  const R = (a, b) => a + Math.random() * (b - a);
  function spawn(kind, from, to, life) {
    const m = ION.find(x => !x.userData.on); if (!m) return;
    const [geo, col] = ION.ig[kind]; m.geometry = geo; m.material.color.setHex(col); m.material.opacity = 1;
    m.position.set(from[0], from[1], from[2]); m.visible = true; m.userData = { on: true, from, to, t: 0, life: life || 1.4 };
  }
  const solP = () => [R(-2.6, 2.6), R(-1.8, .9), R(-1.1, 1.1)];
  const face = (x) => [x + (Math.random() < .5 ? -.2 : .2), R(-1.8, 1.2), R(-1, 1)];
  const toward = (p, x) => [x + (p[0] < x ? -.18 : .18), p[1], p[2]];

  let acc = 0;
  function step(dt) {
    const flow = mode === 'partida' ? 1 : mode === 'farol' ? .35 : mode === 'alternador' ? -.8 : 0;
    /* carga da bateria */
    if (mode === 'partida') q = Math.max(.08, q - dt * .045);
    if (mode === 'farol') { q = Math.max(.04, q - dt * .05); if (q <= .045) { setMode('arriada'); } }
    if (mode === 'alternador') q = Math.min(1, q + dt * .06);
    /* elétrons */
    EL.forEach(m => { m.userData.u += dt * flow * .18; const p = pathPt(m.userData.u); m.position.set(p[0], p[1], m.userData.z); m.visible = flow !== 0 || mode === 'repouso'; m.material.opacity = 1; });
    /* íons: taxa proporcional à corrente */
    acc += dt * Math.abs(flow) * 22;
    while (acc > 1) {
      acc -= 1;
      if (flow > 0) { /* descarga */
        const s = solP(); spawn('so4', s, toward(s, Math.random() < .5 ? -1.2 : 1.2));
        const h = solP(); spawn('h', h, toward(h, -1.2));
        if (Math.random() < .5) { const f = face(-1.2); spawn('w', f, [f[0] + (f[0] < -1.2 ? -1 : 1) * R(.5, 1.3), f[1] + R(-.3, .3), f[2]], 1.8); }
      } else if (flow < 0) { /* carga */
        const xs = Math.random() < .5 ? -1.2 : 1.2, f = face(xs); spawn('so4', f, [f[0] + (f[0] < xs ? -1 : 1) * R(.6, 1.3), f[1], f[2]]);
        const f2 = face(-1.2); spawn('h', f2, [f2[0] + (f2[0] < -1.2 ? -1 : 1) * R(.6, 1.3), f2[1], f2[2]]);
        if (Math.random() < .5) { const s = solP(); spawn('w', s, toward(s, -1.2)); }
      }
    }
    ION.forEach(m => { const u = m.userData; if (!u.on) return; u.t += dt / u.life; const k = Math.min(1, u.t), e = k * k * (3 - 2 * k);
      m.position.set(u.from[0] + (u.to[0] - u.from[0]) * e, u.from[1] + (u.to[1] - u.from[1]) * e, u.from[2] + (u.to[2] - u.from[2]) * e);
      m.material.opacity = k > .8 ? (1 - k) * 5 : Math.min(1, k * 6);
      if (k >= 1) { u.on = false; m.visible = false; } });
    /* PbSO₄ nas placas e força do ácido */
    coat.forEach(c => c.material.opacity = (1 - q) * .92);
    eMat.color.setRGB(.25 + .55 * (1 - q), .56 + .3 * (1 - q), .85 + .1 * (1 - q)); eMat.opacity = .14 + .16 * q;
    const pulse = flow ? .25 + .15 * Math.sin(performance.now() / 160) : 0;
    plates.neg.material.emissive.setRGB(flow > 0 ? pulse * .6 : 0, flow > 0 ? pulse * .3 : flow < 0 ? pulse * .3 : 0, flow < 0 ? pulse * .7 : 0);
    plates.pos.material.emissive.setRGB(flow < 0 ? pulse * .6 : 0, flow < 0 ? pulse * .3 : flow > 0 ? pulse * .3 : 0, flow > 0 ? pulse * .7 : 0);
    /* painel */
    const T = TXT[mode];
    $('b3Q').style.width = (q * 100).toFixed(0) + '%'; $('b3Qv').textContent = (q * 100).toFixed(0) + ' %';
    $('b3V').textContent = T.v().toFixed(1).replace('.', ',') + ' V';
    $('b3D').textContent = (1.10 + .18 * q).toFixed(3).replace('.', ',') + ' g/mL';
    if (tour) tick(dt);
  }

  const ORDER = [['repouso', 4], ['partida', 6], ['alternador', 9], ['repouso', 3], ['farol', 999]];
  function tick(dt) { tourT += dt; const [, dur] = ORDER[tour.i]; if (tourT > dur && mode !== 'arriada') { tour.i++; tourT = 0; if (tour.i >= ORDER.length) { tour = null; return; } setMode(ORDER[tour.i][0], true); } if (mode === 'arriada') tour = null; }

  function setMode(m, fromTour) {
    if (!fromTour) tour = null;
    if (m === 'partida' && q < .2) m = 'arriada';
    mode = m; const T = TXT[m];
    Object.keys(devs).forEach(k => devs[k].visible = false);
    (devs[m] || devs.chave).visible = true;
    $('b3T').textContent = T.t; $('b3H').innerHTML = T.h; $('b3Dv').textContent = T.d;
    $('b3Dir').innerHTML = m === 'partida' || m === 'farol' ? 'e⁻: placa de <b>Pb (−)</b> → ' + T.d + ' → placa de <b>PbO₂ (+)</b>' : m === 'alternador' ? 'e⁻ empurrados ao contrário: <b>PbO₂ (+)</b> → alternador → <b>Pb (−)</b>' : 'sem corrente: os elétrons ficam parados';
    root.querySelectorAll('[data-b3]').forEach(b => b.classList.toggle('on', b.dataset.b3 === m || (tour && b.dataset.b3 === 'tour')));
  }
  function bind() {
    root.querySelectorAll('[data-b3]').forEach(b => b.addEventListener('click', () => {
      const m = b.dataset.b3;
      if (m === 'tour') { q = 1; tour = { i: 0 }; tourT = 0; setMode('repouso', true); root.querySelector('[data-b3="tour"]').classList.add('on'); return; }
      if (m === 'reset') { q = 1; setMode('repouso'); return; }
      setMode(m);
    }));
    $('b3S').addEventListener('input', e => { speed = +e.target.value; $('b3Sv').textContent = speed.toFixed(1).replace('.', ',') + '×'; });
    $('b3Cam').addEventListener('click', () => { cam.position.set(5, 3.4, 11); ctl.target.set(0, 1, 0); });
  }
})();
