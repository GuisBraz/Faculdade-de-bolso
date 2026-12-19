/*
  FACULDADE DE BOLSO · catálogo
  ------------------------------------------------------------
  Este é o único arquivo que precisa mudar para o site crescer.

  • Novo material: adicione um objeto em "arquivos" da matéria e
    coloque o arquivo em materias/<id-da-materia>/.
      { titulo, tipo, caminho, descricao, data: "AAAA-MM-DD", tags: [] }
    tipos: site, pdf, resumo, lista, prova, link
  • Oficinas acumulativas (uma por prova):
      ciclo: "2ª Prova"       → a prova que a oficina prepara
      ate: "AAAA-MM-DD"       → data da prova; depois dela a oficina fecha sozinha
      aberta: false           → fecha antes da data, se precisar
      atualizacoes: [{ data, texto }] → o que entrou a cada aula
  • Período atual: marque "atual: true" no período que está cursando.
  • Situação da matéria (campo "status"):
      "aprovada"  → conta no progresso
      "reprovada" → fica vermelha
      "cursando"  → em andamento
      (sem status = ainda não cursada)
    Quando TODAS as matérias de um período estiverem aprovadas ou
    reprovadas, o período é recolhido automaticamente.
  • "area" define a cor da matéria (veja AREAS abaixo).
  • "icone": nome de um ícone do index.html (ex.: calculo, vetor, solda).
*/
window.FACULDADE = {
  curso: "Engenharia Mecânica",
  instituicao: "IFMG · Campus Betim",
  areas: {
    a: { nome: "Matemática", cor: "#0C8587" },
    f: { nome: "Física", cor: "#6447BE" },
    q: { nome: "Química", cor: "#2E8B57" },
    d: { nome: "Desenho", cor: "#2F6FD0" },
    m: { nome: "Materiais", cor: "#9A5A2E" },
    e: { nome: "Mecânica", cor: "#D9531A" },
    t: { nome: "Térmica e fluidos", cor: "#C23A55" },
    p: { nome: "Fabricação", cor: "#8A6A14" },
    c: { nome: "Computação e automação", cor: "#4656C7" },
    h: { nome: "Humanas e gestão", cor: "#6B7486" }
  },
  periodos: [
    {
      numero: 1, ch: 285,
      materias: [
        { id: "soc", sigla: "Sociologia", nome: "Introdução à Sociologia", ch: 30, icone: "pessoas", area: "h", arquivos: [] },
        { id: "dt1", sigla: "Desenho I", nome: "Desenho Técnico I", ch: 60, icone: "desenho", area: "d", arquivos: [
            {
              titulo: "Oficina de AutoCAD · do iniciante ao avançado",
              tipo: "site",
              caminho: "materias/desenho/oficina-de-autocad.html",
              data: "2026-11-23",
              atualizacoes: [
                { data: "2026-11-23", texto: "Oficina criada a partir dos slides de Desenho Assistido por Computador (1ª parte e 2ª etapa): 17 aulas em 3 módulos (iniciante, intermediário, avançado), simulador de AutoCAD com linha de comando, os 8 exercícios de coordenadas dos slides como desafios que se conferem sozinhos, quadros resolvidos, calculadoras de escala da folha e de planificação, quiz e cola." }
              ]
            }
          ] },
        { id: "cm1", sigla: "Materiais I", nome: "Ciência dos Materiais I", ch: 30, icone: "materiais", area: "m", arquivos: [] },
        { id: "ieng", sigla: "Intro Eng.", nome: "Introdução à Engenharia", ch: 30, icone: "engrenagem", area: "e", arquivos: [] },
        { id: "calc1", sigla: "Cálculo I", nome: "Cálculo I", ch: 75, icone: "calculo", area: "a", arquivos: [] },
        { id: "icc1", sigla: "ICC I", nome: "Introdução à Ciência da Computação I", ch: 60, icone: "programacao", area: "c", arquivos: [] }
      ]
    },
    {
      numero: 2, ch: 300, atual: true,
      materias: [
        { id: "qg", sigla: "Química", nome: "Química Geral", ch: 60, icone: "quimica", area: "q", arquivos: [
            {
              titulo: "Oficina de Química · Reações e Estequiometria",
              tipo: "site",
              caminho: "materias/qg/oficina-de-quimica.html",
              ciclo: "Reações e estequiometria",
              atualizacoes: [
                { data: "2026-12-19", texto: "Cálculo II · Novo Módulo 4: Recuperação final. Plano de sábado e domingo em 7 blocos, com os itens da Lista 1, Lista 2, Lista 3 e Lista de Integral Dupla para marcar; como é a prova (pelo gabarito da 2ª prova); 17 receitas com exemplo no quadro, incluindo a nova de aplicações (deslocamento, massa, trabalho na mola, valor médio); as 4 questões da 2ª prova resolvidas; simulado de 6 questões com cronômetro de 1h40." },
                { data: "2026-12-19", texto: "Cálculo II · Guia da recuperação final: o ano inteiro em 16 receitas (primitivas, TFC, substituição, partes, frações parciais, área, discos, cascas, parciais, cadeia, gradiente, máx/mín, otimização, integral dupla, regiões e inverter a ordem), cada uma com exemplo resolvido no quadro, exercícios do Praticando, da Lista 3 e da Lista de Integral Dupla com conferência de resposta, plano até a prova, erros comuns e cola." },
                { data: "2026-12-18", texto: "Química Geral · Cola virou mapa mental por módulo, com visual de química: átomo com elétrons girando no centro, regiões como casas da tabela periódica, fórmulas em rótulos de frasco ligadas por ligações químicas. 61 fórmulas (21 do átomo, 17 de ligações, 23 de reações e eletroquímica, incluindo eletrólise e Faraday), cada uma com componentes, cuidado, exemplo e as fórmulas de onde vem e para onde leva." },
                { data: "2026-12-18", texto: "Química Geral · Problemas resolvidos completos: entraram o Estudo Dirigido 1 (18 questões: modelos atômicos, fótons, transições do H, números quânticos, configuração eletrônica, magnetismo, propriedades periódicas) e o Estudo Dirigido 2 (17 questões: Lewis, fórmulas de sais, energia de rede, carga formal, entalpia de ligação, VSEPR, polaridade e forças intermoleculares), com enunciado completo e figuras redesenhadas." },
                { data: "2026-12-14", texto: "Física I · Cola refeita no estilo prancha de engenharia: engrenagem central do módulo, regiões em cartões com aba colorida dos dois lados, ligadas por cabos, e as fórmulas ramificando de cada região. Ao tocar numa fórmula, acendem as ligações com outras fórmulas e abre o pop-up com os componentes. Agora com rolagem para baixo, sem aperto." },
                { data: "2026-12-14", texto: "Física I · Cola virou árvore de fórmulas: cada fórmula liga com as que nascem dela (ex.: energia de rotação + rolamento → energia no rolamento), com as raízes à esquerda e os ramos crescendo para a direita. Passar o mouse ou tocar acende as ligações; o pop-up grande mostra os componentes e os botões Vem de / Leva a para navegar pela árvore." },
                { data: "2026-12-14", texto: "Física I · Cola virou mapa de videogame: cada módulo é uma esteira de fábrica que corre só para o lado, com as fórmulas como fases numeradas (porcas na trilha), placas de região, largada e chegada, minimapa para pular de região e progresso salvo. Tocar numa fase abre um pop-up grande com a fórmula, cada componente explicado, cuidado, exemplo e botões para a fase anterior e a próxima." },
                { data: "2026-12-14", texto: "Física I · Cola refeita como mapa mental, uma prancha de engenharia por módulo: 3 cartões na aba Cola (Módulo 1, 2 e 3), cada um abre uma página com a porca central do módulo e os ramos numerados na ordem de estudo, ligados por setas, com carimbo de prancha. Toque numa fórmula para ver cada termo explicado." },
                { data: "2026-12-14", texto: "Física I · Cola reorganizada em 3 cartões, um por módulo: Módulo 1 (caps. 2 a 4, 12 fórmulas novas), Módulo 2 (caps. 5 a 8) e Módulo 3 (caps. 9 a 11, com centro de massa, conservação do momento, colisão elástica, rotação, momento de inércia, torque, polia, trabalho e potência na rotação, rolamento, rampa, momento angular e conservação de L). Todas com toque para ver cada termo explicado." },
                { data: "2026-12-12", texto: "Física I · Halliday: capítulos 10 (Rotação) e 11 (Rolamento, torque e momento angular) resolvidos em Problemas resolvidos. Cap. 10: exemplos 10.01, 10.02, 10.03, 10.06, 10.07 e 10.08 e problemas 3, 13, 37, 39, 51 e 63. Cap. 11: problemas 1, 7, 9, 11, 19, 31, 43, 47, 49, 51 e 53. Enunciados reescritos com todos os dados e figuras redesenhadas." },
                { data: "2026-12-10", texto: "GAAL: novo Guia da 2ª prova (retas e planos), aberto pela Revisão das provas: kit básico, as 10 receitas que caem (com figuras 3D para girar), a prova resolvida inteira no quadro, 8 exercícios de treino com resposta escondida, quiz e cola." },
                { data: "2026-11-30", texto: "Aula 30/11 (slide 51) em Pilhas: corrosão do ferro numa gota de água, passo a passo (ânodo no meio, cátodo na borda, elétrons pelo metal, Fe²⁺ → Fe³⁺ e a ferrugem na borda), com desenho." },
                { data: "2026-12-07", texto: "Química: Problemas resolvidos em cartões (padrão novo). Primeiro cartão: Estudo Dirigido 3 com as 12 questões, enunciados completos, resolução passo a passo, as estruturas da questão 3 e a pilha Fe/Ag da questão 10 animada." },
                { data: "2026-12-07", texto: "Física I · Módulo 3 com 9 exemplos interativos novos: gangorra do centro de massa, colisão 2D, foguete, rotação com α constante, mesmo torque em aro/disco/esfera, torque na chave de boca, corrida na rampa, momento angular em linha reta e carrossel com a criança andando para o centro." },
                { data: "2026-12-07", texto: "Física I · Módulo 3: aula de 07/12 no site — rolamento como soma de rotação pura e translação pura (animação interativa), K no rolamento pelo teorema dos eixos paralelos, dedução de τ = dℓ/dt, momento angular de sistemas e do corpo rígido (L = I·ω) e conservação I₀ω₀ = I_fω_f com a patinadora interativa." },
                { data: "2026-12-05", texto: "Cálculo II · Módulo 3 no padrão novo: conteúdo das aulas 16 e 17 completo (setinhas interativas, área com integral dupla, exemplos 5 e 7), Problemas resolvidos em cartões (Lista de integral dupla com os 11 exercícios, Praticando das aulas 16 e 17 e a lista do Módulo 2), regiões interativas e sólidos 3D, quiz e cola com cada fórmula explicada." },
                { data: "2026-12-05", texto: "Física I · capítulo 9 completo: exemplos 9.03, 9.07, 9.08 e problemas 3, 5, 13, 19, 23, 34, 41 e 57 resolvidos, cada um com figura interativa (animação e controles)." },
                { data: "2026-12-05", texto: "Física I: Problemas resolvidos virou uma página de cartões, um por atividade do AVA (capítulos 2 a 11, com exemplos, problemas e prazo), cada um abrindo uma página inteiriça na estética do quadro. O treino no estilo da prova virou um cartão extra." },
                { data: "2026-12-04", texto: "Exemplo da aula resolvido: niquelação de 11,74 g com 96,5 A (regra de três carga × massa, Q = 3,86·10⁴ C, Δt = 400 s)." },
                { data: "2026-12-04", texto: "Constante e Lei de Faraday: a regra de três de Millikan × Avogadro (F = 9,6485·10⁴ C/mol), o enunciado da Lei de Faraday e a fórmula m = M·Q/(n·F)." },
                { data: "2026-12-04", texto: "Estequiometria das reações eletroquímicas: elétrons por semi-reação (Na⁺, Cu²⁺, Al³⁺), Q = i·Δt, constante de Faraday (96 500 C), receita de bolo e exemplo resolvido da massa de Cu depositada." },
                { data: "2026-12-04", texto: "Galvanização (niquelação): eletrólise de NiSO₄(aq) com ânodo de Ni(s), semi-reações, soma zero (a corrente só transporta Ni do ânodo para o cátodo) e animação 2D." },
                { data: "2026-12-04", texto: "Refino do cobre: animação da visão dos átomos (slide da professora) — Cu⁰ → Cu²⁺ → Cu⁰ no cátodo, Au/Ag/Pt formando a lama anódica e Fe/Zn/Ni ficando em solução." },
                { data: "2026-12-04", texto: "Eletrólise aquosa · aplicações: refino eletrolítico do cobre (ânodo de cobre impuro perde massa, cátodo de cobre puro ganha, E°red Cu > E°red H₂O, lama anódica) com simulação 2D interativa (passos, corrente, velocidade, impurezas)." },
                { data: "2026-12-04", texto: "Eletrólise: modelo 3D interativo da célula de Downs (6 passos, íons andando, Cl₂ subindo pelo funil, Na líquido indo ao reservatório, botão para tirar o anteparo) e o exemplo da aula da solução aquosa de NaF com tabela de E°red e animação 2D." },
                { data: "2026-12-04", texto: "Eletrólise: aplicações da ígnea, a eletrometalurgia do alumínio: processo Bayer (bauxita → alumina anidra) e processo Hall (alumina em criolita, ânodos de grafite consumidos, semirreações e global com os elétrons igualados), e Downs × Hall lado a lado." },
                { data: "2026-12-04", texto: "Eletrólise: a célula de Downs (eletrometalurgia do sódio) peça por peça: entrada de NaCl, ânodo de carbono e o Cl₂ saindo pelo funil, cátodo de ferro e o sódio líquido recolhido, e o anteparo que impede Na e Cl₂ de se encontrarem." },
                { data: "2026-12-04", texto: "Eletrólise: slide da eletrólise ígnea do NaCl (eletrólito = composto iônico fundido, sem água; ânions vão para o ânodo, cátions para o cátodo; semirreações e global como no slide; o que significa E° = −4 V)." },
                { data: "2026-12-04", texto: "Nova aula 8 · Eletrólise (aula de 04/12): o mapa célula voltaica × eletrolítica (espontânea, ΔG < 0, produz corrente × não espontânea, ΔG > 0, provocada por corrente), o gerador no desenho (traço longo +, traço curto −), a pegadinha dos sinais (ânodo é oxidação sempre: − na pilha, + na eletrólise), eletrólise ígnea do NaCl e aquosa com a ordem de descarga, NaCl e CuSO₄ resolvidos." },
                { data: "2026-11-30", texto: "Aula 30/11 em Pilhas: corrosão do ferro e do cobre pela tabela de potenciais (O₂ em meio neutro e ácido, ferrugem, pátina verde, por que o cobre corrói devagar)." },
                { data: "2026-11-30", texto: "Pilhas: modelo 3D interativo de uma célula da bateria do carro, do começo ao fim (desligada, partida, alternador recarregando, farol aceso, arriada), com elétrons e íons em movimento, carga, voltímetro, densidade do ácido e as reações de cada etapa." },
                { data: "2026-11-30", texto: "Aula 30/11 (slide 46) em Pilhas: bateria de íon-lítio (grafite e LiCoO₂, o Li⁺ que vai e volta, Nox do lítio e do cobalto, a equação global com ⇌, 3,7 V por célula e a comparação com a de chumbo), com desenho." },
                { data: "2026-11-30", texto: "Aula 30/11 (slide 43, 2ª tela) em Pilhas: o Nox dos dois chumbos na equação global da bateria (0 → +2 oxidação, +4 → +2 redução) e por que os dois terminam no PbSO₄." },
                { data: "2026-11-30", texto: "Aula 30/11 (slide 43) em Pilhas: a bateria de automóvel por dentro (placa de PbO₂ e de chumbo esponjoso no ácido sulfúrico), o Nox do chumbo em cada placa, a soma das semirreações, por que o ácido vira água, os 2 V por célula e a recarga, com desenho." },
                { data: "2026-11-30", texto: "Enunciados dos estudos dirigidos e dos exercícios das aulas no formato da folha: texto de abertura, equações e dados centralizados um por linha e cada item (a, b, c…) na sua própria linha, também dentro dos quadros." },
                { data: "2026-11-30", texto: "Estudos Dirigidos 1, 2 e 3: cada questão agora traz o enunciado completo, palavra por palavra, como está na lista (inclusive as quadrículas do ED1 e as estruturas desenhadas do ED3), também dentro dos quadros." },
                { data: "2026-11-30", texto: "Aula 30/11 (slide 34 e quadro) em Pilhas: exercício 10, a pilha de ferro e prata, no método da professora (Nox, semirreações, ânodo e cátodo, sinais, elétrons e ponte salina), com o desenho do quadro e o quadro resolvido." },
                { data: "2026-11-30", texto: "Aula 30/11 em Soluções: dissociação × ionização (slide 4), reações de dupla troca com a tabela de solubilidade e a lista a–c (slides 11 e 13), as unidades de concentração C, 𝓜, % m/m, % m/v, ppm e ppb (slide 15), o Exercício 8 a–c (slide 16) e a diluição da professora (mols iniciais = mols finais, CuSO₄ e a lista do NaOH 14,8 mol/L), tudo com quadros." },
                { data: "2026-11-27", texto: "Aula 27/11 (slide 29, quadro e tabela): como o potencial do zinco (−0,76 V) e do cobre (+0,34 V) são medidos contra o hidrogênio, conta passo a passo, como ler a tabela de potenciais e a tabela completa do slide." },
                { data: "2026-11-27", texto: "Aula 27/11 (slide 28): eletrodo padrão de hidrogênio explicado (o \"nível do mar\" dos potenciais, como é montado, por que vale 0 V e como a tabela de E° foi medida)." },
                { data: "2026-11-27", texto: "Aula 27/11 (slide 26 e quadro): potencial-padrão da célula item por item (por que cátodo − ânodo, condições-padrão, coeficiente não muda o E°) e como somar as semirreações na equação global." },
                { data: "2026-11-27", texto: "Aula 27/11 na aula 7 · Pilhas: força eletromotriz explicada pela cachoeira (por que os elétrons vão sozinhos do Zn para o Cu²⁺), o aviso de que é só uma analogia e o que significa 1 V = 1 J/C." },
                { data: "2026-11-27", texto: "Pilhas: a simulação agora mostra também a barreira porosa (um recipiente só, dividido por uma parede com poros), além da ponte salina, com os íons atravessando; texto explicando as duas formas de separar as semicélulas." },
                { data: "2026-11-23", texto: "Oxirredução: os exemplos reais da aula de eletroquímica de 23/11 (corrosão, combustão nos motores, sensores eletroquímicos e células a combustível) e os custos da corrosão para a indústria (World Corrosion Organization), a definição de oxidação e redução dos slides 6 e 7 e o parafuso enferrujando (4 Fe + 3 O₂ → 2 Fe₂O₃) resolvido no quadro." },
                { data: "2026-11-23", texto: "Soluções: o método da aula de 23/11 para estequiometria de soluções (equação → balanceamento → molaridade → proporção → massa) e o exercício do slide 23 (HCl 0,108 mol/L neutralizando KOH) resolvido no quadro." },
                { data: "2026-11-23", texto: "Módulo 2 (2ª prova): Estudo Dirigido 2 com as 17 questões resolvidas no quadro, com as estruturas de Lewis e as formas desenhadas." },
                { data: "2026-11-23", texto: "Módulo 2: forças intermoleculares (íon-dipolo, ligação de H, dipolo-dipolo, London), gráfico dos hidretos e duelo de pontos de ebulição." },
                { data: "2026-11-23", texto: "Módulo 2: geometria molecular (RPENV) com moléculas em 3D para girar, arranjo × geometria e polaridade." },
                { data: "2026-11-23", texto: "Módulo 2: ligação iônica (octeto, símbolos de Lewis, montador de sais, energia de rede) e ligação covalente (Lewis em 5 passos, carga formal, ressonância, eletronegatividade, ΔH pelas ligações)." },
                { data: "2026-11-13", texto: "Soluções: exercício do slide 8 (completar e balancear 3 neutralizações) resolvido no quadro, um quadro por item com os 7 passos explicados." },
                { data: "2026-11-13", texto: "Soluções: reações de neutralização (ácido + base → água + sal, o que é um sal) com exemplo no quadro." },
                { data: "2026-11-13", texto: "Soluções: bases de Arrhenius (NaOH, Ca(OH)₂ e o caso da amônia NH₃) com exemplo no quadro." },
                { data: "2026-11-13", texto: "Soluções: reações em soluções aquosas, ácidos de Arrhenius (HCl, HNO₃, CH₃COOH; seta simples × seta dupla) com exemplo no quadro." },
                { data: "2026-11-13", texto: "Soluções: slide de soluções aquosas (soluto + solvente = solução, tabela de exemplos com as aquosas em destaque) e exemplo no quadro de quem é soluto e solvente. Alto-forno resolvido no método da professora." },
                { data: "2026-11-13", texto: "Ver no quadro reescrito nos 69 exemplos no jeito de quadro (receita, etapas numeradas, regra de 3 com chave, caixas lado a lado, conclusão em destaque) e novo exercício do slide: reagente limitante com 750 g de NH₃ e 750 g de O₂, no método da professora." },
            { data: "2026-11-09", texto: "Módulo 3 reorganizado e mais enxuto: 8 aulas (Massa e Mol viraram uma só), exercícios dentro da explicação e no máximo uma ferramenta por aula." },
            { data: "2026-11-09", texto: "Módulo 3 ampliado com 4 aulas novas (estequiometria com reagente limitante, pureza e rendimento; soluções e diluição; oxirredução com calculadora de Nox; pilhas e baterias com simulador de célula voltaica) e a aba Estudo Dirigido 3 com as 12 questões da lista resolvidas passo a passo." },
            { data: "2026-11-08", texto: "Módulo 1 completo (1ª prova): matéria, modelos atômicos com o experimento de Rutherford, luz e efeito fotoelétrico, átomo de Bohr, orbitais em 3D e números quânticos, configuração eletrônica com montador, propriedades periódicas com mapa de calor, as 18 questões do Estudo Dirigido 1 resolvidas e treino com questões sorteadas." },
                { data: "2026-11-06", texto: "Criada com a aula de 06/11: equação química interativa, conservação da massa e balanceador, medidas de massa (u e g/mol), cafeína clicável, calculadora de massa molar, o mol e Avogadro, conversor gramas ↔ mol ↔ partículas, exercícios a–d resolvidos, tabela periódica com os 118 elementos, laboratório, quiz, cola e cartas." },
                { data: "2026-11-07", texto: "Novo Laboratório de descobertas: junte átomos da tabela periódica e descubra 325 substâncias reais, com animação no pote, rótulo e ficha (o que é, onde é usado e curiosidade), isômeros, álbum e conquistas." },
                { data: "2026-11-07", texto: "Fichas do laboratório com fórmula molecular e mínima e o arranjo de cada substância: estrutural plana, Lewis com pares isolados, bastão, 3D bola e vareta (com ângulo e comprimento de ligação) e preenchimento; íons e retículos cristalinos 3D para sais, metais (com mar de elétrons) e redes covalentes." }
              ],
              descricao: "Reações químicas e estequiometria do zero: balanceamento, massa molar, mol, conversões, tabela periódica interativa e um laboratório onde você junta átomos e descobre centenas de substâncias."
            }
          ] },
        { id: "calc2", sigla: "Cálculo II", nome: "Cálculo II", ch: 60, icone: "calculo", area: "a", arquivos: [
            {
              titulo: "Oficina de Cálculo II · Integrais e Várias Variáveis",
              tipo: "site",
              caminho: "materias/calc2/oficina-de-calculo-2.html",
              ciclo: "3ª Prova", ate: "2026-12-09",
              atualizacoes: [
                { data: "2026-11-25", texto: "Aula 25/11 (integral iterada) na aula Integral dupla: a explicação da aula, os Exemplos 1a, 1b e 2 resolvidos como no quadro, os dois sólidos em 3D para girar e o Exercício 1 (a, b, c) do Praticando." },
                { data: "2026-11-23", texto: "Oficina organizada pelo cronograma em 3 módulos, um por prova. Novo Módulo 1 (1ª prova) com 9 aulas: primitivas, integral definida e somas de Riemann (com simulador), TFC, substituição, por partes, frações parciais, área entre curvas, volumes por discos (com simulador da fatia) e por cascas." },
                { data: "2026-11-23", texto: "Novo Módulo 3 (3ª prova): integral dupla e Fubini (com modelo 3D), regiões do tipo I e II e inverter a ordem. 36 exemplos novos com Ver no quadro, 37 exercícios novos para treinar (a calculadora agora aceita e, ln, sen e cos) e 15 perguntas novas no quiz." },
                { data: "2026-11-11", texto: "Nova aba Exercícios para treinar: 26 exercícios parecidos com a lista (outros números), com conferência de certo/errado e resolução só quando você pedir. Cada aula termina com o botão que leva para o grupo dela." },
                { data: "2026-11-11", texto: "As 7 aulas reescritas e aprofundadas: menos exemplos, receita no topo, cada variável das fórmulas explicada, roteiro começar → desenvolver → finalizar, modelos 3D giráveis, esboços centralizados e quadro de erros que mais caem." },
                { data: "2026-11-11", texto: "Ver no quadro reescrito em todos os 49 exemplos e nas 24 questões da lista, no jeito de quadro (receita, etapas numeradas, contas curtas, caixas lado a lado), com desenhos: domínios sombreados, curvas de nível, superfícies 3D com máximo, mínimo e sela, árvores da regra da cadeia, vetores gradiente, tanque, cone e caixas. O quadro agora abre em tela cheia." },
            { data: "2026-11-08", texto: "Novo laboratório-jogo Escultor de superfícies: monte f(x, y) com peças, veja a superfície 3D e as curvas de nível, classifique pontos críticos e role a bolinha do gradiente." },
                { data: "2026-10-29", texto: "Criada: funções de várias variáveis, curvas de nível, derivadas parciais, regra da cadeia, gradiente e máximos e mínimos, com a lista resolvida e cartas." },
                { data: "2026-11-04", texto: "Aula de 04/11: ponto crítico de 9 − x² − y², a sela de x² − y², o teste da 2ª derivada com a Hessiana, os exemplos 1 e 2 resolvidos passo a passo e os dois no simulador 3D. Cada exemplo tem gráfico 3D e mapa de nível próprios." },
                { data: "2026-11-04", texto: "Aula de 04/11 (fim): Exemplo 4 da montanha no módulo de gradiente, com os itens a–d resolvidos (sul, noroeste, subida e descida mais íngremes), gráfico 3D e mapa com ∇h." },
                { data: "2026-11-04", texto: "Cola: toque numa caixinha para abrir a explicação de cada termo da fórmula. Lista resolvida: botão Ver resolução no quadro, com a resolução escrita linha por linha." },
                { data: "2026-11-04", texto: "Lista resolvida: cada questão agora mostra o enunciado completo da professora (também na janela do quadro)." },
                { data: "2026-11-04", texto: "Exemplos resolvidos dos módulos: novo botão Ver no quadro, com a resolução escrita linha por linha." },
                { data: "2026-11-07", texto: "Módulos 1 e 2 completos: a grande ideia de z = f(x, y), peso de chapa, domínio com usinagem e tampo, tanque cilíndrico com simulador, vasilha com água (raio √k e Pitágoras), retas de mesmo custo, resumo, pegadinhas e exercícios E1–E10 com gabarito." },
                { data: "2026-11-08", texto: "Módulos 3 e 4 completos: velocímetro e a escada posição → velocidade → aceleração, tabela de regras do Cálculo I, chuveiro de duas torneiras, receita e regra de ouro do congelar, 5 exemplos resolvidos, custo, chapa, costado e tanque (com simulador), pegadinhas, as quatro derivadas segundas, morro, vale e sela, teste do D, a chapa depois da solda e exercícios E1–E10 com gabarito." }
              ],
              descricao: "Funções de várias variáveis do zero, com superfícies 3D, mapas de contorno, gradiente ao vivo, a lista de derivadas parciais e máximos e mínimos resolvida e quiz.",
              data: "2026-10-29",
              tags: ["derivadas parciais", "regra da cadeia", "gradiente", "máximos e mínimos", "curvas de nível", "prova"]
            }
          ] },
        { id: "fis1", sigla: "Física I", nome: "Física I", ch: 60, icone: "fisica", area: "f", arquivos: [
            {
              titulo: "Oficina de Física · Movimento, Força, Energia e Rotação",
              tipo: "site",
              caminho: "materias/fis1/oficina-de-fisica.html",
              ciclo: "2ª Prova", ate: "2026-11-04",
              atualizacoes: [
                { data: "2026-12-04", texto: "Módulo 3 completo para a lista dos capítulos 9, 10 e 11: centro de massa (9-1 e 9-2), colisões em 2D e foguetes (9-8 e 9-9), variáveis da rotação e as 5 equações com α constante, energia de rotação e momento de inércia (tabela e eixos paralelos), torque e τ = Iα (com a receita da polia), rolamento e a corrida na rampa, momento angular e a conservação de L. Cada aula com fórmulas explicadas letra por letra e exemplos resolvidos com quadro." },
                { data: "2026-11-23", texto: "Módulo 3 (cap. 9) com a aula de 23/11: momento linear (p = mv, F = dp/dt, sistema de partículas e centro de massa), colisão e impulso (J = ∫F dt = Δp e a área do gráfico F × t) e os tipos de colisão. 9 exemplos no quadro, calculadoras de impulso e de colisão, problemas, quiz e cola." },
                { data: "2026-11-23", texto: "Discussão da aula nas três aulas do módulo 3: Newton e a 2ª lei com a quantidade de movimento, a mesa de sinuca, a aceleração do centro de massa, o impulso e as zonas de deformação dos carros, e o pêndulo de Newton, mais a conservação do momento como foi no quadro (F = 0 ⇒ J = 0 ⇒ P₀ = Pf)." },
                { data: "2026-11-23", texto: "Exercício da aula resolvido no quadro: carro de 1,5 t a 100 km/h × caminhão de 20 t a 80 km/h, saindo juntos." },
                { data: "2026-11-23", texto: "Fim da aula: o recuo do canhão (P₀ = Pf com tudo parado no início), a explosão no ar com o centro de massa seguindo a parábola, e o boneco equilibrista (centro de massa abaixo do apoio)." },
                { data: "2026-11-23", texto: "Novo Módulo 1 (capítulos 2, 3 e 4) com 14 aulas do zero: unidades, posição, velocidade, aceleração, as 5 equações, queda livre, gráficos, vetores, produtos, movimento 2D, projéteis, circular uniforme e relativo. Simuladores de aceleração constante e de projéteis." },
                { data: "2026-11-23", texto: "Módulo 2 completo até o capítulo 8: entrou o capítulo 7 (energia cinética e trabalho, trabalho do peso e da mola, força variável e potência). Todos os 33 exemplos novos com Ver no quadro e 14 perguntas novas no quiz." },
            { data: "2026-11-08", texto: "Novo laboratório-jogo Oficina de Newton: rampa, máquina de Atwood, mola, puxão e pêndulo com diagrama de corpo livre ao vivo, missões e álbum." },
                { data: "2026-10-28", texto: "Criada com os capítulos 5 e 6 (Força e Movimento I e II)." },
                { data: "2026-10-28", texto: "Incluído o capítulo 8 (Energia Potencial e Conservação da Energia)." },
                { data: "2026-10-28", texto: "Aula de 28/10: conservação geral da energia (formas de energia) e o exemplo de queda com 30 J (K + U)." },
                { data: "2026-10-28", texto: "Aula de 28/10: novo módulo Massa-mola — lei de Hooke (k em N/cm e N/m), ciclo −xm ↔ +xm, simulador de mola, v máx em x0 nas duas passagens, pista em U e PhET." },
                { data: "2026-10-29", texto: "Cartas de revisão (Anki): botão Cartas na oficina, carta surpresa nos módulos de teoria e 35 cartas de Física." },
                { data: "2026-11-03", texto: "Plano inclinado (Fórmula 3.1): desenho do bloco na rampa com P, P∥, P⊥, N e o ângulo θ." },
                { data: "2026-11-03", texto: "Atrito: receita em 7 passos com as fórmulas de cada um (peso, normal, força que faz deslizar, atrito, Newton), tabela de normais e exemplo completo." },
                { data: "2026-11-03", texto: "Arrasto: o que é a força de arrasto (comparada ao atrito) e o que é a velocidade terminal, com a dedução, o que muda a vt e o exemplo do paraquedista." },
                { data: "2026-11-03", texto: "Arrasto: por que igualar D com mg (Newton com a = 0) e nota de notação; o peso agora aparece sempre como P (Fg no Halliday)." },
                { data: "2026-11-04", texto: "Cola: toque numa caixinha para abrir a explicação de cada termo da fórmula. Lista resolvida: botão Ver resolução no quadro, com a resolução escrita linha por linha." },
                { data: "2026-11-04", texto: "Exemplos resolvidos dos módulos: novo botão Ver no quadro, com a resolução escrita linha por linha." }
              ],
              descricao: "Capítulos 5, 6 e 8 do Halliday: leis de Newton, atrito, arrasto, movimento circular, energia potencial e conservação da energia, com simuladores, 22 problemas resolvidos e quiz.",
              data: "2026-10-28",
              tags: ["newton", "atrito", "arrasto", "movimento circular", "energia", "conservação", "halliday"]
            }
          ] },
        { id: "cm2", sigla: "Materiais II", nome: "Ciência dos Materiais II", ch: 30, icone: "materiais", area: "m", arquivos: [
            {
              titulo: "Oficina de Materiais · Cerâmicos e compósitos",
              tipo: "site",
              caminho: "materias/materiais/oficina-de-materiais.html",
              data: "2026-11-10",
              atualizacoes: [
                { data: "2026-11-10", texto: "Oficina criada com a aula de 10/11: materiais cerâmicos (classificação pela aplicação) e compósitos (classificação, fatores de geometria e regra das misturas), com quiz e cola." },
                { data: "2026-11-10", texto: "Matéria de módulo único: as aulas ficam todas num módulo só, sem divisão por prova." }
              ]
            }
          ] },
        { id: "dt2", sigla: "Desenho II", nome: "Desenho Técnico II – DAC", ch: 30, icone: "desenho", area: "d", arquivos: [] },
        { id: "gaal", sigla: "GAAL", nome: "Geometria Analítica e Álgebra Linear", ch: 60, icone: "vetor", area: "a", arquivos: [
            {
              titulo: "Oficina de GAAL",
              tipo: "site",
              caminho: "materias/gaal/oficina-de-gaal.html",
              ciclo: "3ª Prova", ate: "2026-12-04",
              atualizacoes: [
                { data: "2026-12-10", texto: "GAAL: novo Guia da 2ª prova (retas e planos), aberto pela Revisão das provas: kit básico, as 10 receitas que caem (com figuras 3D para girar), a prova resolvida inteira no quadro, 8 exercícios de treino com resposta escondida, quiz e cola." },
                { data: "2026-11-27", texto: "Nova aba Revisão da P3 (perto da Lista resolvida): as 5 ideias da matéria explicadas do zero e as atividades da folha de revisão passo a passo, com quadro. Já entraram a Atividade 1 e a 2a." },
                { data: "2026-11-29", texto: "Nova aba Revisão das provas (1ª, 2ª e 3ª prova): sem matéria, só os métodos de resolver, com palavras-chave do enunciado, passo a passo, erros comuns e como conferir. Início da oficina mais limpo: sem \"Como estudar\" e sem \"Plano de ataque\"; ferramentas: Lista resolvida, Revisão das provas, Quiz e Cola." },
                { data: "2026-11-28", texto: "Revisão da P3 virou um guia em linha do tempo (como reconhecer, o que pede, por onde começar, como desenvolver, erros comuns e como conferir cada tipo de questão) e a Lista resolvida ganhou as 10 questões da lista de Subespaços, base e dimensão, todas com quadro." },
                { data: "2026-11-27", texto: "Aula 27/11 em Base e dimensão: Ex6 (V ou F sobre conjuntos de 20 vetores em P₂₀) e Ex7 (coordenadas de um polinômio numa base de P₂), com quadros." },
                { data: "2026-11-25", texto: "Base e dimensão: novo exercício resolvido, mostrar que {(1, 1, 1), (−1, 1, 0), (1, 0, −1)} é base de ℝ³ (pelo sistema e conferido pelo determinante), com quadro." },
                { data: "2026-11-23", texto: "Oficina organizada pelo cronograma em 3 módulos, um por prova. Novo Módulo 1 (1ª prova) com 7 aulas pelos slides da professora: matrizes, escalonamento, inversa e determinante, sistemas lineares (com discussão de parâmetros), vetores em ℝⁿ, produto escalar e ângulo, produto vetorial e misto." },
                { data: "2026-11-23", texto: "Módulo 3 completo: novas aulas de parábola e elipse, hipérbole e coordenadas e mudança de base (exemplos da aula 11). 33 exemplos novos com Ver no quadro e 14 perguntas novas no quiz." },
                { data: "2026-11-13", texto: "Varredura de todos os módulos: 14 exemplos novos resolvidos passo a passo, cada um com Ver no quadro (norma, paralelismo, escalar e ângulo, produto misto, reta por dois pontos, ponto na reta, pontos alinhados, plano por 3 pontos, vetorial → geral, reta × plano paralela, reta de interseção de dois planos, distâncias ponto–ponto, entre paralelas e reta–plano) e caixas Por quê? explicando de onde vem cada fórmula." },
                { data: "2026-11-13", texto: "Base e dimensão aprofundada: as situações do sistema explicadas (existe? depende de gerar; é única? depende de LI), com exemplo resolvido em P₂, tabela de pivôs, modelo 3D das 4 situações e caixas Por quê? nos teoremas e atalhos." },
                { data: "2026-11-13", texto: "Nova aula Base e dimensão (aula 10): LI e LD, base, coordenadas, dimensão, a receita das variáveis livres e os exemplos 4 a 7 da professora, cada um com Ver no quadro, mais 4 modelos 3D e 5 perguntas no quiz." },
                { data: "2026-11-10", texto: "Ver no quadro reescrito em todos os 19 exemplos e nas 15 questões da lista, no jeito de quadro: receita no topo, etapas numeradas, contas curtas com setas, caixas lado a lado e conclusão em destaque. Entrou o Exemplo 3 (combinação linear) do jeito que a professora resolveu no quadro." },
                { data: "2026-11-10", texto: "Aula de Subespaços reorganizada em 5 partes, com menos exemplos soltos, conteúdo completado (como testar um subespaço, o que 2 ou 3 vetores geram no ℝ³, Xp + Xh como plano transladado) e 6 gráficos 3D no lugar dos links do GeoGebra." },
                { data: "2026-11-10", texto: "Módulo 3 aberto com a aula de Subespaços: combinação linear, espaço gerado, espaço nulo N(A), espaço coluna C(A), solução Xp + Xh e o nó suspenso por barras, com simulador de equilíbrio e 6 perguntas novas no quiz." },
            { data: "2026-11-08", texto: "Novo laboratório-jogo Hangar 3D: retas e planos no espaço com posição relativa, ângulos, distâncias e o desafio dos anéis." },
                { data: "2026-10-28", texto: "Criada: retas, planos, posições relativas, ângulos e distâncias, com a lista 4 resolvida." },
                { data: "2026-10-29", texto: "Cartas de revisão (Anki): botão Cartas na oficina, carta surpresa nos módulos de teoria e 29 cartas de GAAL." },
                { data: "2026-10-30", texto: "Aula de 30/10: plano que contém duas retas (concorrentes: N = v₁ × v₂; paralelas: N = P₂P₁ × v₂), exercício 2 resolvido e calculadora." },
                { data: "2026-11-04", texto: "Cola: toque numa caixinha para abrir a explicação de cada termo da fórmula. Lista resolvida: botão Ver resolução no quadro, com a resolução escrita linha por linha." },
                { data: "2026-11-04", texto: "Lista resolvida: cada questão agora mostra o enunciado completo da professora (também na janela do quadro)." },
                { data: "2026-11-04", texto: "Exemplos resolvidos dos módulos: novo botão Ver no quadro, com a resolução escrita linha por linha." },
                { data: "2026-11-05", texto: "Produtos escalar, vetorial e misto explicados de novo, com exemplos da lista passo a passo (a tabela acende coluna por coluna) e o paralelogramo e a caixa em 3D. Retas paralelas, concorrentes, reversas e coincidentes explicadas com exemplos do dia a dia, em 3D, e um jogo de adivinhar o caso." }
              ],
              descricao: "Retas, planos, posições relativas, ângulos e distâncias do zero, com laboratório 3D, calculadoras, a lista 4 resolvida e quiz.",
              data: "2026-10-28",
              tags: ["retas", "planos", "distâncias", "ângulos", "prova"]
            }
          ] }
      ]
    },
    {
      numero: 3, ch: 300,
      materias: [
        { id: "mg", sigla: "Mec. Geral", nome: "Mecânica Geral", ch: 30, icone: "estrutura", area: "e", arquivos: [] },
        { id: "calc3", sigla: "Cálculo III", nome: "Cálculo III", ch: 60, icone: "calculo", area: "a", arquivos: [] },
        { id: "dt3", sigla: "Desenho III", nome: "Desenho Técnico III – Modelamento", ch: 60, icone: "cubo", area: "d", arquivos: [] },
        { id: "labq", sigla: "Lab. Química", nome: "Laboratório de Química Geral", ch: 30, icone: "quimica", area: "q", arquivos: [] },
        { id: "fis2", sigla: "Física II", nome: "Física II", ch: 60, icone: "onda", area: "f", arquivos: [] },
        { id: "labf1", sigla: "Lab. Física I", nome: "Laboratório de Física I", ch: 30, icone: "fisica", area: "f", arquivos: [] },
        { id: "cm3", sigla: "Materiais III", nome: "Ciência dos Materiais III", ch: 30, icone: "materiais", area: "m", arquivos: [] }
      ]
    },
    {
      numero: 4, ch: 300,
      materias: [
        { id: "metro", sigla: "Metrologia", nome: "Metrologia", ch: 30, icone: "regua", area: "p", arquivos: [] },
        { id: "fis3", sigla: "Física III", nome: "Física III", ch: 30, icone: "eletrica", area: "f", arquivos: [] },
        { id: "ms1", sigla: "Sólidos I", nome: "Mecânica dos Sólidos I", ch: 60, icone: "viga", area: "e", arquivos: [] },
        { id: "adm", sigla: "Administração", nome: "Introdução à Administração", ch: 30, icone: "gestao", area: "h", arquivos: [] },
        { id: "mf", sigla: "Fluidos", nome: "Mecânica dos Fluidos", ch: 60, icone: "fluidos", area: "t", arquivos: [] },
        { id: "labf2", sigla: "Lab. Física II", nome: "Laboratório de Física II", ch: 30, icone: "fisica", area: "f", arquivos: [] },
        { id: "edo", sigla: "EDO", nome: "Equações Diferenciais Ordinárias", ch: 60, icone: "onda", area: "a", arquivos: [] }
      ]
    },
    {
      numero: 5, ch: 300,
      materias: [
        { id: "pf1", sigla: "Fabricação I", nome: "Processos de Fabricação I", ch: 30, icone: "prensa", area: "p", arquivos: [] },
        { id: "ms2", sigla: "Sólidos II", nome: "Mecânica dos Sólidos II", ch: 60, icone: "viga", area: "e", arquivos: [] },
        { id: "pe", sigla: "Estatística", nome: "Probabilidade e Estatística", ch: 30, icone: "estatistica", area: "a", arquivos: [] },
        { id: "shp", sigla: "Hidropneumática", nome: "Sistemas Hidropneumáticos", ch: 60, icone: "manometro", area: "t", arquivos: [] },
        { id: "eletro", sigla: "Eletrotécnica", nome: "Eletrotécnica", ch: 60, icone: "eletrica", area: "c", arquivos: [] },
        { id: "termo", sigla: "Termodinâmica", nome: "Termodinâmica", ch: 60, icone: "termo", area: "t", arquivos: [] }
      ]
    },
    {
      numero: 6, ch: 300,
      materias: [
        { id: "metc", sigla: "Metodologia", nome: "Metodologia Científica e Tecnológica", ch: 30, icone: "pesquisa", area: "h", arquivos: [] },
        { id: "ms3", sigla: "Sólidos III", nome: "Mecânica dos Sólidos III", ch: 60, icone: "viga", area: "e", arquivos: [] },
        { id: "tc", sigla: "Transf. Calor", nome: "Transferência de Calor", ch: 60, icone: "termo", area: "t", arquivos: [] },
        { id: "mne", sigla: "Métodos Num.", nome: "Métodos Numéricos para Engenharia", ch: 45, icone: "malha", area: "a", arquivos: [] },
        { id: "solt", sigla: "Soldagem T.", nome: "Processos de Fabricação III – Soldagem Teórica", ch: 30, icone: "solda", area: "p", arquivos: [] },
        { id: "em", sigla: "Elem. Máquinas", nome: "Elementos de Máquinas", ch: 45, icone: "engrenagem", area: "e", arquivos: [] },
        { id: "usi", sigla: "Usinagem", nome: "Processos de Fabricação II – Usinagem", ch: 30, icone: "usinagem", area: "p", arquivos: [] }
      ]
    },
    {
      numero: 7, ch: 300,
      materias: [
        { id: "etm", sigla: "Ensaios", nome: "Ensaios Tecnológicos de Materiais", ch: 60, icone: "materiais", area: "m", arquivos: [] },
        { id: "mot", sigla: "Motores", nome: "Motores de Combustão", ch: 60, icone: "pistao", area: "t", arquivos: [] },
        { id: "st", sigla: "Sist. Térmicos", nome: "Sistemas Térmicos – Máquinas de Calor e Fluxo", ch: 45, icone: "fluxo", area: "t", arquivos: [] },
        { id: "solp", sigla: "Soldagem P.", nome: "Processos de Fabricação III – Soldagem Prática", ch: 30, icone: "solda", area: "p", arquivos: [] },
        { id: "labu", sigla: "Lab. Usinagem", nome: "Processos de Fabricação IV – Lab. Usinagem", ch: 30, icone: "usinagem", area: "p", arquivos: [] },
        { id: "sust", sigla: "Sustentabilidade", nome: "Sustentabilidade e Tecnologia Ambiental", ch: 30, icone: "folha", area: "h", arquivos: [] },
        { id: "gee", sigla: "Gestão", nome: "Gestão Empresarial e Empreendedorismo", ch: 45, icone: "gestao", area: "h", arquivos: [] }
      ]
    },
    {
      numero: 8, ch: 210,
      materias: [
        { id: "dm", sigla: "Dinâmica", nome: "Dinâmica das Máquinas – Mecanismos e Vibrações", ch: 30, icone: "onda", area: "e", arquivos: [] },
        { id: "pf1e", sigla: "Ferramental I", nome: "Projeto de Ferramental I – Estampos", ch: 60, icone: "prensa", area: "p", arquivos: [] },
        { id: "inst", sigla: "Instrumentação", nome: "Instrumentação Industrial", ch: 30, icone: "manometro", area: "c", arquivos: [] },
        { id: "clp", sigla: "CLP", nome: "CLP – Controlador Lógico Programável", ch: 30, icone: "chip", area: "c", arquivos: [] },
        { id: "tcc1", sigla: "TCC I", nome: "TCC I", ch: 30, icone: "livro", area: "h", arquivos: [] },
        { id: "etica", sigla: "Ética", nome: "Ética, Profissão e Cidadania", ch: 30, icone: "balanca", area: "h", arquivos: [] }
      ]
    },
    {
      numero: 9, ch: 240,
      materias: [
        { id: "gp", sigla: "Projetos", nome: "Gerenciamento de Projetos I", ch: 30, icone: "gestao", area: "h", arquivos: [] },
        { id: "pf2", sigla: "Ferramental II", nome: "Projeto de Ferramental II – Injeção de Termoplásticos", ch: 60, icone: "injecao", area: "p", arquivos: [] },
        { id: "ii", sigla: "Instalações", nome: "Instalações Industriais", ch: 30, icone: "fabrica", area: "t", arquivos: [] },
        { id: "ef", sigla: "Elem. Finitos", nome: "Elementos Finitos", ch: 60, icone: "malha", area: "e", arquivos: [] },
        { id: "eecon", sigla: "Eng. Econômica", nome: "Engenharia Econômica", ch: 30, icone: "moeda", area: "h", arquivos: [] },
        { id: "tcc2", sigla: "TCC II", nome: "TCC II", ch: 30, icone: "livro", area: "h", arquivos: [] }
      ]
    },
    {
      numero: 10, ch: 270,
      materias: [
        { id: "manut", sigla: "Manutenção", nome: "Manutenção Mecânica", ch: 60, icone: "chave", area: "e", arquivos: [] },
        { id: "sq", sigla: "Qualidade", nome: "Sistemas da Qualidade", ch: 30, icone: "selo", area: "h", arquivos: [] },
        { id: "dir", sigla: "Direito", nome: "Direito e Legislação", ch: 30, icone: "balanca", area: "h", arquivos: [] },
        { id: "cnc", sigla: "CNC", nome: "Introdução ao CNC", ch: 30, icone: "usinagem", area: "c", arquivos: [] },
        { id: "esi", sigla: "Eng. Software", nome: "Engenharia de Software para Indústria", ch: 60, icone: "programacao", area: "c", arquivos: [] },
        { id: "rob", sigla: "Robótica", nome: "Introdução à Robótica", ch: 30, icone: "robo", area: "c", arquivos: [] },
        { id: "seg", sigla: "Segurança", nome: "Introdução à Segurança do Trabalho", ch: 30, icone: "capacete", area: "h", arquivos: [] }
      ]
    }
  ],

  /* Projetos complementares: matérias extras, fora dos semestres e da conta de progresso */
  extras: [
    { id: "usin", sigla: "Usinagem", nome: "Usinagem Básica", icone: "usinagem", area: "p", arquivos: [
        {
          titulo: "Oficina de Usinagem · do básico ao avançado",
          tipo: "site",
          caminho: "materias/usinagem/oficina-de-usinagem.html",
          ciclo: "Contínua",
          atualizacoes: [
            { data: "2026-11-08", texto: "Novo laboratório-jogo Chão de fábrica: 5 pedidos reais (torno, furadeira e fresadora) com Vc, avanço, potência, Taylor, rugosidade e custo." },
            { data: "2026-10-29", texto: "Entrou no Faculdade de Bolso: visual das oficinas, cartas de revisão e simulador CNC mais leve (só redesenha quando algo muda)." }
          ],
          descricao: "Furadeira, torno, mandrilhadora e centro de usinagem em 3D, grandezas de corte, força e potência, desgaste, tolerâncias, CNC e código G com simulador, tempos e planejamento de processo.",
          data: "2026-10-29",
          tags: ["usinagem", "torno", "fresamento", "CNC", "código G", "tempo de máquina"]
        }
      ] },
    { id: "ingl", soLogin: true, sigla: "Inglês", nome: "Inglês do zero ao B1", icone: "texto", area: "h", arquivos: [
        {
          titulo: "Oficina de Inglês · do zero ao B1",
          tipo: "site",
          caminho: "materias/ingles/oficina-de-ingles.html",
          ciclo: "Contínua",
          atualizacoes: [
            { data: "2026-11-08", texto: "Novo laboratório-jogo Escritório internacional: 5 situações de trabalho em inglês com peças de palavras, áudio e álbum de 20 expressões." },
            { data: "2026-11-01", texto: "Criada: 24 unidades (A1, A2 e B1) com gramática em português, vocabulário com áudio, frases, exercícios, inglês técnico, pronúncia e nivelamento." },
            { data: "2026-11-01", texto: "Versão 2: visual novo, fases em abas, XP e conquistas, 5 jogos (memória, corrida, forca, fala e ditado), Arcade e a Playlist com músicas, filmes, livros e jogos de cada fase." },
            { data: "2026-11-08", texto: "Sua playlist Ingles do Spotify dentro da oficina: player, as 52 músicas com o que reparar, palavras-chave com áudio, nível de escuta, ligação com a fase da gramática, filtros e marcação de estudadas (+XP). As músicas também aparecem na aba Pop de cada fase." }
          ],
          descricao: "Rota do zero ao B1 em 24 unidades curtas, com áudio, exercícios que corrigem na hora, inglês técnico de caldeiraria e usinagem e as palavras nas cartas de revisão.",
          data: "2026-11-01",
          tags: ["inglês", "english", "vocabulário", "gramática", "B1"]
        }
      ] },
    { id: "arte", soLogin: true, sigla: "Desenho", nome: "Desenho artístico do zero", icone: "pincel", cor: "#C2417A", area: "h", arquivos: [
        {
          titulo: "Oficina de Desenho artístico · do zero ao artista",
          tipo: "site",
          caminho: "materias/arte/oficina-de-desenho.html",
          ciclo: "Contínua",
          atualizacoes: [
            { data: "2026-11-24", texto: "Criada: 42 aulas em 4 trilhas (Papel, Digital, Animação e Artista), sessão de 30 min com cronômetro e versão de 10 min, diário de dias desenhados e 7 ferramentas (luz na esfera, perspectiva, régua de cabeças, rosto anime, cores, valores e flipbook)." }
          ],
          descricao: "Curso completo do primeiro risco no papel até personagens em estilo anime, cenários, pintura digital, animação e portfólio, em sessões de 30 minutos por dia.",
          data: "2026-11-24",
          tags: ["desenho", "anime", "mangá", "perspectiva", "animação", "arte digital"]
        }
      ] }
  ]
};
