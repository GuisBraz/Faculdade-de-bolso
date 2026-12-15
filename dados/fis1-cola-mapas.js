/* Física I · cola em árvore: fórmulas por módulo e ligações (e = [de, para]) */
window.FIS1_MAPAS={
 "1": {
  "t": "Movimento e vetores",
  "caps": "Capítulos 2, 3 e 4",
  "ideia": "Onde está, quão rápido, para onde vai.",
  "g": [
   {
    "n": "Posição e velocidade",
    "ic": "regua",
    "f": [
     {
      "t": "Velocidade média",
      "eq": "<i>v</i><sub>méd</sub> = Δ<i>x</i>/Δ<i>t</i>",
      "p": "rapidez média = distância total / Δt"
     },
     {
      "t": "Instantâneas",
      "eq": "<i>v</i> = <i>dx</i>/<i>dt</i>, &nbsp;<i>a</i> = <i>dv</i>/<i>dt</i>",
      "p": "inclinação do gráfico"
     }
    ]
   },
   {
    "n": "Aceleração constante",
    "ic": "engrenagem",
    "f": [
     {
      "t": "MUV",
      "eq": "<i>v</i> = <i>v</i>₀ + <i>at</i>, &nbsp;<i>x</i> − <i>x</i>₀ = <i>v</i>₀<i>t</i> + ½<i>at</i>²",
      "p": "só com a constante"
     },
     {
      "t": "Torricelli",
      "eq": "<i>v</i>² = <i>v</i>₀² + 2<i>a</i>Δ<i>x</i>",
      "p": "sem o tempo"
     }
    ]
   },
   {
    "n": "Queda livre",
    "ic": "peso",
    "f": [
     {
      "t": "Queda livre",
      "eq": "<i>a</i> = −<i>g</i> = −9,8 m/s²",
      "p": "no topo v = 0 · H = v₀²/(2g)"
     }
    ]
   },
   {
    "n": "Vetores",
    "ic": "vetor",
    "f": [
     {
      "t": "Vetor: módulo e ângulo",
      "eq": "|<i>a</i>⃗| = √(<i>a<sub>x</sub></i>² + <i>a<sub>y</sub></i>²), &nbsp;tg θ = <i>a<sub>y</sub></i>/<i>a<sub>x</sub></i>",
      "p": "confira o quadrante do ângulo"
     },
     {
      "t": "Produto escalar",
      "eq": "<i>a</i>⃗·<i>b</i>⃗ = <i>ab</i> cos φ = <i>a<sub>x</sub>b<sub>x</sub></i> + <i>a<sub>y</sub>b<sub>y</sub></i> + <i>a<sub>z</sub>b<sub>z</sub></i>",
      "p": "dá um número · 0 = perpendiculares"
     },
     {
      "t": "Produto vetorial",
      "eq": "|<i>a</i>⃗ × <i>b</i>⃗| = <i>ab</i> sen φ",
      "p": "dá um vetor ⊥ aos dois · regra da mão direita"
     }
    ]
   },
   {
    "n": "Movimento em 2D",
    "ic": "parabola",
    "f": [
     {
      "t": "Projétil",
      "eq": "<i>x</i> = <i>v</i>₀ cos θ·<i>t</i>, &nbsp;<i>y</i> = <i>v</i>₀ sen θ·<i>t</i> − ½<i>gt</i>²",
      "p": "x e y independentes; o tempo liga os dois"
     },
     {
      "t": "Alcance",
      "eq": "<i>R</i> = <i>v</i>₀² sen 2θ / <i>g</i>",
      "p": "só se sai e chega na mesma altura · máx em 45°"
     }
    ]
   },
   {
    "n": "Circular e relativo",
    "ic": "roda",
    "f": [
     {
      "t": "MCU",
      "eq": "<i>a</i> = <i>v</i>²/<i>r</i>, &nbsp;<i>T</i> = 2π<i>r</i>/<i>v</i>",
      "p": "aceleração aponta para o centro"
     },
     {
      "t": "Movimento relativo",
      "eq": "<i>v</i>⃗<sub>PA</sub> = <i>v</i>⃗<sub>PB</sub> + <i>v</i>⃗<sub>BA</sub>",
      "p": "\"P em relação a A\""
     }
    ]
   }
  ],
  "e": [
   [
    "Velocidade média",
    "Instantâneas"
   ],
   [
    "Instantâneas",
    "MUV"
   ],
   [
    "MUV",
    "Torricelli"
   ],
   [
    "MUV",
    "Queda livre"
   ],
   [
    "Torricelli",
    "Queda livre"
   ],
   [
    "Vetor: módulo e ângulo",
    "Produto escalar"
   ],
   [
    "Vetor: módulo e ângulo",
    "Produto vetorial"
   ],
   [
    "Vetor: módulo e ângulo",
    "Projétil"
   ],
   [
    "MUV",
    "Projétil"
   ],
   [
    "Queda livre",
    "Projétil"
   ],
   [
    "Projétil",
    "Alcance"
   ],
   [
    "Instantâneas",
    "MCU"
   ],
   [
    "Vetor: módulo e ângulo",
    "MCU"
   ],
   [
    "Vetor: módulo e ângulo",
    "Movimento relativo"
   ]
  ]
 },
 "2": {
  "t": "Forças e energia",
  "caps": "Capítulos 5, 6, 7 e 8",
  "ideia": "O que empurra, o que segura e para onde vai a energia.",
  "g": [
   {
    "n": "Leis de Newton",
    "ic": "vetor",
    "f": [
     {
      "t": "2ª lei",
      "eq": "Σ<i>F</i>⃗ = <i>m</i><i>a</i>⃗",
      "p": "em cada eixo: ΣF<sub>x</sub> = ma<sub>x</sub>, ΣF<sub>y</sub> = ma<sub>y</sub>"
     },
     {
      "t": "3ª lei",
      "eq": "<i>F</i>⃗<sub>AB</sub> = −<i>F</i>⃗<sub>BA</sub>",
      "p": "em corpos diferentes, nunca se cancelam"
     },
     {
      "t": "Componentes",
      "eq": "<i>F<sub>x</sub></i> = <i>F</i> cos θ, <i>F<sub>y</sub></i> = <i>F</i> sen θ",
      "p": "θ a partir de +x"
     },
     {
      "t": "Peso",
      "eq": "<i>P</i> = <i>mg</i>",
      "p": "sempre vertical para baixo"
     }
    ]
   },
   {
    "n": "Aplicações clássicas",
    "ic": "rampa",
    "f": [
     {
      "t": "Plano inclinado",
      "eq": "<i>mg</i> sen θ ∥ &nbsp; <i>mg</i> cos θ ⊥",
      "p": "sem atrito: a = g sen θ"
     },
     {
      "t": "Elevador",
      "eq": "<i>N</i> = <i>m</i>(<i>g</i> + <i>a</i>)",
      "p": "a positivo para cima"
     },
     {
      "t": "Polia + mesa",
      "eq": "<i>a</i> = <span class=\"fr\"><span><i>m</i>₂<i>g</i> − <i>μm</i>₁<i>g</i></span><span><i>m</i>₁ + <i>m</i>₂</span></span>",
      "p": "T = m₁(a + μg)"
     }
    ]
   },
   {
    "n": "Atrito e arrasto",
    "ic": "peso",
    "f": [
     {
      "t": "Atrito estático",
      "eq": "<i>f<sub>s</sub></i> ≤ <i>μ<sub>s</sub>N</i>",
      "p": "parado: só o necessário"
     },
     {
      "t": "Atrito cinético",
      "eq": "<i>f<sub>k</sub></i> = <i>μ<sub>k</sub>N</i>",
      "p": "deslizando: fixo, contra o movimento"
     },
     {
      "t": "Ângulo crítico",
      "eq": "tg θ = <i>μ<sub>s</sub></i>",
      "p": "bloco começa a escorregar"
     },
     {
      "t": "Arrasto",
      "eq": "<i>D</i> = ½<i>CρAv</i>²",
      "p": "cresce com v²"
     },
     {
      "t": "Velocidade terminal",
      "eq": "<i>v<sub>t</sub></i> = <span class=\"rt\"><span>2<i>P</i>/(<i>CρA</i>)</span></span>",
      "p": "D = P"
     }
    ]
   },
   {
    "n": "Movimento circular",
    "ic": "roda",
    "f": [
     {
      "t": "Centrípeta",
      "eq": "<i>a</i> = <i>v</i>²/<i>R</i>, &nbsp;<i>F</i> = <i>mv</i>²/<i>R</i>",
      "p": "aponta para o centro; é papel de uma força real"
     },
     {
      "t": "Curva plana",
      "eq": "<i>v</i><sub>máx</sub> = <span class=\"rt\"><span><i>μ<sub>s</sub>gR</i></span></span>",
      "p": "atrito faz a centrípeta"
     },
     {
      "t": "Curva compensada",
      "eq": "tg θ = <i>v</i>²/(<i>gR</i>)",
      "p": "sem precisar de atrito"
     },
     {
      "t": "Loop (topo)",
      "eq": "<i>v</i><sub>mín</sub> = <span class=\"rt\"><span><i>gR</i></span></span>",
      "p": "N = 0 no limite"
     }
    ]
   },
   {
    "n": "Trabalho",
    "ic": "mola",
    "f": [
     {
      "t": "Energia cinética · trabalho",
      "eq": "<i>K</i> = ½<i>mv</i>², &nbsp;<i>W</i> = <i>Fd</i> cos φ",
      "p": "W<sub>res</sub> = ΔK"
     },
     {
      "t": "Hooke · massa-mola",
      "eq": "<i>F</i> = −<i>kx</i> &nbsp; <i>v</i><sub>máx</sub> = <i>x</i><sub>m</sub>√(<i>k</i>/<i>m</i>)",
      "p": "v máx em x0; v = 0 em ±xm · 1 N/cm = 100 N/m"
     },
     {
      "t": "Potência",
      "eq": "<i>P</i> = Δ<i>E</i>/Δ<i>t</i>",
      "p": "1 W = 1 J/s · 1 cv ≈ 735 W"
     }
    ]
   },
   {
    "n": "Energia potencial e conservação",
    "ic": "engrenagem",
    "f": [
     {
      "t": "Potencial e trabalho",
      "eq": "Δ<i>U</i> = −<i>W</i>",
      "p": "só para forças conservativas"
     },
     {
      "t": "U gravitacional",
      "eq": "<i>U</i> = <i>mgy</i>",
      "p": "só ΔU importa; escolha a referência"
     },
     {
      "t": "U elástica",
      "eq": "<i>U</i> = ½<i>kx</i>²",
      "p": "x = deformação da mola"
     },
     {
      "t": "Conservação (sem atrito)",
      "eq": "<i>K</i>₁ + <i>U</i>₁ = <i>K</i>₂ + <i>U</i>₂",
      "p": "tobogã: v = √(2gh)"
     },
     {
      "t": "Curva de U(x)",
      "eq": "<i>F</i> = −<i>dU</i>/<i>dx</i>, &nbsp;<i>K</i> = <i>E</i> − <i>U</i>",
      "p": "retorno: U = E · vale estável · morro instável"
     },
     {
      "t": "Com atrito",
      "eq": "<i>W</i> = Δ<i>E</i><sub>mec</sub> + Δ<i>E</i><sub>t</sub>",
      "p": "ΔE<sub>t</sub> = f<sub>k</sub>d"
     }
    ]
   }
  ],
  "e": [
   [
    "2ª lei",
    "Peso"
   ],
   [
    "2ª lei",
    "Plano inclinado"
   ],
   [
    "Componentes",
    "Plano inclinado"
   ],
   [
    "Peso",
    "Plano inclinado"
   ],
   [
    "2ª lei",
    "Elevador"
   ],
   [
    "Peso",
    "Elevador"
   ],
   [
    "2ª lei",
    "Atrito estático"
   ],
   [
    "2ª lei",
    "Atrito cinético"
   ],
   [
    "Atrito cinético",
    "Polia + mesa"
   ],
   [
    "3ª lei",
    "Polia + mesa"
   ],
   [
    "Plano inclinado",
    "Ângulo crítico"
   ],
   [
    "Atrito estático",
    "Ângulo crítico"
   ],
   [
    "Arrasto",
    "Velocidade terminal"
   ],
   [
    "Peso",
    "Velocidade terminal"
   ],
   [
    "2ª lei",
    "Centrípeta"
   ],
   [
    "Centrípeta",
    "Curva plana"
   ],
   [
    "Atrito estático",
    "Curva plana"
   ],
   [
    "Centrípeta",
    "Curva compensada"
   ],
   [
    "Componentes",
    "Curva compensada"
   ],
   [
    "Centrípeta",
    "Loop (topo)"
   ],
   [
    "Peso",
    "Loop (topo)"
   ],
   [
    "2ª lei",
    "Energia cinética · trabalho"
   ],
   [
    "Energia cinética · trabalho",
    "Hooke · massa-mola"
   ],
   [
    "Energia cinética · trabalho",
    "Potência"
   ],
   [
    "Energia cinética · trabalho",
    "Potencial e trabalho"
   ],
   [
    "Potencial e trabalho",
    "U gravitacional"
   ],
   [
    "Peso",
    "U gravitacional"
   ],
   [
    "Potencial e trabalho",
    "U elástica"
   ],
   [
    "Hooke · massa-mola",
    "U elástica"
   ],
   [
    "U gravitacional",
    "Conservação (sem atrito)"
   ],
   [
    "U elástica",
    "Conservação (sem atrito)"
   ],
   [
    "Potencial e trabalho",
    "Curva de U(x)"
   ],
   [
    "Conservação (sem atrito)",
    "Curva de U(x)"
   ],
   [
    "Conservação (sem atrito)",
    "Com atrito"
   ],
   [
    "Atrito cinético",
    "Com atrito"
   ]
  ]
 },
 "3": {
  "t": "Momento, rotação e rolamento",
  "caps": "Capítulos 9, 10 e 11",
  "ideia": "Sistemas que batem, corpos que giram e o que se conserva.",
  "g": [
   {
    "n": "Centro de massa",
    "ic": "regua",
    "f": [
     {
      "t": "Centro de massa",
      "eq": "<i>x</i><sub>CM</sub> = Σ<i>m<sub>i</sub>x<sub>i</sub></i> / <i>M</i>",
      "p": "faça o mesmo para y · fica perto do mais pesado"
     },
     {
      "t": "CM em movimento",
      "eq": "<i>F</i>⃗<sub>ext</sub> = <i>M a</i>⃗<sub>CM</sub>",
      "p": "forças internas não mexem o CM"
     }
    ]
   },
   {
    "n": "Momento e colisões",
    "ic": "peso",
    "f": [
     {
      "t": "Momento linear",
      "eq": "<i>p</i>⃗ = <i>m</i><i>v</i>⃗ &nbsp; <i>F</i>⃗<sub>R</sub> = <i>dp</i>⃗/<i>dt</i>",
      "p": "sistema: P = M·v<sub>cm</sub>"
     },
     {
      "t": "Impulso",
      "eq": "<i>J</i>⃗ = ∫<i>F</i>⃗ <i>dt</i> = Δ<i>p</i>⃗",
      "p": "área sob F × t · constante: J = F·Δt"
     },
     {
      "t": "Conservação do momento",
      "eq": "Σ<i>p</i>⃗ antes = Σ<i>p</i>⃗ depois",
      "p": "só sem força externa (colisões e explosões)"
     },
     {
      "t": "Colisões",
      "eq": "<i>m</i>₁<i>v</i>₁ᵢ + <i>m</i>₂<i>v</i>₂ᵢ = <i>m</i>₁<i>v</i>₁<sub>f</sub> + <i>m</i>₂<i>v</i>₂<sub>f</sub>",
      "p": "grudou: V = P/(m₁ + m₂) e K NÃO se conserva"
     },
     {
      "t": "Elástica (alvo parado)",
      "eq": "<i>v</i>₁<sub>f</sub> = (<i>m</i>₁−<i>m</i>₂)<i>v</i>₁ᵢ/(<i>m</i>₁+<i>m</i>₂)<br><i>v</i>₂<sub>f</sub> = 2<i>m</i>₁<i>v</i>₁ᵢ/(<i>m</i>₁+<i>m</i>₂)",
      "p": "K também se conserva"
     }
    ]
   },
   {
    "n": "Cinemática da rotação",
    "ic": "roda",
    "f": [
     {
      "t": "Variáveis angulares",
      "eq": "ω = <i>d</i>θ/<i>dt</i>, &nbsp;α = <i>d</i>ω/<i>dt</i>",
      "p": "1 volta = 2π rad · rpm × 2π/60 = rad/s"
     },
     {
      "t": "MUV angular",
      "eq": "ω = ω₀ + α<i>t</i>, &nbsp;θ = ω₀<i>t</i> + ½α<i>t</i>²",
      "p": "ω² = ω₀² + 2αΔθ · θ = ½(ω₀ + ω)t"
     },
     {
      "t": "Giro e linha reta",
      "eq": "<i>v</i> = ω<i>r</i>, &nbsp;<i>a<sub>t</sub></i> = α<i>r</i>, &nbsp;<i>a<sub>c</sub></i> = ω²<i>r</i>",
      "p": "θ em radianos"
     }
    ]
   },
   {
    "n": "Inércia e energia",
    "ic": "engrenagem",
    "f": [
     {
      "t": "Momento de inércia",
      "eq": "<i>I</i> = Σ<i>mr</i>² = ∫<i>r</i>² <i>dm</i>",
      "p": "a \"massa\" da rotação; depende do eixo"
     },
     {
      "t": "Tabela de I",
      "eq": "barra (centro) <i>ML</i>²/12 · barra (ponta) <i>ML</i>²/3<br>disco ½<i>MR</i>² · aro <i>MR</i>² · esfera ⅖<i>MR</i>²",
      "p": "eixo pelo centro, exceto a barra pela ponta"
     },
     {
      "t": "Eixos paralelos",
      "eq": "<i>I</i> = <i>I</i><sub>CM</sub> + <i>Mh</i>²",
      "p": "h = distância entre o eixo e o CM"
     },
     {
      "t": "Energia de rotação",
      "eq": "<i>K</i> = ½<i>I</i>ω²",
      "p": "eixo fixo: mgh = ½Iω²"
     }
    ]
   },
   {
    "n": "Torque",
    "ic": "chave",
    "f": [
     {
      "t": "Torque",
      "eq": "τ = <i>rF</i> sen φ &nbsp;(vetor: <i>r</i>⃗ × <i>F</i>⃗)",
      "p": "força no eixo ou paralela a r: τ = 0"
     },
     {
      "t": "2ª lei da rotação",
      "eq": "Στ = <i>I</i>α",
      "p": "anti-horário positivo"
     },
     {
      "t": "Polia com massa",
      "eq": "Σ<i>F</i> = <i>ma</i> (cada bloco) &nbsp; (<i>T</i>₂ − <i>T</i>₁)<i>R</i> = <i>I</i>α",
      "p": "a = αR (corda sem deslizar)"
     },
     {
      "t": "W e P na rotação",
      "eq": "<i>W</i> = τΔθ, &nbsp;<i>P</i> = τω",
      "p": "W<sub>res</sub> = ΔK"
     }
    ]
   },
   {
    "n": "Rolamento",
    "ic": "rampa",
    "f": [
     {
      "t": "Rolamento",
      "eq": "<i>v</i><sub>CM</sub> = ω<i>R</i>",
      "p": "topo: 2v<sub>CM</sub> · contato: 0"
     },
     {
      "t": "Energia no rolamento",
      "eq": "<i>mgh</i> = ½<i>Mv</i>² + ½<i>I</i>ω²",
      "p": "cilindro v = √(4gh/3) · esfera v = √(10gh/7)"
     },
     {
      "t": "Rampa",
      "eq": "<i>a</i> = <i>g</i> sen θ / (1 + <i>I</i>/<i>MR</i>²)",
      "p": "atrito: f = I·a/R² · ioiô: troque sen θ por 1"
     }
    ]
   },
   {
    "n": "Momento angular",
    "ic": "vetor",
    "f": [
     {
      "t": "Momento angular",
      "eq": "ℓ = <i>mvd</i>, &nbsp;<i>L</i> = <i>I</i>ω",
      "p": "d = distância perpendicular · vetorial: r × p"
     },
     {
      "t": "Conservação de L",
      "eq": "<i>I</i>₁ω₁ = <i>I</i>₂ω₂",
      "p": "sem torque externo · bala: mvr sen θ = (I + mr²)ω"
     },
     {
      "t": "K com L constante",
      "eq": "<i>K</i> = <i>L</i>²/(2<i>I</i>)",
      "p": "I diminui → K aumenta (trabalho interno)"
     }
    ]
   }
  ],
  "e": [
   [
    "Centro de massa",
    "CM em movimento"
   ],
   [
    "Momento linear",
    "CM em movimento"
   ],
   [
    "Momento linear",
    "Impulso"
   ],
   [
    "Momento linear",
    "Conservação do momento"
   ],
   [
    "Impulso",
    "Conservação do momento"
   ],
   [
    "Conservação do momento",
    "Colisões"
   ],
   [
    "Colisões",
    "Elástica (alvo parado)"
   ],
   [
    "Variáveis angulares",
    "MUV angular"
   ],
   [
    "Variáveis angulares",
    "Giro e linha reta"
   ],
   [
    "Momento de inércia",
    "Tabela de I"
   ],
   [
    "Tabela de I",
    "Eixos paralelos"
   ],
   [
    "Centro de massa",
    "Eixos paralelos"
   ],
   [
    "Momento de inércia",
    "Energia de rotação"
   ],
   [
    "Giro e linha reta",
    "Energia de rotação"
   ],
   [
    "Torque",
    "2ª lei da rotação"
   ],
   [
    "Momento de inércia",
    "2ª lei da rotação"
   ],
   [
    "2ª lei da rotação",
    "Polia com massa"
   ],
   [
    "Giro e linha reta",
    "Polia com massa"
   ],
   [
    "Torque",
    "W e P na rotação"
   ],
   [
    "Energia de rotação",
    "W e P na rotação"
   ],
   [
    "Giro e linha reta",
    "Rolamento"
   ],
   [
    "Rolamento",
    "Energia no rolamento"
   ],
   [
    "Energia de rotação",
    "Energia no rolamento"
   ],
   [
    "2ª lei da rotação",
    "Rampa"
   ],
   [
    "Rolamento",
    "Rampa"
   ],
   [
    "Momento linear",
    "Momento angular"
   ],
   [
    "Momento de inércia",
    "Momento angular"
   ],
   [
    "Torque",
    "Momento angular"
   ],
   [
    "Momento angular",
    "Conservação de L"
   ],
   [
    "Conservação do momento",
    "Conservação de L"
   ],
   [
    "Conservação de L",
    "K com L constante"
   ],
   [
    "Energia de rotação",
    "K com L constante"
   ]
  ]
 }
};
