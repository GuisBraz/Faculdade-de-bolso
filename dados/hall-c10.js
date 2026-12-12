/* Capítulo 10 · Rotação · enunciados reescritos com todos os dados, resoluções próprias */
(function () {
  const c = window.HALL && HALL.caps.find(x => x.c === 10); if (!c) return;
  c.prazo = '13/12/2026';
  c.itens = {
    'E10.01': {
      titulo: 'Exemplo 10.01 · Velocidade angular a partir da posição angular', fig: 'img:img/h10-e01.svg',
      enun: 'Um disco gira em torno do eixo central, como um carrossel. A posição angular de uma reta de referência marcada nele é\nθ(t) = −1,00 − 0,600t + 0,250t²\ncom t em segundos e θ em radianos (θ positivo = sentido anti-horário).\n(a) Faça o gráfico de θ(t) de t = −3,0 s a t = 5,4 s e desenhe o disco com a reta de referência em t = −2,0 s, 0 s, 4,0 s e nos instantes em que o gráfico corta o eixo t.\n(b) Em que instante t_mín o ângulo θ é mínimo? Qual é esse mínimo?\n(c) Faça o gráfico de ω(t) de t = −3,0 s a t = 6,0 s e indique o sentido de rotação e o sinal de ω em t = −2,0 s, 4,0 s e t_mín.\n(d) Descreva o movimento do disco de t = −3,0 s a t = 6,0 s.',
      g: [['(a) Substituir t em θ(t):', 't = −2,0 s: θ = −1,00 + 1,20 + 1,00 = 1,20 rad (69°, anti-horário)', 't = 0: θ = −1,00 rad (−57°, horário)', 't = 4,0 s: θ = −1,00 − 2,40 + 4,00 = 0,60 rad (34°)'],
        ['Onde o gráfico corta o eixo t (θ = 0):', '0,250t² − 0,600t − 1,00 = 0', 't = (0,600 ± √(0,360 + 1,00)) / 0,500', 't ≈ −1,13 s e t ≈ 3,53 s (a reta está sobre θ = 0)'],
        ['(b) Mínimo: derivada igual a zero:', 'dθ/dt = −0,600 + 0,500t = 0 → t_mín = 1,20 s', 'θ_mín = −1,00 − 0,720 + 0,360 = −1,36 rad (≈ −78°)'],
        ['(c) ω = dθ/dt = −0,600 + 0,500t (reta de inclinação 0,500 rad/s²):', 't = −2,0 s: ω = −1,60 rad/s → negativo, sentido horário', 't = 4,0 s: ω = +1,40 rad/s → positivo, sentido anti-horário', 't = t_mín: ω = 0 → o disco para por um instante'],
        ['(d) Descrição:', 'começa com θ positivo girando no sentido horário, cada vez mais devagar;', 'para em θ = −1,36 rad (t = 1,20 s);', 'depois gira no sentido anti-horário, cada vez mais rápido.']],
      resp: '(b) t_mín = 1,20 s, θ_mín = −1,36 rad · (c) ω(−2) = −1,60 rad/s, ω(4) = 1,40 rad/s, ω(t_mín) = 0'
    },
    'E10.02': {
      titulo: 'Exemplo 10.02 · Velocidade angular a partir da aceleração angular',
      enun: 'Um pião gira com aceleração angular\nα = 5t² − 4t\ncom t em segundos e α em rad/s². Em t = 0 a velocidade angular é 5 rad/s e a reta de referência está em θ = 2 rad.\n(a) Encontre ω(t).\n(b) Encontre θ(t).',
      g: [['(a) Integrar α:', 'ω = ∫(5t² − 4t) dt = (5/3)t³ − 2t² + C', 'em t = 0: 5 = 0 − 0 + C → C = 5 rad/s', 'ω(t) = (5/3)t³ − 2t² + 5'],
        ['(b) Integrar ω:', 'θ = ∫ω dt = (5/12)t⁴ − (2/3)t³ + 5t + C′', 'em t = 0: 2 = C′', 'θ(t) = (5/12)t⁴ − (2/3)t³ + 5t + 2']],
      resp: '(a) ω = (5/3)t³ − 2t² + 5 (rad/s) · (b) θ = (5/12)t⁴ − (2/3)t³ + 5t + 2 (rad)'
    },
    'E10.03': {
      titulo: 'Exemplo 10.03 · Pedra de amolar com α constante',
      enun: 'Uma pedra de amolar gira com aceleração angular constante α = 0,35 rad/s². Em t = 0, ω₀ = −4,6 rad/s e a reta de referência está na horizontal, em θ₀ = 0.\n(a) Em que instante, depois de t = 0, a reta está em θ = 5,0 rev?\n(b) Descreva a rotação entre t = 0 e t = 32 s.\n(c) Em que instante a pedra para momentaneamente?',
      g: [['(a) Equação sem ω (só falta t):', 'θ − θ₀ = ω₀t + ½αt²', '5,0 rev = 10π rad = 31,4 rad', '31,4 = −4,6t + 0,175t²', '0,175t² − 4,6t − 31,4 = 0', 't = (4,6 + √(21,2 + 22,0)) / 0,35 = (4,6 + 6,57)/0,35 ≈ 32 s'],
        ['(b) Descrição:', 'ω₀ < 0 e α > 0 têm sinais opostos:', 'a pedra gira no sentido horário cada vez mais devagar, para,', 'e passa a girar no sentido anti-horário; volta por θ = 0 e completa mais 5 voltas até t = 32 s.'],
        ['(c) Parada: ω = 0', 'ω = ω₀ + αt → 0 = −4,6 + 0,35t', 't = 4,6 / 0,35 ≈ 13 s']],
      resp: '(a) t ≈ 32 s · (c) t ≈ 13 s'
    },
    'E10.06': {
      titulo: 'Exemplo 10.06 · Momento de inércia de duas partículas', fig: 'img:img/h10-e06.svg',
      enun: 'Duas partículas de massa m estão presas às pontas de uma barra de comprimento L e massa desprezível.\n(a) Qual é I_CM em relação a um eixo pelo centro de massa, perpendicular à barra?\n(b) Qual é I em relação a um eixo paralelo ao primeiro, passando pela extremidade esquerda?',
      g: [['(a) Soma de m·r² (as duas a L/2 do eixo):', 'I_CM = m(L/2)² + m(L/2)²', 'I_CM = ½mL²'],
        ['(b) Jeito 1 · direto:', 'a da esquerda está no eixo (r = 0), a da direita a r = L', 'I = m·0² + m·L² = mL²'],
        ['(b) Jeito 2 · eixos paralelos:', 'I = I_CM + M·h², com M = 2m e h = L/2', 'I = ½mL² + 2m(L/2)² = mL²']],
      resp: '(a) I_CM = ½mL² · (b) I = mL²'
    },
    'E10.07': {
      titulo: 'Exemplo 10.07 · Momento de inércia de uma barra por integração', fig: 'img:img/h10-e07.svg',
      enun: 'Uma barra fina e homogênea tem massa M e comprimento L, com um eixo x ao longo dela e a origem no centro.\n(a) Qual é o momento de inércia em relação a um eixo perpendicular pelo centro?\n(b) E em relação a um eixo perpendicular pela extremidade esquerda?',
      g: [['(a) Cada pedacinho dm a uma distância x:', 'barra homogênea: dm = (M/L)·dx', 'I = ∫x² dm = (M/L)·∫ x² dx, de −L/2 a L/2', 'I = (M/L)·[x³/3] = (M/L)·(L³/24 + L³/24)', 'I_CM = ML²/12'],
        ['(b) Eixos paralelos, h = L/2:', 'I = I_CM + Mh² = ML²/12 + ML²/4', 'I = ML²/3']],
      resp: '(a) ML²/12 · (b) ML²/3'
    },
    'E10.08': {
      titulo: 'Exemplo 10.08 · Energia do rotor que explodiu',
      enun: 'Um rotor de aço maciço em forma de disco, de massa M = 272 kg e raio R = 38,0 cm, explodiu num ensaio quando girava a ω = 14.000 rev/min, destruindo a câmara de testes (tijolos de chumbo lançados, tampa de 900 kg arremessada pelo teto).\nQual foi a energia liberada pela explosão?',
      g: [['Ideia:', 'a energia liberada é a energia cinética de rotação do rotor: K = ½Iω²'],
        ['Momento de inércia (disco):', 'I = ½MR² = ½ · 272 · 0,380²', 'I = 19,6 kg·m²'],
        ['ω em rad/s:', 'ω = 14.000 · 2π / 60 = 1,47 × 10³ rad/s'],
        ['Energia:', 'K = ½ · 19,6 · (1,47 × 10³)²', 'K ≈ 2,1 × 10⁷ J']],
      resp: 'K ≈ 2,1 × 10⁷ J (21 MJ)'
    },
    'P3': {
      titulo: 'Problema 3 · Torrada caindo da mesa',
      enun: 'Uma torrada com manteiga cai de uma mesa e gira durante a queda. A mesa tem 76 cm de altura e a torrada não completa uma volta inteira.\nPara que ela caia com a manteiga para baixo, determine (a) a menor e (b) a maior velocidade angular possível.',
      g: [['Tempo de queda (parte do repouso na vertical):', 'h = ½gt² → t = √(2 · 0,76 / 9,8)', 't = 0,394 s'],
        ['Manteiga para baixo, sem completar 1 volta:', 'a torrada precisa girar entre ¼ de volta e ¾ de volta', 'θ entre π/2 rad e 3π/2 rad'],
        ['(a) Menor ω:', 'ω = θ/t = (π/2) / 0,394', 'ω ≈ 4,0 rad/s'],
        ['(b) Maior ω:', 'ω = (3π/2) / 0,394', 'ω ≈ 12 rad/s']],
      resp: '(a) ≈ 4,0 rad/s · (b) ≈ 12 rad/s'
    },
    'P13': {
      titulo: 'Problema 13 · Roda que para em 40 voltas',
      enun: 'Uma roda a 1,5 rad/s desacelera até parar, dando 40 voltas nesse tempo.\n(a) Com aceleração angular constante, quanto tempo leva para parar?\n(b) Qual é a aceleração angular?\n(c) Quanto tempo leva para completar as 20 primeiras voltas?',
      g: [['Dados:', 'ω₀ = 1,5 rad/s · ω = 0 · θ = 40 rev = 80π = 251 rad'],
        ['(a) Equação sem α:', 'θ = ½(ω₀ + ω)·t → t = 2θ / ω₀', 't = 2 · 251 / 1,5 = 335 s'],
        ['(b)', 'α = (ω − ω₀)/t = −1,5 / 335', 'α = −4,5 × 10⁻³ rad/s²'],
        ['(c) 20 voltas = 40π = 125,7 rad:', '125,7 = 1,5t − ½ · 0,00448 · t²', '0,00224t² − 1,5t + 125,7 = 0', 't = (1,5 − √(2,25 − 1,125)) / 0,00448', 't ≈ 98 s (a outra raiz é depois da parada, não vale)']],
      resp: '(a) 335 s · (b) −4,5 × 10⁻³ rad/s² · (c) ≈ 98 s'
    },
    'P37': {
      titulo: 'Problema 37 · Régua girando na marca de 20 cm',
      enun: 'Uma régua de 1 metro e 0,56 kg gira em torno de um eixo perpendicular a ela que passa pela marca de 20 cm. Calcule o momento de inércia (trate a régua como barra fina).',
      g: [['Ideia: eixos paralelos', 'I = I_CM + M·h²'],
        ['Dados:', 'I_CM = ML²/12 = 0,56 · 1² / 12 = 0,0467 kg·m²', 'h = 50 cm − 20 cm = 0,30 m'],
        ['Conta:', 'I = 0,0467 + 0,56 · 0,30²', 'I = 0,0467 + 0,0504 = 0,097 kg·m²']],
      resp: 'I ≈ 9,7 × 10⁻² kg·m²'
    },
    'P39': {
      titulo: 'Problema 39 · Volante de caminhão',
      enun: 'Um volante, cilindro homogêneo de 500 kg e raio 1,0 m, é acelerado por um motor até 200π rad/s.\n(a) Qual é a energia cinética na velocidade máxima?\n(b) Se o caminhão usa em média 8,0 kW, por quantos minutos funciona sem acelerar o volante de novo?',
      g: [['(a) Cilindro maciço:', 'I = ½MR² = ½ · 500 · 1,0² = 250 kg·m²', 'K = ½Iω² = ½ · 250 · (200π)²', 'K = 4,9 × 10⁷ J'],
        ['(b) Potência = energia ÷ tempo:', 't = K/P = 4,93 × 10⁷ / 8,0 × 10³', 't = 6,2 × 10³ s ≈ 103 min']],
      resp: '(a) 4,9 × 10⁷ J · (b) ≈ 1,0 × 10² min'
    },
    'P51': {
      titulo: 'Problema 51 · Dois blocos e uma polia com massa', fig: 'img:img/h10-p51.svg',
      enun: 'Dois blocos pendem de uma corda que passa por uma polia: m₁ = 460 g e m₂ = 500 g. A polia tem raio R = 5,00 cm e gira sem atrito num eixo horizontal. O sistema parte do repouso e o bloco 2 desce 75,0 cm em 5,00 s, sem a corda escorregar.\n(a) Qual é o módulo da aceleração dos blocos?\n(b) Qual é a tração T₂?\n(c) Qual é a tração T₁?\n(d) Qual é o módulo da aceleração angular da polia?\n(e) Qual é o momento de inércia da polia?',
      g: [['(a) MUV a partir do repouso:', 'Δy = ½at² → 0,750 = ½ · a · 5,00²', 'a = 0,0600 m/s²'],
        ['(b) Bloco 2 (desce):', 'm₂g − T₂ = m₂a', 'T₂ = 0,500 · (9,8 − 0,060) = 4,87 N'],
        ['(c) Bloco 1 (sobe):', 'T₁ − m₁g = m₁a', 'T₁ = 0,460 · (9,8 + 0,060) = 4,54 N'],
        ['(d) Corda sem deslizar:', 'α = a/R = 0,0600 / 0,0500 = 1,20 rad/s²'],
        ['(e) 2ª lei para rotação na polia:', '(T₂ − T₁)·R = I·α', 'I = (4,870 − 4,536) · 0,0500 / 1,20', 'I = 1,39 × 10⁻² kg·m²']],
      resp: '(a) 6,00 × 10⁻² m/s² · (b) 4,87 N · (c) 4,54 N · (d) 1,20 rad/s² · (e) 1,39 × 10⁻² kg·m²'
    },
    'P63': {
      titulo: 'Problema 63 · Régua que tomba',
      enun: 'Uma régua de 1 metro, em pé com uma ponta no chão, é solta e tomba sem a ponta de apoio escorregar. Qual é a velocidade da outra ponta logo antes de bater no chão? (Dica: barra fina e conservação da energia.)',
      g: [['Ideia:', 'a energia potencial do CM (que desce L/2) vira energia de rotação em torno da ponta'],
        ['Momento de inércia em torno da ponta:', 'I = ML²/3'],
        ['Conservação:', 'Mg·(L/2) = ½ · (ML²/3) · ω²', 'ω = √(3g/L)'],
        ['Velocidade da ponta (r = L):', 'v = ωL = √(3gL) = √(3 · 9,8 · 1,0)', 'v ≈ 5,4 m/s']],
      resp: 'v ≈ 5,4 m/s'
    }
  };
})();
