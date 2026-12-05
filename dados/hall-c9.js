/* Capítulo 9 · Centro de massa e momento linear · enunciados reescritos com todos os dados, resoluções próprias */
(function () {
  const c = window.HALL && HALL.caps.find(x => x.c === 9); if (!c) return;
  c.itens = {
    'E9.03': {
      titulo: 'Exemplo 9.03 · CM de três partículas', fig: 'cm3',
      enun: 'Três partículas começam em repouso no plano xy e cada uma recebe uma força externa:\npartícula de 4,0 kg em (−2, 3) m: F₁ = 6,0 N no sentido −x;\npartícula de 8,0 kg em (4, 2) m: F₂ = 12 N a 45° acima do sentido +x;\npartícula de 4,0 kg em (1, −2) m: F₃ = 14 N no sentido +x.\nQual é a aceleração do centro de massa do sistema (módulo e orientação)?',
      g: [['Ideia:', 'o CM se move como uma partícula de massa M = 4,0 + 8,0 + 4,0 = 16 kg,', 'empurrada pela soma das forças externas: F⃗res = M·a⃗CM.'],
        ['Componente x:', 'aCM,x = (F₁x + F₂x + F₃x) / M', 'aCM,x = (−6,0 + 12·cos 45° + 14) / 16', 'aCM,x = (−6,0 + 8,49 + 14) / 16 = 1,03 m/s²'],
        ['Componente y:', 'aCM,y = (0 + 12·sen 45° + 0) / 16', 'aCM,y = 8,49 / 16 = 0,530 m/s²'],
        ['Módulo:', 'aCM = √(1,03² + 0,530²) = 1,16 m/s²'],
        ['Direção:', 'θ = tg⁻¹(0,530 / 1,03) = 27° acima do semieixo +x']],
      resp: 'aCM ≈ 1,2 m/s², a 27° do semieixo x positivo'
    },
    'E9.07': {
      titulo: 'Exemplo 9.07 · Pêndulo balístico', fig: 'pendulo',
      enun: 'Um pêndulo balístico é um bloco de madeira de massa M = 5,4 kg pendurado por duas cordas longas.\nUma bala de massa m = 9,5 g é disparada contra o bloco e fica presa nele.\nO conjunto bloco + bala balança e seu centro de massa sobe até a altura máxima h = 6,3 cm.\nQual era a velocidade da bala imediatamente antes do impacto?',
      g: [['Etapa 1 · a colisão (rápida):', 'o impulso externo é desprezível → o momento se conserva.', 'm·v = (m + M)·V → V = m·v / (m + M)'],
        ['Etapa 2 · a subida:', 'a energia mecânica se conserva (as cordas não fazem trabalho).', '½(m + M)V² = (m + M)·g·h → V = √(2gh)'],
        ['V logo após a colisão:', 'V = √(2 · 9,8 · 0,063) = 1,11 m/s'],
        ['Velocidade da bala:', 'v = (m + M)/m · V', 'v = (5,4095 / 0,0095) · 1,11', 'v = 569 · 1,11 = 633 m/s'],
        ['(não dá para usar energia direto da bala até o alto: na colisão, quase toda a energia vira calor e deformação da madeira)']],
      resp: 'v ≈ 630 m/s'
    },
    'E9.08': {
      titulo: 'Exemplo 9.08 · Duas colisões elásticas seguidas', fig: 'col3',
      enun: 'Três blocos estão alinhados sobre o eixo x. O bloco 1 chega a v₁ᵢ = 10 m/s, bate no bloco 2 (parado), e o bloco 2 depois bate no bloco 3 (parado, m₃ = 6,0 kg).\nDepois da segunda batida, o bloco 2 fica parado de novo e o bloco 3 sai a v₃f = 5,0 m/s.\nAs duas colisões são elásticas.\nQuais são as massas dos blocos 1 e 2?\nQual é a velocidade final v₁f do bloco 1?',
      g: [['Fórmulas da colisão elástica com alvo parado:', 'v₁f = (m₁ − m₂)/(m₁ + m₂) · v₁ᵢ', 'v₂f = 2m₁/(m₁ + m₂) · v₁ᵢ'],
        ['Comece pela 2ª colisão (bloco 2 contra o 3):', 'o bloco 2 para → 0 = (m₂ − m₃)/(m₂ + m₃) · v₂', 'm₂ − m₃ = 0 → m₂ = m₃ = 6,0 kg'],
        ['Velocidade do bloco 2 antes da 2ª colisão:', 'v₃f = 2m₂/(m₂ + m₃) · v₂ = v₂', 'v₂ = 5,0 m/s'],
        ['Agora a 1ª colisão (bloco 1 contra o 2):', '5,0 = 2m₁/(m₁ + 6,0) · 10', '5,0m₁ + 30 = 20m₁ → m₁ = 2,0 kg'],
        ['Velocidade final do bloco 1:', 'v₁f = (2,0 − 6,0)/(2,0 + 6,0) · 10', 'v₁f = −5,0 m/s (o bloco 1 volta)']],
      resp: 'm₁ = 2,0 kg · m₂ = 6,0 kg · v₁f = −5,0 m/s'
    },
    'P3': {
      titulo: 'Problema 3 · Placa de ferro e alumínio', fig: 'placa',
      enun: 'Uma placa retangular tem comprimento total 2d₁ (ao longo de y), largura d₃ (ao longo de x, no lado negativo) e espessura d₂ (ao longo de z), com\nd₁ = 11,0 cm, d₂ = 2,80 cm e d₃ = 13,0 cm.\nA metade de y = 0 a y = d₁ é de ferro (ρ = 7,85 g/cm³) e a metade de y = d₁ a y = 2d₁ é de alumínio (ρ = 2,70 g/cm³).\nDetermine\n(a) a coordenada x,\n(b) a coordenada y e\n(c) a coordenada z do centro de massa da placa.',
      g: [['Ideia:', 'cada metade é homogênea → o CM de cada uma fica no centro dela;', 'as duas têm o mesmo volume, então a massa é proporcional à densidade.'],
        ['(a) Coordenada x:', 'as duas metades ocupam de x = 0 a x = −d₃', 'xCM = −d₃/2 = −13,0/2 = −6,5 cm'],
        ['(c) Coordenada z:', 'as duas ocupam de z = 0 a z = d₂', 'zCM = d₂/2 = 2,80/2 = 1,4 cm'],
        ['(b) Coordenada y:', 'CM do ferro: y = d₁/2 = 5,5 cm', 'CM do alumínio: y = 3d₁/2 = 16,5 cm', 'yCM = (7,85·5,5 + 2,70·16,5) / (7,85 + 2,70)', 'yCM = (43,2 + 44,6) / 10,55 = 8,3 cm'],
        ['(o CM fica do lado do ferro, que é quase 3 vezes mais denso)']],
      resp: '(a) −6,5 cm · (b) 8,3 cm · (c) 1,4 cm'
    },
    'P5': {
      titulo: 'Problema 5 · Placa em forma de F', fig: 'placaF',
      enun: 'Uma placa homogênea tem a forma de um "F" formado por três retângulos (L = 5,0 cm):\nbarra vertical: de x = −2L a x = 0 e de y = −4L a y = 3L;\nbraço de cima: de x = 0 a x = 4L e de y = 2L a y = 3L;\npé de baixo: de x = 0 a x = 2L e de y = −4L a y = −2L.\nQuais são\n(a) a coordenada x e\n(b) a coordenada y do centro de massa da placa?',
      g: [['Ideia:', 'placa homogênea → a massa de cada pedaço é proporcional à área.'],
        ['Barra vertical:', 'área = 2L · 7L = 14L²', 'centro em (−L; −0,5L)'],
        ['Braço de cima:', 'área = 4L · L = 4L²', 'centro em (2L; 2,5L)'],
        ['Pé de baixo:', 'área = 2L · 2L = 4L²', 'centro em (L; −3L)'],
        ['(a) Coordenada x:', 'xCM = (14·(−L) + 4·2L + 4·L) / 22', 'xCM = −2L/22 = −0,0909·5,0 = −0,45 cm'],
        ['(b) Coordenada y:', 'yCM = (14·(−0,5L) + 4·2,5L + 4·(−3L)) / 22', 'yCM = −9L/22 = −0,409·5,0 = −2,0 cm']],
      resp: '(a) xCM ≈ −0,45 cm · (b) yCM ≈ −2,0 cm'
    },
    'P13': {
      titulo: 'Problema 13 · Projétil que explode no alto', fig: 'explosao',
      enun: 'Um canhão lança um projétil com velocidade inicial v₀ = 20 m/s a θ₀ = 60° acima da horizontal.\nNo ponto mais alto da trajetória, o projétil explode em dois pedaços de massas iguais.\nUm dos pedaços fica com velocidade zero logo após a explosão e cai na vertical.\nA que distância do canhão cai o outro pedaço? (Terreno plano, sem resistência do ar.)',
      g: [['No ponto mais alto:', 'a velocidade é só horizontal: vx = 20·cos 60° = 10 m/s', 'tempo até o topo: t = v₀ sen 60° / g = 17,3 / 9,8 = 1,77 s', 'x do topo = 10 · 1,77 = 17,7 m'],
        ['Explosão (só forças internas → momento se conserva):', 'm·vx = (m/2)·0 + (m/2)·v₂', 'v₂ = 2·vx = 20 m/s, na horizontal'],
        ['Descida do 2º pedaço:', 'cai da mesma altura → leva o mesmo tempo, 1,77 s', 'anda mais: 20 · 1,77 = 35,3 m'],
        ['Distância total:', 'D = 17,7 + 35,3 = 53 m'],
        ['(conferindo pelo CM: ele cai no alcance normal, 35,3 m, bem no meio entre 17,7 m e 53 m)']],
      resp: 'D ≈ 53 m do canhão'
    },
    'P19': {
      titulo: 'Problema 19 · Caminhão que vira', fig: 'caminhao',
      enun: 'Um caminhão de 2100 kg anda para o norte a 41 km/h, vira para o leste e acelera até 51 km/h.\n(a) Qual é a variação da energia cinética do caminhão?\n(b) Qual é o módulo e\n(c) qual é o sentido da variação do momento linear?',
      g: [['Converta para m/s:', 'vᵢ = 41/3,6 = 11,39 m/s (norte = +y)', 'v_f = 51/3,6 = 14,17 m/s (leste = +x)'],
        ['(a) Energia cinética (escalar, não importa a direção):', 'ΔK = ½·m·(v_f² − vᵢ²)', 'ΔK = ½·2100·(200,7 − 129,7)', 'ΔK = 7,5·10⁴ J'],
        ['Momentos:', 'p⃗ᵢ = 2100·11,39 ĵ = 2,39·10⁴ ĵ kg·m/s', 'p⃗f = 2100·14,17 î = 2,98·10⁴ î kg·m/s'],
        ['(b) Variação do momento:', 'Δp⃗ = p⃗f − p⃗ᵢ = (2,98·10⁴ î − 2,39·10⁴ ĵ) kg·m/s', '|Δp| = √(2,98² + 2,39²)·10⁴ = 3,8·10⁴ kg·m/s'],
        ['(c) Sentido:', 'tg θ = 2,39 / 2,98 → θ = 39°', 'para o leste e para baixo do eixo x → 39° ao sul do leste']],
      resp: '(a) 7,5·10⁴ J · (b) 3,8·10⁴ kg·m/s · (c) 39° ao sul do leste'
    },
    'P23': {
      titulo: 'Problema 23 · Mergulho de barriga', fig: 'mergulho',
      enun: 'Um mergulhador com mais de 70 anos se jogava de barriga de uma altura de 12 m num tanque com apenas 30 cm de água.\nSuponha que o corpo dele parava exatamente ao chegar ao fundo do tanque.\nEstimando a massa do mergulhador, calcule o módulo do impulso que a água exerce sobre ele.',
      g: [['Velocidade ao chegar na água (queda livre de 12 m):', 'v = √(2gh) = √(2 · 9,8 · 12) = 15,3 m/s'],
        ['Impulso = variação do momento:', 'J = Δp = m·0 − m·v → |J| = m·v'],
        ['Estimativa da massa:', 'um adulto entre 65 kg e 80 kg'],
        ['Impulso:', '|J| = 65 · 15,3 ≈ 1,0·10³ N·s', '|J| = 80 · 15,3 ≈ 1,2·10³ N·s'],
        ['(como a resposta depende da massa estimada, o livro aceita a faixa toda)']],
      resp: '|J| ≈ 1,0·10³ a 1,2·10³ N·s (para 65 a 80 kg)'
    },
    'P34': {
      titulo: 'Problema 34 · O lagarto que corre na água', fig: 'lagarto',
      enun: 'O lagarto basilisco consegue correr sobre a água: a cada passo ele bate a pata na água, afunda a pata formando uma bolsa de ar e a retira antes que a água a cubra.\nPara não afundar, o impulso médio para cima em um passo (bater + afundar + recolher) tem que igualar o impulso para baixo da gravidade.\nDados: massa do lagarto 90,0 g; massa de cada pata 3,00 g; velocidade da pata ao bater na água 1,50 m/s; duração de um passo 0,600 s.\n(a) Qual é o módulo do impulso que a água faz no lagarto na batida da pata (suponha vertical, para cima)?\n(b) Num passo de 0,600 s, qual é o impulso para baixo da gravidade sobre o lagarto?\n(c) O que mais sustenta o lagarto: a batida, o afundar da pata, ou os dois igualmente?',
      g: [['(a) Batida:', 'a pata para ao bater → a água tira todo o momento dela', 'J = m_pata · v = 0,00300 · 1,50 = 4,5·10⁻³ N·s'],
        ['(b) Gravidade num passo:', 'J = M·g·Δt = 0,0900 · 9,8 · 0,600', 'J = 0,53 N·s'],
        ['(c) Comparando:', '4,5·10⁻³ / 0,53 ≈ 0,0085 → menos de 1 % do necessário', 'quase todo o impulso vem do afundar (empurrar) a pata na água']],
      resp: '(a) 4,5·10⁻³ N·s · (b) 0,53 N·s · (c) principalmente o afundar da pata'
    },
    'P41': {
      titulo: 'Problema 41 · Foguete de duas pontas', fig: 'foguete',
      enun: 'Um "foguete" parado numa superfície sem atrito tem o centro na origem do eixo x. Ele é formado por um bloco central C (M = 6,00 kg) e dois blocos laterais E (esquerda) e D (direita), de m = 2,00 kg cada.\nPequenas explosões lançam os blocos laterais ao longo de x:\n(1) em t = 0, o bloco E sai para a esquerda a 3,00 m/s em relação à velocidade que o resto do foguete ganha na explosão;\n(2) em t = 0,80 s, o bloco D sai para a direita a 3,00 m/s em relação à velocidade que C tem nesse momento.\nEm t = 2,80 s,\n(a) qual é a velocidade do bloco C e\n(b) qual é a posição do centro do bloco C?',
      g: [['1ª explosão (momento total = 0):', 'resto (C + D, 8,00 kg) sai com V₁; E sai com V₁ − 3,00', '2,00·(V₁ − 3,00) + 8,00·V₁ = 0', '10,0·V₁ = 6,00 → V₁ = 0,600 m/s'],
        ['2ª explosão (momento = 8,00 · 0,600 = 4,80 kg·m/s):', 'C sai com v_C; D sai com v_C + 3,00', '6,00·v_C + 2,00·(v_C + 3,00) = 4,80', '8,00·v_C = −1,20 → v_C = −0,150 m/s'],
        ['(a) Velocidade de C em t = 2,80 s:', 'depois de 0,80 s não há mais explosão → v_C = −0,15 m/s'],
        ['(b) Posição de C:', 'de 0 a 0,80 s: x = 0,600 · 0,80 = 0,48 m', 'de 0,80 s a 2,80 s: Δx = −0,150 · 2,00 = −0,30 m', 'x = 0,48 − 0,30 = 0,18 m']],
      resp: '(a) v_C = −0,15 m/s (−0,15 î m/s) · (b) x = 0,18 m'
    },
    'P57': {
      titulo: 'Problema 57 · Bola presa no canhão de mola', fig: 'canhaomola',
      enun: 'Uma bola de massa m = 60 g entra a vᵢ = 22 m/s no cano de um canhão de mola de massa M = 240 g, que está parado numa superfície sem atrito.\nA bola fica presa no cano no ponto de compressão máxima da mola. Despreze o aquecimento por atrito entre a bola e o cano.\n(a) Qual é a velocidade do canhão depois que a bola para dentro do cano?\n(b) Que fração da energia cinética inicial da bola fica guardada na mola?',
      g: [['(a) Momento (sem força externa horizontal):', 'm·vᵢ = (m + M)·V', 'V = 0,060 · 22 / 0,300', 'V = 4,4 m/s'],
        ['Energias:', 'Kᵢ = ½·0,060·22² = 14,5 J', 'K_f = ½·0,300·4,4² = 2,9 J'],
        ['(b) A diferença foi para a mola:', 'U = Kᵢ − K_f = 11,6 J', 'fração = 11,6 / 14,5 = 0,80'],
        ['(atalho: fração = M/(m + M) = 240/300 = 0,80)']],
      resp: '(a) V = 4,4 m/s · (b) 0,80 (80 %)'
    }
  };
})();
