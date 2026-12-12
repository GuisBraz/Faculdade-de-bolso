/* Capítulo 11 · Rolamento, torque e momento angular · enunciados reescritos com todos os dados, resoluções próprias */
(function () {
  const c = window.HALL && HALL.caps.find(x => x.c === 11); if (!c) return;
  c.itens = {
    'P1': {
      titulo: 'Problema 1 · Velocidades num pneu que rola',
      enun: 'Um carro anda a 80,0 km/h numa estrada plana, no sentido +x. Os pneus têm 66 cm de diâmetro.\nPara uma passageira dentro do carro, em vetores unitários, dê a velocidade (a) no centro, (b) no topo e (c) na base do pneu, e o módulo da aceleração (d) no centro, (e) no topo e (f) na base.\nPara uma pessoa parada no acostamento, dê a velocidade (g) no centro, (h) no topo e (i) na base, e o módulo da aceleração (j) no centro, (k) no topo e (l) na base.',
      g: [['Dados:', 'v_CM = 80,0 km/h = 22,2 m/s · R = 0,33 m'],
        ['Para a passageira, o pneu só gira (rotação pura):', '(a) centro: 0', '(b) topo: +22,2 î m/s', '(c) base: −22,2 î m/s'],
        ['Acelerações (só centrípeta, v constante):', '(d) centro: 0', '(e) e (f): v²/R = 22,2² / 0,33 = 1,5 × 10³ m/s²'],
        ['Para quem está parado, soma-se v_CM a tudo (rolamento):', '(g) centro: 22,2 î m/s', '(h) topo: 2·v_CM = 44,4 î m/s', '(i) base: 0 (o ponto de contato fica parado)'],
        ['As acelerações não mudam (o carro tem velocidade constante):', '(j) 0 · (k) 1,5 × 10³ m/s² · (l) 1,5 × 10³ m/s²']],
      resp: '(a) 0 · (b) 22,2 î m/s · (c) −22,2 î m/s · (d) 0 · (e) 1,5 × 10³ m/s² · (f) 1,5 × 10³ m/s² · (g) 22,2 î m/s · (h) 44,4 î m/s · (i) 0 · (j) 0 · (k) 1,5 × 10³ m/s² · (l) 1,5 × 10³ m/s²'
    },
    'P7': {
      titulo: 'Problema 7 · Cilindro rolando do telhado', fig: 'img:img/h11-p07.svg',
      enun: 'Um cilindro maciço de raio 10 cm e massa 12 kg parte do repouso e rola sem deslizar por L = 6,0 m num telhado inclinado de θ = 30°.\n(a) Qual é a velocidade angular do cilindro ao sair do telhado?\n(b) A borda do telhado está a H = 5,0 m do chão. A que distância horizontal da borda ele bate no chão?',
      g: [['Altura descida no telhado:', 'h = L·sen 30° = 6,0 · 0,5 = 3,0 m'],
        ['Energia com rolamento (cilindro: I = ½MR², ω = v/R):', 'Mgh = ½Mv² + ½(½MR²)(v/R)² = ¾Mv²', 'v = √(4gh/3) = √(4 · 9,8 · 3,0 / 3) = 6,26 m/s'],
        ['(a)', 'ω = v/R = 6,26 / 0,10 = 63 rad/s'],
        ['(b) Lançamento oblíquo para baixo, a 30° da horizontal:', 'vx = 6,26 · cos 30° = 5,42 m/s', 'vy = 6,26 · sen 30° = 3,13 m/s (para baixo)'],
        ['Tempo de queda de 5,0 m:', '5,0 = 3,13t + 4,9t²', 't = (−3,13 + √(9,80 + 98)) / 9,8 = 0,740 s'],
        ['Distância:', 'x = vx·t = 5,42 · 0,740 ≈ 4,0 m']],
      resp: '(a) ≈ 63 rad/s · (b) ≈ 4,0 m'
    },
    'P9': {
      titulo: 'Problema 9 · Bola que sai da pista', fig: 'img:img/h11-p09.svg',
      enun: 'Uma bola maciça parte do repouso a H = 6,0 m de altura e rola suavemente pela pista até sair do trecho horizontal final, a h = 2,0 m do chão.\nA que distância horizontal do ponto A (no chão, logo abaixo da saída) a bola atinge o chão?',
      g: [['Energia com rolamento (esfera: I = (2/5)MR²):', 'Mg(H − h) = ½Mv² + ½(2/5)MR²(v/R)² = (7/10)Mv²', 'v = √(10g(H − h)/7) = √(10 · 9,8 · 4,0 / 7)', 'v = 7,48 m/s (horizontal, ao sair)'],
        ['Queda de h = 2,0 m (vy inicial = 0):', 't = √(2h/g) = √(4,0 / 9,8) = 0,639 s'],
        ['Distância:', 'x = v·t = 7,48 · 0,639 ≈ 4,8 m']],
      resp: 'x ≈ 4,8 m'
    },
    'P11': {
      titulo: 'Problema 11 · Roda puxada pelo centro', fig: 'img:img/h11-p11.svg',
      enun: 'Uma força horizontal constante de 10 N é aplicada no centro de uma roda de massa 10 kg e raio 0,30 m. A roda rola suavemente e o centro de massa acelera a 0,60 m/s².\n(a) Em vetores unitários, qual é a força de atrito sobre a roda?\n(b) Qual é o momento de inércia da roda em relação ao eixo pelo centro de massa?',
      g: [['(a) 2ª lei de Newton (translação):', 'F + f = m·a', '10 + f = 10 · 0,60 = 6,0', 'f = −4,0 N → o atrito aponta para trás'],
        ['(b) Torque do atrito em torno do CM (F passa pelo centro: torque zero):', '|f|·R = I·α, com α = a/R', 'I = |f|·R² / a = 4,0 · 0,30² / 0,60', 'I = 0,60 kg·m²']],
      resp: '(a) f = (−4,0 N) î · (b) I = 0,60 kg·m²'
    },
    'P19': {
      titulo: 'Problema 19 · Torque sobre uma pulga',
      enun: 'Uma pulga está em (0; −4,0 m; 5,0 m) e sofre as forças F₁ = (3,0 N) k̂ e F₂ = (−2,0 N) ĵ.\nEm vetores unitários, qual é o torque resultante sobre ela em relação à origem?',
      g: [['Ideia:', 'τ = r × F_res, com F_res = F₁ + F₂ = (0; −2,0; 3,0) N', 'r = (0; −4,0; 5,0) m'],
        ['Produto vetorial (i j k / 0 −4 5 / 0 −2 3):', 'î: (−4)(3) − (5)(−2) = −12 + 10 = −2', 'ĵ: −[(0)(3) − (5)(0)] = 0', 'k̂: (0)(−2) − (−4)(0) = 0'],
        ['Resultado:', 'τ = (−2,0 N·m) î']],
      resp: 'τ = (−2,0 N·m) î'
    },
    'P31': {
      titulo: 'Problema 31 · Bola lançada para cima e o ponto P', fig: 'img:img/h11-p31.svg',
      enun: 'Uma bola de 0,400 kg é lançada verticalmente para cima a 40,0 m/s. O ponto P fica no chão, a 2,00 m na horizontal do ponto de lançamento.\nDetermine o momento angular da bola em relação a P (a) na altura máxima e (b) na metade do caminho de volta ao chão.\nDetermine o torque da gravidade sobre a bola em relação a P (c) na altura máxima e (d) na metade do caminho de volta.',
      g: [['Ideia:', 'ℓ = m·v·d e τ = F·d, com d = 2,00 m (distância perpendicular de P à linha vertical da bola)'],
        ['(a) Altura máxima:', 'v = 0 → ℓ = 0'],
        ['(b) Velocidade na metade da volta:', 'H = v₀²/(2g) = 1600/19,6 = 81,6 m; metade = 40,8 m de queda', 'v = √(2 · 9,8 · 40,8) = 28,3 m/s (para baixo)', 'ℓ = 0,400 · 28,3 · 2,00 = 22,6 kg·m²/s'],
        ['(c) e (d) O peso não depende da posição:', 'τ = m·g·d = 0,400 · 9,8 · 2,00 = 7,84 N·m (o mesmo nos dois casos)'],
        ['Orientação (P à esquerda da bola, z para fora do papel):', 'ℓ e τ apontam no sentido −k̂ (para dentro do papel)']],
      resp: '(a) 0 · (b) 22,6 kg·m²/s · (c) 7,84 N·m · (d) 7,84 N·m'
    },
    'P43': {
      titulo: 'Problema 43 · Patinadoras com a vara', fig: 'img:img/h11-p43.svg',
      enun: 'Duas patinadoras de 50 kg deslizam a 1,4 m/s em sentidos opostos, em trajetórias paralelas separadas por 3,0 m. Uma segura a ponta de uma vara de massa desprezível e a outra agarra a outra ponta; as duas passam a girar em círculo em torno do centro da vara (sem atrito com o gelo).\n(a) Qual é o raio do círculo?\n(b) Qual é a velocidade angular?\n(c) Qual é a energia cinética do sistema?\nElas puxam a vara até ficarem a 1,0 m uma da outra.\n(d) Qual é a nova velocidade angular?\n(e) Qual é a nova energia cinética?\n(f) De onde vem a energia a mais?',
      g: [['(a)', 'r = 3,0 / 2 = 1,5 m'],
        ['(b)', 'ω = v/r = 1,4 / 1,5 = 0,93 rad/s'],
        ['(c)', 'K = 2 · ½ · 50 · 1,4² = 98 J'],
        ['(d) Momento angular se conserva (sem torque externo):', 'L = 2·m·v·r = 2 · 50 · 1,4 · 1,5 = 210 kg·m²/s', 'novo I = 2 · 50 · 0,50² = 25 kg·m²', 'ω = L/I = 210 / 25 = 8,4 rad/s'],
        ['(e)', 'K = ½Iω² = ½ · 25 · 8,4² ≈ 8,8 × 10² J'],
        ['(f)', 'do trabalho que as patinadoras fazem ao puxar a vara (energia química dos músculos)']],
      resp: '(a) 1,5 m · (b) 0,93 rad/s · (c) 98 J · (d) 8,4 rad/s · (e) ≈ 8,8 × 10² J · (f) trabalho dos músculos ao puxar'
    },
    'P47': {
      titulo: 'Problema 47 · Trem de brinquedo na roda', fig: 'img:img/h11-p47.svg',
      enun: 'Um trilho está sobre uma roda que gira livremente, sem atrito, num eixo vertical. Um trem de massa m é ligado com tudo parado e passa a andar a 0,15 m/s em relação ao trilho.\nQual é a velocidade angular da roda, se ela tem massa 1,1m e raio 0,43 m? (Trate a roda como um aro.)',
      g: [['Ideia:', 'sem torque externo, o momento angular total continua zero', 'o trem vai para um lado e a roda gira para o outro'],
        ['Velocidade do trem em relação ao chão:', 'v_trem = 0,15 − ωR'],
        ['L = 0:', 'm·(0,15 − ωR)·R = (1,1m·R²)·ω', '0,15 − ωR = 1,1·ωR', 'ω = 0,15 / (2,1 · 0,43) ≈ 0,17 rad/s']],
      resp: 'ω ≈ 0,17 rad/s (sentido oposto ao do trem)'
    },
    'P49': {
      titulo: 'Problema 49 · Dois discos acoplados',
      enun: 'Dois discos no mesmo eixo podem ser encaixados e girar como um só. O primeiro (I = 3,30 kg·m²) gira no sentido anti-horário a 450 rev/min; o segundo (I = 6,60 kg·m²) gira no sentido anti-horário a 900 rev/min. Os discos são encaixados.\n(a) Qual é a velocidade angular depois do encaixe?\nSe o segundo girasse a 900 rev/min no sentido horário, quais seriam (b) a velocidade angular e (c) o sentido de rotação depois do encaixe?',
      g: [['Conservação do momento angular:', 'I₁ω₁ + I₂ω₂ = (I₁ + I₂)·ω'],
        ['(a) Mesmo sentido (anti-horário positivo):', 'ω = (3,30 · 450 + 6,60 · 900) / 9,90', 'ω = (1485 + 5940) / 9,90 = 750 rev/min'],
        ['(b) Segundo no sentido horário (negativo):', 'ω = (1485 − 5940) / 9,90 = −450 rev/min'],
        ['(c)', 'o sinal negativo indica sentido horário']],
      resp: '(a) 750 rev/min (anti-horário) · (b) 450 rev/min · (c) horário'
    },
    'P51': {
      titulo: 'Problema 51 · Segunda roda acoplada',
      enun: 'Uma roda gira livremente a 800 rev/min num eixo de momento de inércia desprezível. Uma segunda roda, parada e com o dobro do momento de inércia da primeira, é acoplada ao mesmo eixo.\n(a) Qual é a velocidade angular do conjunto?\n(b) Que fração da energia cinética de rotação inicial se perde?',
      g: [['(a) Conservação do momento angular:', 'I·ω₀ = (I + 2I)·ω', 'ω = ω₀/3 = 800/3 ≈ 267 rev/min'],
        ['(b) Energias:', 'K₀ = ½Iω₀²', 'K = ½(3I)(ω₀/3)² = ⅓ · K₀'],
        ['Perda:', '1 − ⅓ = ⅔ da energia inicial']],
      resp: '(a) ≈ 267 rev/min · (b) 2/3 (≈ 67 %)'
    },
    'P53': {
      titulo: 'Problema 53 · Bala na ponta da barra', fig: 'img:img/h11-p53.svg',
      enun: 'Uma barra fina e homogênea, de 0,500 m e 4,00 kg, pode girar num plano horizontal em torno de um eixo vertical pelo centro. Com a barra parada, uma bala de 3,0 g atinge uma das pontas, com a trajetória formando θ = 60,0° com a barra (vista de cima). A bala fica presa e a barra passa a girar a 10 rad/s.\nQual era a velocidade da bala logo antes do impacto?',
      g: [['Ideia:', 'na colisão o momento angular em torno do eixo se conserva'],
        ['Antes (só a bala):', 'ℓ = m·v·r·sen θ, com r = 0,250 m', 'ℓ = 0,0030 · v · 0,250 · sen 60° = 6,50 × 10⁻⁴ · v'],
        ['Depois (barra + bala na ponta):', 'I = ML²/12 + m·r² = 4,00 · 0,500²/12 + 0,0030 · 0,250²', 'I = 0,0833 + 0,0002 = 0,0835 kg·m²', 'L = I·ω = 0,0835 · 10 = 0,835 kg·m²/s'],
        ['Igualando:', 'v = 0,835 / 6,50 × 10⁻⁴ ≈ 1,3 × 10³ m/s']],
      resp: 'v ≈ 1,3 × 10³ m/s'
    }
  };
})();
