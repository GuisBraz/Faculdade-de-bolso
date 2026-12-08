/* FACULDADE DE BOLSO · Física I · índice de atividades (cartões) e página inteiriça de cada capítulo */
(function () {
  const H = window.HALL; if (!H) return;
  const $ = s => document.querySelector(s);
  const esc = s => String(s);
  const pageKind = document.body.dataset.page;
  const prazoDate = s => { if (!s) return new Date(0); const [d, m, y] = s.split('/').map(Number); return new Date(y, m - 1, d, 23, 59); };
  const keysOf = c => [...c.ex.map(e => 'E' + e), ...c.pr.map(p => 'P' + p)];
  let LBL = 'Problema', LBC = 'P';
  const nome = k => k[0] === 'E' ? 'Exemplo ' + k.slice(1) : LBL + ' ' + k.slice(1);
  const MAT = H.mat || 'Física I';

  /* linha "Rótulo: resto" → rótulo em azul; "(nota)" → cinza */
  function linha(l) {
    l = esc(l).trim().replace(/(\S)\u20D7/g, '<span class="vt">$1</span>'); if (!l) return '';
    if (/^\([a-zà-ú][^()]{10,}\)\.?$/i.test(l)) return '<div class="ln nt">' + l + '</div>';
    if (/:$/.test(l) && l.length < 80) return '<div class="ln"><span class="lb">' + l + '</span></div>';
    const m = l.match(/^([^=:→]{2,42}):\s*(.*)$/);
    if (m && !/^\s*$/.test(m[1]) && !/[0-9]\s*$/.test(m[1])) return '<div class="ln"><span class="lb">' + m[1] + ':</span>' + (m[2] ? ' ' + m[2] : '') + '</div>';
    return '<div class="ln">' + l + '</div>';
  }
  /* passos antigos (uma frase longa por passo) → grupos no padrão do Word */
  function grupos(it) {
    if (it.g) return it.g;
    return (it.s || []).map(st => {
      const out = [];
      st.split(/(?<=[.)])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ(|])/).forEach(fr => {
        const m = fr.match(/^([^=:→]{2,42}):\s*(.+)$/);
        if (m && /;/.test(m[2])) { out.push(m[1] + ':'); m[2].split(/;\s*/).forEach((p, i, a) => out.push(p + (i < a.length - 1 ? ';' : ''))); }
        else if (m && !/[0-9]\s*$/.test(m[1])) { out.push(m[1] + ':'); out.push(m[2]); }
        else {
          const pm = fr.match(/^(.*?)\s*(\([a-zà-ú][^()]{12,}\)\.?)$/i);
          if (pm && pm[1]) { out.push(pm[1]); out.push(pm[2]); } else out.push(fr);
        }
      });
      return out;
    });
  }
  function atividade(k, it, tag) {
    const en = (it.enun || '').replace(/(\S)\u20D7/g, '<span class="vt">$1</span>').split('\n').map(x => '<span class="it">' + x + '</span>').join('');
    return '<section class="qp-at" id="' + k + '"><div class="ti">' + (it.titulo || nome(k)) + '</div>' + (tag ? '<div class="tg">' + tag + '</div>' : '') +
      '<div class="en">' + en + '</div>' + [].concat(it.fig || []).map(f => f.startsWith('img:') ? '<img src="' + f.slice(4) + '" alt="figura da questão" style="max-width:100%;border-radius:10px;border:1.5px solid #C9D6EA;background:#fff">' : '<div class="qp-fig" data-fig="' + f + '"></div>').join('') + '<div class="rs">Resposta:</div>' +
      grupos(it).map(g => '<div class="gp">' + g.map(linha).join('') + '</div>').join('') +
      '<div class="fin">' + it.resp + '</div></section>';
  }

  if (pageKind === 'hub') {
    const hoje = new Date();
    const prox = H.caps.filter(c => c.prazo && prazoDate(c.prazo) >= hoje).sort((a, b) => prazoDate(a.prazo) - prazoDate(b.prazo))[0];
    const card = c => {
      const ks = keysOf(c), feitos = ks.filter(k => c.itens[k]).length, venc = prazoDate(c.prazo) < hoje;
      const lis = c.desc || ((c.ex.length ? 'Exemplos: ' + c.ex.join(', ') + '<br>' : 'Exemplos resolvidos do capítulo<br>') + 'Problemas: ' + c.pr.join(', '));
      return '<a class="qp-card' + (prox === c ? ' soon' : '') + '" href="capitulo.html?c=' + c.c + '"><span class="cn">' + (c.eye || 'Capítulo ' + c.c) + (prox === c ? ' · próximo prazo' : '') + '</span>' +
        '<span class="ct">' + c.t + '</span><span class="cl">' + lis + '</span>' +
        '<span class="bar"><i style="width:' + (feitos / ks.length * 100) + '%"></i></span>' +
        '<span class="cf"><span>' + feitos + ' de ' + ks.length + ' resolvidos</span>' + (c.prazo ? '<span class="pill ' + (venc ? 'g' : 'w') + '">prazo ' + c.prazo + '</span>' : (feitos === ks.length ? '<span class="pill ok">completa</span>' : '')) + '</span></a>';
    };
    $('#cards').innerHTML = H.caps.map(card).join('') + (!H.treino ? '' :
      '<a class="qp-card tr" href="capitulo.html?c=treino"><span class="cn">Extra</span><span class="ct">Treino no estilo da prova</span><span class="cl">Problemas com números próprios, no formato dos exemplos dos capítulos 5 a 9.</span><span class="cf"><span>' + H.treino.length + ' problemas</span><span class="pill ok">resolvidos</span></span></a>');
    return;
  }

  /* página do capítulo */
  const c = new URLSearchParams(location.search).get('c');
  if (c === 'treino') {
    document.title = 'Treino no estilo da prova · Física I';
    $('#tt').textContent = 'Treino no estilo da prova';
    $('#eye').textContent = 'Extra · problemas próprios';
    $('#h1').textContent = 'Treino no estilo da prova';
    $('#lede').textContent = 'Problemas com números próprios, no formato dos exemplos do livro. Tente primeiro no caderno, depois confira a resolução.';
    $('#idx').innerHTML = H.treino.map(t => '<a class="ok" href="#' + t.k + '">P' + t.n + '</a>').join('');
    $('#leg').textContent = '';
    $('#lista').innerHTML = H.treino.map(t => atividade(t.k, t, 'revise: ' + t.tag)).join('');
    return;
  }
  const cap = H.caps.find(x => String(x.c) === c) || H.caps[0];
  if (cap.lbl) { LBL = cap.lbl; LBC = cap.lbc !== undefined ? cap.lbc : cap.lbl + ' '; }
  const titCap = cap.eye ? cap.t : 'Capítulo ' + cap.c + ' · ' + cap.t;
  document.title = titCap + ' · ' + MAT;
  $('#tt').textContent = titCap;
  $('#eye').textContent = cap.eye ? cap.eye + (cap.prazo ? ' · prazo ' + cap.prazo : '') : 'Halliday 10ª ed. · capítulo ' + cap.c + ' · prazo ' + cap.prazo;
  $('#h1').textContent = cap.t;
  $('#lede').innerHTML = cap.lede || ((cap.ex.length ? 'Exemplos ' + cap.ex.join(', ') + ' e problemas ' : 'Problemas ') + cap.pr.join(', ') + ', resolvidos um abaixo do outro.');
  if (cap.aviso) $('#lede').insertAdjacentHTML('afterend', '<div class="qp-aviso">' + cap.aviso + '</div>');
  const ks = keysOf(cap), ok = ks.filter(k => cap.itens[k]), falta = ks.filter(k => !cap.itens[k]);
  $('#idx').innerHTML = ks.map(k => cap.itens[k] ? '<a class="ok" href="#' + k + '">' + (k[0] === 'E' ? 'Ex ' : LBC) + k.slice(1) + '</a>' : '<span title="aguardando o enunciado">' + (k[0] === 'E' ? 'Ex ' : LBC) + k.slice(1) + '</span>').join('');
  $('#leg').textContent = ok.length + ' de ' + ks.length + ' resolvidos' + (falta.length ? ' · os tracejados aguardam a foto do enunciado' : '');
  $('#lista').innerHTML = ok.map(k => atividade(k, cap.itens[k], '')).join('') +
    (falta.length ? '<div class="qp-pend"><b>Ainda sem resolução:</b> ' + falta.map(nome).join(', ') + '.<br>Mande a foto do enunciado no chat que eu resolvo e coloco aqui.</div>' : '');
  window.FIG_MOUNT && FIG_MOUNT();
  if (location.hash) setTimeout(() => { const el = document.getElementById(location.hash.slice(1)); el && el.scrollIntoView(); }, 50);
})();
