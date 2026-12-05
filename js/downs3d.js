/* FACULDADE DE BOLSO · Química · Célula de Downs em 3D (eletrólise ígnea do NaCl)
   three.js r128 carregado sob demanda (mesmo pacote da bateria 3D) */
(function () {
  const root = document.getElementById('dw');
  if (!root) return;
  const $ = id => document.getElementById(id);
  const B = 'https://cdn.jsdelivr.net/npm/three@0.128.0/';
  const F = [['build/three.min.js', 'sha384-CI3ELBVUz9XQO+97x6nwMDPosPR5XvsxW2ua7N1Xeygeh1IxtgqtCkGfQY9WWdHu'],
    ['examples/js/controls/OrbitControls.js', 'sha384-wagZhIFgY4hD+7awjQjR4e2E294y6J2HSnd8eTNc15ZubTeQeVRZwhQJ+W6hnBsf']];
  const um = ([src, sri]) => new Promise((ok, no) => { if (src.includes('three.min') && window.THREE) return ok(); if (src.includes('Orbit') && window.THREE && window.THREE.OrbitControls) return ok(); const s = document.createElement('script'); s.src = B + src; s.integrity = sri; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  let vis = false, started = false;
  new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; if (vis && !started) { started = true; F.reduce((a, f) => a.then(() => um(f)), Promise.resolve()).then(init).catch(er => { console.warn('dw', er); $('dwMsg').textContent = 'Não consegui carregar o motor 3D (sem internet?). Recarregue a página.'; }); } }), { rootMargin: '200px' }).observe(root);

  const STEP = [
    ['① Liga a fonte', 'A fonte de voltagem (mais de 4 V) puxa elétrons do <b>ânodo de carbono</b> (+, no centro) e empurra para o <b>cátodo de ferro</b> (−, o anel em volta). As bolinhas amarelas no fio são os elétrons.'],
    ['② Os íons andam', 'No NaCl <b>fundido</b> os íons estão soltos. Os <b style="color:#3fb37f">Cl⁻</b> (verdes) são atraídos para o centro (ânodo +) e os <b style="color:#9b7cf6">Na⁺</b> (roxos) para o anel de fora (cátodo −). Cargas opostas se atraem.'],
    ['③ No ânodo: cloro', '<b>2 Cl⁻ → Cl₂(g) + 2 e⁻</b> (oxidação). Cada dois Cl⁻ entregam um elétron cada ao carbono e se juntam numa molécula de gás. As bolhas amarelo-esverdeadas sobem pelo <b>funil</b> e saem pelo tubo do meio.'],
    ['④ No cátodo: sódio', '<b>2 Na⁺ + 2 e⁻ → 2 Na(l)</b> (redução). O sódio nasce <b>líquido</b> (gotas prateadas) e, por ser menos denso que o sal fundido, <b>sobe</b> pelo canal de fora e escorre para o reservatório "Na(l)".'],
    ['⑤ O anteparo', 'A <b>tela de ferro</b> entre o ânodo e o cátodo deixa os íons passarem, mas segura as bolhas de Cl₂ e as gotas de Na, cada um do seu lado. Desligue o anteparo para ver por que ele existe.'],
    ['⑥ A reposição', 'O NaCl é consumido, então sal novo entra pela <b>entrada de NaCl</b> na tampa (grãos brancos caindo). A reação global: <b>2 NaCl(l) → 2 Na(l) + Cl₂(g)</b>, E° ≈ −4 V.']
  ];
  let THREE, scene, cam, ren, ctl, speed = 1, run = true, screenOn = true, focus = -1, naLvl = 0, cl2 = 0, nNa = 0, booms = 0;
  const P = [], LBL = [];
  let resFill, screenMesh, eMats = [], flashes = [];

  function lab(t, p, col) { const d = document.createElement('div'); d.className = 'dw-l'; d.textContent = t; if (col) d.style.borderColor = col; $('dwSt').appendChild(d); LBL.push({ d, p }); }
  function init() {
    THREE = window.THREE;
    const cv = $('dwCv');
    ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.setClearColor(0x0e2233);
    scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(42, 1, .1, 100); cam.position.set(7.5, 6.5, 10.5);
    ctl = new THREE.OrbitControls(cam, cv); ctl.target.set(1, 1.6, 0); ctl.enableDamping = true; ctl.minDistance = 5; ctl.maxDistance = 25; ctl.update();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, .95)); const dl = new THREE.DirectionalLight(0xffffff, .7); dl.position.set(5, 9, 6); scene.add(dl);
    const M = (c, o) => new THREE.MeshPhongMaterial(Object.assign({ color: c, shininess: 60 }, o || {}));
    const cyl = (r1, r2, h, mat, y, open) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 48, 1, !!open), mat); m.position.y = y; scene.add(m); return m; };
    /* tanque */
    cyl(3, 3, 4, M(0xb8c4d0, { transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false }), 2, true);
    const ed = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(3, 3, 4, 24)), new THREE.LineBasicMaterial({ color: 0x9fb3c8, transparent: true, opacity: .35 })); ed.position.y = 2; scene.add(ed);
    cyl(3, 3, .08, M(0x7d8b99), 0);
    const lid = new THREE.Mesh(new THREE.RingGeometry(.4, 3.1, 48), M(0x9aa6b2, { side: THREE.DoubleSide, transparent: true, opacity: .55 })); lid.rotation.x = -Math.PI / 2; lid.position.y = 4; scene.add(lid);
    /* sal fundido */
    cyl(2.96, 2.96, 2.6, M(0x5aa9e6, { transparent: true, opacity: .22, depthWrite: false }), 1.33);
    /* ânodo de carbono + haste */
    cyl(.8, .8, 1.5, M(0x3a3f45, { shininess: 10 }), 1.05); cyl(.22, .22, 1.2, M(0x3a3f45), -.25);
    /* cátodo de ferro (anel) */
    cyl(2.2, 2.2, 1.5, M(0x8c96a2, { side: THREE.DoubleSide }), 1.05, true); cyl(2.35, 2.35, 1.5, M(0x8c96a2, { side: THREE.DoubleSide }), 1.05, true);
    [-1, 1].forEach(s => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, 1.6, 12), M(0x8c96a2)); r.rotation.z = Math.PI / 2; r.position.set(s * 3.1, 1.0, 0); scene.add(r); });
    /* anteparo (tela) */
    screenMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 2.0, 40, 8, true), new THREE.MeshBasicMaterial({ color: 0xd1d9e0, wireframe: true, transparent: true, opacity: .55 })); screenMesh.position.y = 1.3; scene.add(screenMesh);
    /* funil + tubo do Cl2 */
    cyl(.35, 1.3, 1.6, M(0xb8c4d0, { transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false }), 2.8, true);
    cyl(.35, .35, 2.4, M(0xb8c4d0, { transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false }), 4.8, true);
    /* coletor do Na e reservatório */
    const tube = (pts, r) => { const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))); scene.add(new THREE.Mesh(new THREE.TubeGeometry(c, 40, r, 10, false), M(0xb8c4d0, { transparent: true, opacity: .38, depthWrite: false }))); return c; };
    const naPath = tube([[1.85, 1.9, 0], [1.85, 3.1, 0], [2.6, 3.4, 0], [4.2, 3.4, 0], [5.0, 3.2, 0]], .16);
    cyl(.75, .75, 2.4, M(0xb8c4d0, { transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false }), 2.2, true).position.x = 5;
    resFill = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 1, 32), M(0xd9dee4, { shininess: 120, emissive: 0x222222 })); resFill.position.set(5, 1.05, 0); resFill.scale.y = .02; scene.add(resFill);
    /* entrada de NaCl */
    const ent = cyl(.3, .3, .4, M(0x9aa6b2), 4.2); ent.position.x = -1.9;
    /* fonte e fios */
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.2, .9, .9), M(0x2453c7)); box.position.set(0, -2.0, 0); scene.add(box);
    const ePts = [[0, -.85, 0], [0, -1.2, 0], [-.6, -1.2, 0], [-.6, -1.55, 0], [.6, -1.55, 0], [.6, -1.2, 0], [4.3, -1.2, 0], [4.3, 1.0, 0], [3.9, 1.0, 0]];
    const wire = new THREE.CatmullRomCurve3(ePts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(wire, 80, .05, 8, false), M(0xe0b040)));
    const w2 = new THREE.CatmullRomCurve3([[-3.9, 1.0, 0], [-4.3, 1.0, 0], [-4.3, -1.2, 0], [-.6, -1.2, 0]].map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(w2, 40, .05, 8, false), M(0xe0b040)));
    /* elétrons */
    const em = new THREE.MeshBasicMaterial({ color: 0xffd23a });
    for (let i = 0; i < 28; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), em); s.userData.u = i / 28; scene.add(s); eMats.push(s); }
    root.wire = wire;
    /* rótulos */
    lab('ânodo de carbono (+) · 2Cl⁻ → Cl₂ + 2e⁻', [0, .3, 0], '#3a3f45'); lab('cátodo de ferro (−) · 2Na⁺ + 2e⁻ → 2Na(l)', [0, .25, 2.4], '#8c96a2');
    lab('anteparo de ferro', [-1.45, 2.4, 0], '#d1d9e0'); lab('Cl₂(g)', [0, 6.1, 0], '#c8e05a'); lab('Na(l)', [5, 3.7, 0], '#d9dee4');
    lab('entrada de NaCl', [-1.9, 4.7, 0], '#fff'); lab('NaCl fundido', [-2.6, 1.1, 1.2], '#5aa9e6'); lab('fonte de voltagem', [0, -2.7, 0], '#2453c7');
    root.naPath = naPath;
    const rs = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    new ResizeObserver(rs).observe(cv); rs();
    bind(); setStep(0); $('dwMsg').textContent = 'Arraste para girar · role ou pince para dar zoom';
    let last = performance.now();
    (function loop(t) { requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000) * speed; last = t; if (!vis) return; if (run) step(dt); ctl.update(); ren.render(scene, cam); labels(); })(last);
  }
  const R = (a, b) => a + Math.random() * (b - a);
  function part(kind) {
    const C = { na: 0x9b7cf6, cl: 0x3fb37f, cl2: 0xc8e05a, nal: 0xe4e8ee, salt: 0xffffff };
    const S = { na: .07, cl: .09, cl2: .11, nal: .1, salt: .07 };
    let m = P.find(p => !p.userData.on && p.userData.k === kind);
    if (!m) { if (P.length > 420) return null; m = new THREE.Mesh(new THREE.SphereGeometry(S[kind], 10, 8), new THREE.MeshPhongMaterial({ color: C[kind], transparent: true, emissive: kind === 'cl2' ? 0x223300 : 0 })); m.userData = { k: kind }; scene.add(m); P.push(m); }
    m.visible = true; m.material.opacity = 1; m.userData.on = true; m.userData.t = 0; return m;
  }
  function spawnIon() {
    const a = R(0, Math.PI * 2), r = R(1.0, 2.1), y = R(.4, 2.2);
    const k = Math.random() < .5 ? 'na' : 'cl', m = part(k); if (!m) return;
    m.position.set(Math.cos(a) * r, y, Math.sin(a) * r); m.userData.a = a;
  }
  let acc = 0, saltAcc = 0, boomAcc = 0;
  function step(dt) {
    eMats.forEach(s => { s.userData.u = (s.userData.u + dt * .12) % 1; s.position.copy(root.wire.getPointAt(s.userData.u)); });
    acc += dt * 26; while (acc > 1) { acc -= 1; spawnIon(); }
    saltAcc += dt * 3; while (saltAcc > 1) { saltAcc -= 1; const s = part('salt'); if (s) { s.position.set(-1.9 + R(-.1, .1), 4.1, R(-.1, .1)); } }
    if (!screenOn) { boomAcc += dt * 1.5; while (boomAcc > 1) { boomAcc -= 1; boom(); } }
    P.forEach(m => {
      const u = m.userData; if (!u.on) return; u.t += dt; const p = m.position;
      if (u.k === 'na' || u.k === 'cl') {
        const r = Math.hypot(p.x, p.z), tgt = u.k === 'cl' ? .85 : 2.15, dir = Math.sign(tgt - r);
        const nr = r + dir * dt * .9; const a = Math.atan2(p.z, p.x); p.x = Math.cos(a) * nr; p.z = Math.sin(a) * nr;
        if ((dir < 0 && nr <= tgt) || (dir > 0 && nr >= tgt)) {
          u.on = false; m.visible = false;
          if (u.k === 'cl' && Math.random() < .5) { const b = part('cl2'); if (b) { b.position.set(Math.cos(a) * .85, p.y, Math.sin(a) * .85); b.userData.a = a; cl2++; } }
          if (u.k === 'na') { const d = part('nal'); if (d) { d.position.set(Math.cos(a) * 2.05, p.y, Math.sin(a) * 2.05); d.userData.a = a; nNa++; } }
        }
      } else if (u.k === 'cl2') {
        if (p.y < 2.1) { p.y += dt * 1.1; const r = Math.hypot(p.x, p.z); const nr = Math.max(.2, r - dt * .15); const a = u.a; p.x = Math.cos(a) * nr; p.z = Math.sin(a) * nr; }
        else { p.y += dt * 1.6; const r = Math.hypot(p.x, p.z), lim = p.y > 3.4 ? .25 : .25 + (3.4 - p.y) * .7; if (r > lim) { p.x *= lim / r; p.z *= lim / r; } }
        if (p.y > 6) { u.on = false; m.visible = false; }
      } else if (u.k === 'nal') {
        if (u.s === undefined) { if (p.y < 1.95) { p.y += dt * .6; const a = Math.atan2(p.z, p.x) + (0 - Math.atan2(p.z, p.x)) * dt * .9; p.x = Math.cos(a) * 1.85; p.z = Math.sin(a) * 1.85; } else u.s = 0; }
        else { u.s += dt * .35; if (u.s >= 1) { u.on = false; m.visible = false; u.s = undefined; naLvl = Math.min(1, naLvl + .004); } else m.position.copy(root.naPath.getPointAt(u.s)); }
      } else if (u.k === 'salt') { p.y -= dt * 1.2; if (p.y < 2.6) { u.on = false; m.visible = false; } }
    });
    resFill.scale.y = .02 + naLvl * 1.7; resFill.position.y = 1.0 + resFill.scale.y / 2;
    if (naLvl >= 1) naLvl = .2;
    flashes = flashes.filter(f => { f.t += dt; f.m.scale.setScalar(1 + f.t * 6); f.m.material.opacity = Math.max(0, 1 - f.t * 2.2); if (f.t > .5) { scene.remove(f.m); return false; } return true; });
    $('dwC').textContent = cl2; $('dwN').textContent = nNa; $('dwB').textContent = booms;
  }
  function boom() {
    const a = R(0, Math.PI * 2), y = R(.6, 2.2), pos = new THREE.Vector3(Math.cos(a) * 1.45, y, Math.sin(a) * 1.45);
    const m = new THREE.Mesh(new THREE.SphereGeometry(.2, 14, 10), new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true })); m.position.copy(pos); scene.add(m); flashes.push({ m, t: 0 }); booms++;
  }
  function labels() {
    const w = $('dwSt').clientWidth, h = $('dwSt').clientHeight;
    LBL.forEach(l => { const v = new THREE.Vector3(...l.p).project(cam); const ok = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05; l.d.style.display = ok ? '' : 'none'; l.d.style.left = ((v.x + 1) / 2 * w) + 'px'; l.d.style.top = ((1 - v.y) / 2 * h) + 'px'; });
  }
  function setStep(i) {
    focus = i; $('dwT').textContent = STEP[i][0]; $('dwH').innerHTML = STEP[i][1];
    root.querySelectorAll('[data-dw]').forEach(b => b.classList.toggle('on', +b.dataset.dw === i));
  }
  function bind() {
    root.querySelectorAll('[data-dw]').forEach(b => b.addEventListener('click', () => setStep(+b.dataset.dw)));
    $('dwP').onclick = () => { run = !run; $('dwP').textContent = run ? '⏸ Pausar' : '▶ Continuar'; };
    $('dwS').oninput = e => { speed = +e.target.value; $('dwSv').textContent = speed.toFixed(1).replace('.', ',') + '×'; };
    $('dwA').onclick = () => { screenOn = !screenOn; screenMesh.visible = screenOn; $('dwA').textContent = screenOn ? 'Tirar o anteparo' : 'Recolocar o anteparo';
      $('dwW').style.display = screenOn ? 'none' : 'block'; };
  }
})();
