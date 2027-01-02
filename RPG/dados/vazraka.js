// Dados de Vazraka Hunarvant (D&D 3.5) para a ficha. Campanha Gliese.
// Números vindos da ficha do app do irmão do Jairo (página de detalhe) e dos itens.
window.VAZRAKA = {
  id: "vazraka",
  nome: "Vazraka Hunarvant",
  pvMax: 78,

  musica: { usos: 12 },               // Música de Bardo por dia (Bardo 10 + Peregrino 2)

  hsm: [
    { id: "lentidao", nome: "Lentidão", org: "item: Escudo", dia: 3, nc: 5 },
    { id: "condicao", nome: "Condição", org: "item: Dedal", dia: 1, nc: 12 },
    { id: "sugestao", nome: "Sugestão", org: "talento", dia: 1, nc: 12 },
    { id: "curar-leves", nome: "Curar Ferimentos Leves", org: "item", dia: 3, nc: 1 }
  ],

  // Magias conhecidas de bardo, por círculo. CD = 10 + círculo + 5 (Carisma).
  magias: [
    [0, ["Canção de Ninar", "Intuir Direção", "Invocar Instrumento", "Mensagem", "Mãos Mágicas", "Som Fantasma"]],
    [1, ["Curar Ferimentos Leves", "Enfeitiçar Pessoa", "Harmonia", "Ânimo Inspirador"]],
    [2, ["Alarme do Portal", "Curar Ferimentos Moderados", "Invisibilidade", "Precisão Tática"]],
    [3, ["Curar Ferimentos Graves", "Hino de Louvor", "Velocidade"]],
    [4, ["Curar Ferimentos Críticos", "Invisibilidade Maior", "Refúgio Seguro de Leomund"]]
  ],

  // Habilidades de Música de Bardo / Peregrino da Canção
  cancoes: [
    ["Inspirar Coragem +2", "Aliados que a ouvem recebem +2 de moral em ataque, dano e salvaguardas contra medo e encantamento."],
    ["Inspirar Competência", "+2 de competência numa perícia de um aliado (ela usa em Usar Instrumento Mágico). Dura enquanto se concentra."],
    ["Inspirar Grandeza", "Até 2 aliados ganham 2 DV extras (d10) e PV temporários, +2 em ataque e +1 em Fortitude."],
    ["Fascinar", "Fascina até várias criaturas a 27 m (CD = teste de Atuação, +20). Ficam paradas ouvindo."],
    ["Sugestão", "Numa criatura já fascinada, faz uma sugestão (CD 16). Não gasta uso extra."],
    ["Música de Proteção", "Protege contra efeitos sônicos e de idioma num raio de 9 m (usa o teste de Atuação)."],
    ["Melodia Ardente", "Aliados a 9 m ganham resistência a fogo 15. Refrão: cone de fogo de 9 m, 6d6 (Reflexos pela metade)."],
    ["Canção de Desfazer", "Abre mão de um uso para causar 1d8 por nível de peregrino a construtos num raio de 9 m."],
    ["Enlevo da Canção", "Enquanto usa música: +2 de CA, +2 em salvaguardas, RD 2/— e Movimentação Livre (nível 10)."],
    ["Combinar Canções", "Ativa duas músicas ao mesmo tempo com uma única ação."]
  ],

  talentos: [
    ["Música de Bardo", "Usa música para efeitos mágicos. Usos por dia = nível de bardo + peregrino (12). O Peregrino da Canção acrescenta refrões a alguns efeitos."],
    ["Conhecimento de Bardo", "Teste especial (nível + Int) para lembrar lendas, itens e lugares famosos."],
    ["Conjuração Melódica", "Usa um teste de Atuação no lugar de Concentração, e conjura magias ou ativa itens enquanto mantém uma música de bardo."],
    ["Foco em Perícia (Atuação)", "+3 em Atuação (já somado ao +20)."],
    ["Canção Duradoura", "As inspirações continuam por +1 minuto depois que o aliado para de ouvir."],
    ["Obter Familiar", "Concede um familiar arcano."],
    ["Familiar Aprimorado", "Permite um familiar de lista especial: é o Marley, o cão teleportador. Dá Prontidão, vínculo empático e compartilhar magias."],
    ["Prontidão", "+2 em Ouvir e Observar (também pelo vínculo com Marley)."]
  ],

  pericias: [
    ["Atuação", 20], ["Conhecimento (Arcano)", 18], ["Concentração", 17], ["Diplomacia", 15], ["Profissão", 14],
    ["Blefar", 11], ["Ouvir", 11], ["Usar Instrumento Mágico", 11], ["Disfarce", 10], ["Ofícios", 10],
    ["Identificar Magia", 10], ["Conhecimento (Arquitetura e Engenharia)", 8], ["Conhecimento (Planos)", 8],
    ["Intimidar", 7], ["Obter Informação", 6], ["Sentir Motivação", 6], ["Conhecimento (Religião)", 5],
    ["Avaliação", 4], ["Cavalgar", 4], ["Conhecimento (Geografia)", 4], ["Conhecimento (História)", 4],
    ["Conhecimento (Nobreza e Realeza)", 4], ["Conhecimento", 3], ["Conhecimento (Local)", 3],
    ["Conhecimento (Masmorras)", 3], ["Conhecimento (Natureza)", 3], ["Falsificação", 3], ["Procurar", 3],
    ["Usar Cordas", 3], ["Observar", 2], ["Cura", 0], ["Sobrevivência", 0],
    ["Esconder-se", -39], ["Prestidigitação", -46], ["Furtividade", -47], ["Acrobacia", -48],
    ["Arte da Fuga", -48], ["Equilíbrio", -48], ["Escalar", -52], ["Saltar", -52], ["Natação", -103]
  ],

  sinergias: [
    "+2 em Disfarce para imitar outra pessoa", "+2 em Procurar por portas secretas",
    "+2 em Sobrevivência em outros planos", "+2 em Usar Instrumento Mágico com pergaminhos",
    "+2 em Avaliação do seu ofício", "+2 em Identificar Magia com pergaminhos"
  ],

  familiar: {
    nome: "Marley",
    txt: "O cão gigante teleportador (Aspã Baršánuga) que acompanha Vazraka, obtido pelo Familiar Aprimorado. Corre à frente e se teletransporta para aguardar o grupo. Concede a ela o talento Prontidão, vínculo empático e o compartilhar magias do familiar."
  },

  itens: {
    "magicos": [
      {
        "id": "armadura",
        "n": "Armadura Parcial Dracônica +1",
        "k": "Armadura",
        "d": "Armadura média de metal dracônico, +1, com a habilidade Devoradora de Magias (absorve magias) e da Presença (+2 de Carisma, o que leva o Carisma dela a 21). Dá o +4 de armadura e o +1 de melhoria na CA."
      },
      {
        "id": "escudo",
        "n": "Escudo de Corpo +1 Animado, da Lentidão",
        "k": "Escudo",
        "d": "Escudo animado (flutua, libera as mãos) +1, com Fortificação Leve (25% de chance de anular golpes críticos e furtivos) e a magia Lentidão 3/dia (NC 5). Dá o +4 de escudo e o +1 de escudo melhoria na CA."
      },
      {
        "id": "anel",
        "n": "Anel de Proteção +2",
        "k": "Item mágico",
        "d": "+2 de deflexão na CA."
      },
      {
        "id": "amuleto",
        "n": "Amuleto da Saúde +4",
        "k": "Item mágico",
        "d": "+4 de Constituição (leva a Con a 14 e sustenta os 78 PV)."
      },
      {
        "id": "biwa",
        "n": "Biwa da Calma",
        "k": "Item",
        "d": "Instrumento de corda. Ao tocar (Atuação CD 15), cria um efeito de Acalmar Emoções num raio de 9 m, mantido enquanto ela toca. É o instrumento principal dela."
      },
      {
        "id": "dedal",
        "n": "Dedal de Condição",
        "k": "Item mágico",
        "d": "Ocupa o espaço das mãos. Concede a habilidade similar à magia Condição 1/dia (NC 12)."
      },
      {
        "id": "buraco",
        "n": "Buraco Portátil",
        "k": "Item",
        "d": "Um buraco dobrável que guarda um grande volume num espaço extradimensional."
      },
      {
        "id": "ladrao",
        "n": "Instrumentos de Ladrão e Canivete Suíço (obra-prima)",
        "k": "Item",
        "d": "Ferramentas de abrir fechaduras e desarmar armadilhas, de qualidade obra-prima."
      }
    ],
    "equip": [
      {
        "id": "banjo",
        "n": "Banjo"
      },
      {
        "id": "bolsa-comp",
        "n": "Bolsa de componentes de magia"
      },
      {
        "id": "escrivaninha",
        "n": "Escrivaninha portátil"
      },
      {
        "id": "ferramentas",
        "n": "Ferramentas de artesão (obra-prima)"
      },
      {
        "id": "sela-exotica",
        "n": "Sela militar exótica"
      },
      {
        "id": "pocao",
        "n": "4 poções de Curar Ferimentos Leves"
      }
    ]
  }
};
