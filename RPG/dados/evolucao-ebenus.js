// Planejador de evolução do Ebenus, do nível 7 ao 20.
// Fontes: Livro do Jogador 2024 em português (Druida, pp. 91–98; Círculo da Terra,
// p. 98; Talentos, cap. 5) e Livro dos Monstros 2024 (Apêndice A: Animais).
window.EVOLUCAO = {
  id: "ebenus",
  nome: "Ebenus",
  ficha: "../fichas/ebenus/index.html",
  nivelAtual: 7,
  // For, Des, Con, Int, Sab, Car
  ab: [10, 12, 14, 12, 19, 11],
  pvAtual: 58,
  caAtual: 14,
  foice: 1, // Foice Lunar: +1 no ataque e na CD de magia enquanto empunhada
  talentosTem: ["curandeiro", "conjurador-belico"],
  // Perícias e salvaguardas com proficiência (para avisar o que repete)
  salvaguardas: ["Int", "Sab"],

  // Tabela do Druida (Livro do Jogador, p. 93)
  tabela: {
    7:  { pb: 3, ws: 3, truques: 3, prep: 11, esp: [4,3,3,1] },
    8:  { pb: 3, ws: 3, truques: 3, prep: 12, esp: [4,3,3,2] },
    9:  { pb: 4, ws: 3, truques: 3, prep: 14, esp: [4,3,3,3,1] },
    10: { pb: 4, ws: 3, truques: 4, prep: 15, esp: [4,3,3,3,2] },
    11: { pb: 4, ws: 3, truques: 4, prep: 16, esp: [4,3,3,3,2,1] },
    12: { pb: 4, ws: 3, truques: 4, prep: 16, esp: [4,3,3,3,2,1] },
    13: { pb: 5, ws: 3, truques: 4, prep: 17, esp: [4,3,3,3,2,1,1] },
    14: { pb: 5, ws: 3, truques: 4, prep: 17, esp: [4,3,3,3,2,1,1] },
    15: { pb: 5, ws: 3, truques: 4, prep: 18, esp: [4,3,3,3,2,1,1,1] },
    16: { pb: 5, ws: 3, truques: 4, prep: 18, esp: [4,3,3,3,2,1,1,1] },
    17: { pb: 6, ws: 4, truques: 4, prep: 19, esp: [4,3,3,3,2,1,1,1,1] },
    18: { pb: 6, ws: 4, truques: 4, prep: 20, esp: [4,3,3,3,3,1,1,1,1] },
    19: { pb: 6, ws: 4, truques: 4, prep: 21, esp: [4,3,3,3,3,2,1,1,1] },
    20: { pb: 6, ws: 4, truques: 4, prep: 22, esp: [4,3,3,3,3,2,2,1,1] }
  },

  // O que chega sozinho em cada nível (características de classe, subclasse e espécie)
  niveis: {
    8: {
      titulo: "Aumento no Valor de Atributo e formas com voo",
      auto: [
        ["Espaço de magia", "Ganha o 2º espaço de 4º círculo (agora 4 · 3 · 3 · 2)."],
        ["Magias preparadas", "Sobe de 11 para 12."],
        ["Forma Selvagem", "Formas conhecidas sobem de 6 para 8, ND máximo vai de 1/2 para 1, e você já pode escolher formas com Deslocamento de Voo. Os PV temporários ao se transformar passam a 8 (igual ao seu nível de Druida)."],
        ["Recuperação Natural", "Continua até 4 círculos no descanso curto (metade do nível, arredondado para cima)."]
      ],
      decisoes: ["pv", "talento", "formas"]
    },
    9: {
      titulo: "Magias de 5º círculo",
      auto: [
        ["Bônus de Proficiência", "Sobe para +4: CD de magia, ataque mágico, perícias e salvaguardas com proficiência sobem 1. O Sopro e o Médico de Combate também melhoram."],
        ["Espaço de magia", "Primeiro espaço de 5º círculo (4 · 3 · 3 · 3 · 1)."],
        ["Magias preparadas", "Sobe de 12 para 14."],
        ["Magias do Círculo da Terra", "Ganha a magia de 5º círculo do terreno escolhido: Polar dá Cone de Frio; Árido, Muralha de Pedra; Temperado, Passo Arbóreo; Tropical, Praga de Insetos. Recuperação Natural passa a 5 círculos."],
        ["Ataque de Sopro", "Usos sobem para 4 (igual ao Bônus de Proficiência) e a CD vai a 14."]
      ],
      decisoes: ["pv", "magias5"]
    },
    10: {
      titulo: "Proteção Natural e um truque novo",
      auto: [
        ["Proteção Natural", "Imune à condição Envenenado e Resistência ao tipo do terreno escolhido no descanso longo: Polar dá Gélido (que você já resiste por ser draconato de prata), Árido dá Ígneo, Temperado dá Elétrico, Tropical dá Venenoso."],
        ["Auxílio da Terra", "Dano e cura sobem para 3d6."],
        ["Truques", "Ganha 1 truque de Druida (o 4º da classe, 5º contando o da Ordem Primal Xamã)."],
        ["Espaço de magia", "Ganha o 2º espaço de 5º círculo. Magias preparadas: 15."]
      ],
      decisoes: ["pv", "truque"]
    },
    11: {
      titulo: "Magias de 6º círculo",
      auto: [
        ["Espaço de magia", "Primeiro espaço de 6º círculo. Magias preparadas: 16."],
        ["Truques mais fortes", "Os truques de dano passam a 3 dados (Criar Chamas e Raio de Gelo: 3d8 + 4 com a Conjuração Poderosa)."],
        ["Ataque de Sopro", "Dano sobe para 3d10."],
        ["Recuperação Natural", "Até 6 círculos no descanso curto, mas nenhum espaço de 6º círculo ou maior."]
      ],
      decisoes: ["pv", "magias6"]
    },
    12: {
      titulo: "Aumento no Valor de Atributo",
      auto: [["Sem novas características", "Espaços e magias preparadas continuam iguais ao nível 11."]],
      decisoes: ["pv", "talento"]
    },
    13: {
      titulo: "Magias de 7º círculo",
      auto: [
        ["Bônus de Proficiência", "Sobe para +5."],
        ["Espaço de magia", "Primeiro espaço de 7º círculo. Magias preparadas: 17."],
        ["Recuperação Natural", "Até 7 círculos no descanso curto."]
      ],
      decisoes: ["pv", "magias7"]
    },
    14: {
      titulo: "Santuário Natural",
      auto: [
        ["Santuário Natural", "Ação Usar Magia, gasta 1 uso de Forma Selvagem: árvores e vinhas espectrais num Cubo de 4,5 m no chão a até 36 m, por 1 minuto. Você e os aliados lá dentro têm Cobertura Parcial, e os aliados ganham a Resistência da sua Proteção Natural. Ação bônus: move o Cubo até 18 m."],
        ["Auxílio da Terra", "Dano e cura sobem para 4d6."]
      ],
      decisoes: ["pv"]
    },
    15: {
      titulo: "Fúria Elemental Aprimorada e magias de 8º círculo",
      auto: [
        ["Fúria Elemental Aprimorada", "Conjuração Poderosa: truques de Druida com alcance de 3 m ou mais passam a ter alcance de 90 m."],
        ["Espaço de magia", "Primeiro espaço de 8º círculo. Magias preparadas: 18."],
        ["Recuperação Natural", "Até 8 círculos no descanso curto."]
      ],
      decisoes: ["pv", "magias8"]
    },
    16: {
      titulo: "Aumento no Valor de Atributo",
      auto: [["Sem novas características", "Espaços e magias preparadas continuam iguais ao nível 15."]],
      decisoes: ["pv", "talento"]
    },
    17: {
      titulo: "Magias de 9º círculo",
      auto: [
        ["Bônus de Proficiência", "Sobe para +6."],
        ["Forma Selvagem", "Usos sobem para 4."],
        ["Espaço de magia", "Primeiro espaço de 9º círculo. Magias preparadas: 19."],
        ["Truques mais fortes", "Os truques de dano passam a 4 dados."],
        ["Ataque de Sopro", "Dano sobe para 4d10."]
      ],
      decisoes: ["pv", "magias9"]
    },
    18: {
      titulo: "Magias Bestiais",
      auto: [
        ["Magias Bestiais", "Em Forma Selvagem você passa a conjurar magias, exceto as que têm componente Material com custo ou que consomem o componente."],
        ["Espaço de magia", "Ganha o 3º espaço de 5º círculo. Magias preparadas: 20."]
      ],
      decisoes: ["pv"]
    },
    19: {
      titulo: "Dádiva Épica",
      auto: [["Espaço de magia", "Ganha o 2º espaço de 6º círculo. Magias preparadas: 21."]],
      decisoes: ["pv", "dadiva"]
    },
    20: {
      titulo: "Arquidruida",
      auto: [
        ["Forma Selvagem Eterna", "Sempre que joga Iniciativa sem usos de Forma Selvagem, recupera 1 uso."],
        ["Natureza Xamânica", "Uma vez por descanso longo, converte usos de Forma Selvagem em um espaço de magia (cada uso vale 2 círculos: 2 usos viram um espaço de 4º)."],
        ["Longevidade", "Envelhece 1 ano a cada 10."],
        ["Espaço de magia", "Ganha o 2º espaço de 7º círculo. Magias preparadas: 22."]
      ],
      decisoes: ["pv"]
    }
  },

  // Talentos que o Ebenus pode pegar nos níveis 8, 12 e 16 (Livro do Jogador, cap. 5).
  // nota: 1 a 5, para o jeito como o Ebenus joga (curador e controlador, concentração, escudo).
  // atr: atributos que o talento pode aumentar (+1), ou "asi" para o Aumento no Valor de Atributo.
  talentos: [
    { id: "asi", nome: "Aumento no Valor de Atributo", cat: "Geral", atr: "asi", nota: 4,
      texto: "Aumente um atributo em 2, ou dois atributos em 1, até no máximo 20. Pode ser pego mais de uma vez.",
      analise: "O caminho simples. Sabedoria 20 sobe a CD para 16 e o ataque para +8 já no nível 8, e o ponto que sobra pode ir para Constituição." },
    { id: "lider", nome: "Líder Inspirador", cat: "Geral", atr: ["Sab", "Car"], nota: 5, req: "Sabedoria ou Carisma 13",
      texto: "+1 em Sabedoria ou Carisma. Ao terminar um descanso curto ou longo, faz uma atuação encorajadora: até seis aliados (você incluso) a até 9 m ganham PV temporários iguais ao seu nível de personagem mais o modificador do atributo aumentado.",
      analise: "Encaixa perfeito no curador do grupo. No nível 8, com Sabedoria 20, são 13 PV temporários para seis pessoas depois de cada descanso, e cresce 1 por nível. Também leva a Sabedoria a 20." },
    { id: "fadas", lista: "magiasFadas", nome: "Tocado Por Fadas", cat: "Geral", atr: ["Int", "Sab", "Car"], nota: 4,
      texto: "+1 em Inteligência, Sabedoria ou Carisma. Passo Nebuloso e uma magia de 1º círculo de Adivinhação ou Encantamento (de qualquer lista) sempre preparadas; cada uma pode ser conjurada 1 vez por descanso longo sem gastar espaço, e também com espaços.",
      analise: "As melhores escolhas para o Ebenus são Comando (sem concentração) e Bênção (uma das melhores magias de apoio, mas ocupa a concentração). Passo Nebuloso grátis só vale se você não estiver no terreno Temperado, que já dá essa magia. Comparado ao Líder Inspirador: este dá mais opções em combate; o Líder dá PV temporários para o grupo todo depois de cada descanso." },
    { id: "resiliente", nome: "Resiliente (Constituição)", cat: "Geral", atr: ["Con"], nota: 4,
      texto: "+1 no atributo escolhido, sem proficiência em salvaguarda, e você ganha proficiência nas salvaguardas dele.",
      analise: "Proficiência em salvaguarda de Constituição, somada à vantagem do Conjurador Bélico, deixa a sua concentração quase impossível de quebrar. Constituição 14 vira 15, então rende mais se a próxima melhoria levar a 16." },
    { id: "sortudo", nome: "Sortudo", cat: "Origem", atr: null, nota: 4,
      texto: "Pontos de Sorte iguais ao Bônus de Proficiência por descanso longo: gaste 1 para ter Vantagem num Teste de D20, ou para impor Desvantagem num ataque contra você.",
      analise: "Talentos de Origem também valem nesses níveis. Não sobe atributo, mas dá 3 a 6 vantagens por dia e salva concentrações e salvaguardas importantes." },
    { id: "vigoroso", nome: "Vigoroso", cat: "Origem", atr: null, nota: 3,
      texto: "PV máximos sobem o dobro do seu nível ao pegar o talento, e mais 2 a cada nível depois.",
      analise: "+16 PV no nível 8, chegando a +40 no 20. Bom para quem fica na linha de frente, mas o Ebenus ganha mais com Sabedoria." },
    { id: "iniciado", nome: "Iniciado em Magia (Clérigo)", cat: "Origem", atr: null, nota: 3,
      texto: "Dois truques e uma magia de 1º círculo de outra lista (Clérigo, Druida ou Mago). A magia fica sempre preparada e pode ser conjurada 1 vez por descanso longo sem espaço.",
      analise: "Pela lista de Clérigo: Bênção e truques como Chama Sagrada. Não sobe atributo." },
    { id: "analitico", nome: "Analítico", cat: "Geral", atr: ["Int", "Sab"], nota: 3, req: "Inteligência ou Sabedoria 13",
      texto: "+1 em Inteligência ou Sabedoria. Especialização em Percepção (ou proficiência em Intuição ou Investigação) e a ação Procurar como ação bônus.",
      analise: "Você já tem Percepção: vira Especialização (+11 no nível 8 com Sabedoria 20). Bom para o batedor do grupo." },
    { id: "telepatico", nome: "Telepático", cat: "Geral", atr: ["Int", "Sab", "Car"], nota: 3,
      texto: "+1 em Inteligência, Sabedoria ou Carisma. Fala telepaticamente com criaturas a até 18 m e tem Detectar Pensamentos sempre preparada (1 vez grátis por descanso longo).",
      analise: "Útil para coordenar o grupo em silêncio e em interrogatórios." },
    { id: "especialista", nome: "Especialista em Perícia", cat: "Geral", atr: ["For", "Des", "Con", "Int", "Sab", "Car"], nota: 3,
      texto: "+1 em qualquer atributo, proficiência numa perícia e Especialização numa perícia que você já tem.",
      analise: "Se a perícia nova for Arcanismo, o Ebenus passa a poder criar itens mágicos (o Livro do Mestre exige proficiência em Arcanismo), inclusive poções melhores com o Kit de Herbalismo." },
    { id: "armaduras", nome: "Especialista em Armaduras Médias", cat: "Geral", atr: ["For", "Des"], nota: 3, req: "Treinamento com Armadura Leve",
      texto: "+1 em Força ou Destreza e treinamento com Armadura Média.",
      analise: "Com Couraça Peitoral (400 PO) a CA vai a 17 com escudo (14 + 1 de Destreza + 2). Hoje é 14. Só compensa junto com a compra da armadura." },
    { id: "sombras", lista: "magiasSombras", nome: "Tocado Pelas Sombras", cat: "Geral", atr: ["Int", "Sab", "Car"], nota: 3,
      texto: "+1 em Inteligência, Sabedoria ou Carisma. Invisibilidade e uma magia de 1º círculo de Ilusão ou Necromancia sempre preparadas, 1 vez grátis cada por descanso longo.",
      analise: "Invisibilidade grátis para fugas e para esconder um aliado." },
    { id: "ritualista", nome: "Conjurador Ritualista", cat: "Geral", atr: ["Int", "Sab", "Car"], nota: 2, req: "Inteligência, Sabedoria ou Carisma 13",
      texto: "+1 em Inteligência, Sabedoria ou Carisma. Magias rituais de 1º círculo (de qualquer lista) sempre preparadas, em número igual ao Bônus de Proficiência, e 1 ritual por descanso longo no tempo normal, sem gastar espaço.",
      analise: "O Druida já conjura os próprios rituais preparados; o ganho é pegar rituais de outras listas, como Alarme e Compreender Idiomas." },
    { id: "adepto", nome: "Adepto Elemental (Gélido)", cat: "Geral", atr: ["Int", "Sab", "Car"], nota: 2,
      texto: "+1 em Inteligência, Sabedoria ou Carisma. Suas magias do tipo escolhido ignoram Resistência, e 1 nos dados de dano vira 2.",
      analise: "Só vale se o Ebenus usar muito Raio de Gelo, Nevasca e Cone de Frio contra inimigos resistentes ao frio." },
    { id: "atirador", nome: "Atirador Arcano", cat: "Geral", atr: ["Int", "Sab", "Car"], nota: 2,
      texto: "+1 em Inteligência, Sabedoria ou Carisma. Ataques mágicos ignoram Cobertura Parcial e de Três Quartos, sem Desvantagem a 1,5 m de inimigos, e +18 m de alcance.",
      analise: "Poucas magias do Ebenus usam jogada de ataque; o forte dele são salvaguardas." },
    { id: "resistente", nome: "Resistente", cat: "Geral", atr: ["Con"], nota: 2,
      texto: "+1 em Constituição, Vantagem nas Salvaguardas Contra Morte e, como ação bônus, gasta um Dado de Vida para se curar.",
      analise: "Defensivo, mas o curador do grupo raramente precisa disso tanto quanto os outros." },
    { id: "velocista", nome: "Velocista", cat: "Geral", atr: ["Des", "Con"], nota: 2, req: "Destreza ou Constituição 13",
      texto: "+1 em Destreza ou Constituição, +3 m de Deslocamento, Correr ignora Terreno Difícil, e Ataques de Oportunidade contra você têm Desvantagem.",
      analise: "Mobilidade boa para quem fica atrás, mas não melhora magias." },
    { id: "telecinetico", nome: "Telecinético", cat: "Geral", atr: ["Int", "Sab", "Car"], nota: 2,
      texto: "+1 em Inteligência, Sabedoria ou Carisma. Mãos Mágicas melhorada e, como ação bônus, empurra uma criatura 1,5 m (salvaguarda de Força).",
      analise: "O empurrão de 1,5 m com ação bônus é fraco perto das opções acima; a Mãos Mágicas melhorada é só utilidade." },
    { id: "escudos", nome: "Mestre em Escudos", cat: "Geral", atr: ["For"], nota: 1, req: "Treinamento com Escudo",
      texto: "+1 em Força. Golpe de Escudo depois de acertar com arma corpo a corpo, e reação para não sofrer dano em salvaguardas de Destreza bem-sucedidas.",
      analise: "Feito para quem luta com arma; o Ebenus luta com magias." },
    { id: "mente", nome: "Mente Aguçada", cat: "Geral", atr: ["Int"], nota: 0, req: "Inteligência 13 (o Ebenus tem 12)", bloqueado: true,
      texto: "+1 em Inteligência, Especialização numa perícia de conhecimento e a ação Analisar como ação bônus.",
      analise: "Ainda não pode: falta 1 ponto de Inteligência." }
  ],

  // Dádivas Épicas do nível 19 (Livro do Jogador, cap. 5). O Druida sugere Viagem Dimensional.
  dadivas: [
    { id: "recordacao", nome: "Dádiva da Recordação de Magia", nota: 5, texto: "+1 em Inteligência, Sabedoria ou Carisma (até 30). Ao conjurar com espaço de 1º a 4º círculo, role 1d4: se tirar o número do círculo, o espaço não é gasto.", analise: "Mais magias por dia para quem cura e controla o tempo todo." },
    { id: "viagem", nome: "Dádiva da Viagem Dimensional", nota: 4, texto: "+1 em um atributo (até 30). Logo depois de Atacar ou Usar Magia, teleporta até 9 m.", analise: "A recomendada pelo livro para o Druida: conjura e sai do alcance." },
    { id: "destino", nome: "Dádiva do Destino", nota: 4, texto: "+1 em um atributo (até 30). Quando você ou alguém a até 18 m passa ou falha num Teste de D20, role 2d4 e some ou subtraia. 1 vez até jogar Iniciativa ou descansar.", analise: "Salva o aliado numa salvaguarda decisiva." },
    { id: "fortitude", nome: "Dádiva da Fortitude", nota: 3, texto: "+1 em um atributo (até 30). +40 PV máximos e, uma vez por turno, cura extra igual ao modificador de Constituição.", analise: "Muita resistência para o fim da campanha." },
    { id: "recuperacao", nome: "Dádiva da Recuperação", nota: 3, texto: "+1 em um atributo (até 30). Ao cair a 0 PV, fica com metade dos PV máximos (1 vez por descanso longo) e tem dez d10 para se curar com ação bônus.", analise: "Seguro de vida pessoal." },
    { id: "resistencia", nome: "Dádiva da Resistência à Energia", nota: 2, texto: "+1 em um atributo (até 30). Resistência a dois tipos de dano (troca no descanso longo) e reação para redirecionar esse dano.", analise: "Bom contra o dragão azul (Elétrico)." },
    { id: "visao", nome: "Dádiva da Visão Verdadeira", nota: 2, texto: "+1 em um atributo (até 30). Visão Verdadeira a 18 m.", analise: "Útil contra ilusões e invisibilidade." },
    { id: "velocidade", nome: "Dádiva da Velocidade", nota: 2, texto: "+1 em um atributo (até 30). Desengajar como ação bônus (que encerra Imobilizado) e +9 m de Deslocamento.", analise: "Mobilidade." },
    { id: "noite", nome: "Dádiva do Espírito da Noite", nota: 2, texto: "+1 em um atributo (até 30). Na penumbra ou escuridão, fica Invisível com ação bônus e tem Resistência a quase todo dano.", analise: "Depende muito do ambiente." },
    { id: "pericia", nome: "Dádiva da Proficiência em Perícia", nota: 1, texto: "+1 em um atributo (até 30). Proficiência em todas as perícias e uma Especialização.", analise: "Fora do foco do Ebenus." },
    { id: "proeza", nome: "Dádiva da Proeza em Combate", nota: 1, texto: "+1 em um atributo (até 30). Uma vez por turno, um ataque que erraria acerta.", analise: "Para quem ataca com armas." },
    { id: "irresistivel", nome: "Dádiva do Ataque Irresistível", nota: 0, texto: "+1 em Força ou Destreza (até 30). Dano físico ignora Resistência e crítico causa dano extra.", analise: "Para combatentes." }
  ],

  // Formas novas no nível 8 (ND até 1, voo liberado), conferidas no Livro dos Monstros.
  // Lembrete da regra 2024: em Forma Selvagem você mantém seus PV e ganha PV temporários
  // iguais ao nível; os PV da fera não importam. Escolha pela utilidade.
  formas: [
    { id: "morcego", nome: "Morcego Gigante", nd: "1/4", tam: "Grande", resumo: "Voo 18 m, visão às cegas 36 m. Mordida +5, 1d6 + 3.", uso: "Batedor voador que enxerga no escuro total. A melhor forma de voo para explorar masmorras." },
    { id: "pteranodonte", nome: "Pteranodonte", nd: "1/4", tam: "Médio", resumo: "Voo 18 m, Sobrevoo. Mordida +4, 1d8 + 2.", uso: "Voo de dia, com Sobrevoo para entrar e sair sem ataque de oportunidade." },
    { id: "lobo-atroz", nome: "Lobo Atroz", nd: "1", tam: "Grande", resumo: "15 m, Táticas de Grupo. Mordida +5, 1d10 + 3; Grande ou menor fica Caído.", uso: "Combate corpo a corpo e montaria para um aliado pequeno." },
    { id: "urso-pardo", nome: "Urso Pardo", nd: "1", tam: "Grande", resumo: "12 m, escalada 9 m. Mordida +5, 1d8 + 3, e Garra +5, 1d4 + 3 que derruba.", uso: "Força e escalada." },
    { id: "aranha-gigante", nome: "Aranha Gigante", nd: "1", tam: "Grande", resumo: "9 m, escalada 9 m, anda em teias. Mordida +5, 1d8 + 3 + 2d6 venenoso. Teia (recarga 5–6): CD 13, Contido.", uso: "Controle: prende inimigos com teia e escala tetos." },
    { id: "falcao-sangue", nome: "Falcão de Sangue", nd: "1/8", tam: "Pequeno", resumo: "Voo 18 m, Percepção +6, Táticas de Grupo.", uso: "Vigia aéreo pequeno e discreto." }
  ],
  formasNota: "Outras feras de ND até 1 no Livro dos Monstros: Leão, Tigre, Hiena Gigante, Sapo Gigante, Javali, Cabra Gigante, Texugo Gigante, Lagarto Gigante, Cobra Constritora. A Águia Gigante e o Abutre Gigante não servem: no livro novo eles são Celestial e Monstruosidade, não Fera.",

  truquesNovos: [
    { nome: "Orientação", nota: 5, txt: "+1d4 num teste de atributo de um aliado (concentração). Ótimo fora de combate." },
    { nome: "Resistência", nota: 4, txt: "+1d4 numa salvaguarda de um aliado (concentração)." },
    { nome: "Acudir os Moribundos", nota: 4, txt: "Estabiliza um aliado caído a distância e recupera 1 PV, sem gastar espaço." },
    { nome: "Chicote de Espinhos", nota: 3, txt: "Ataque mágico que puxa o alvo 3 m. Soma a Sabedoria pela Conjuração Poderosa." },
    { nome: "Trovão", nota: 3, txt: "Dano Trovejante em volta de você; bom quando cercado." },
    { nome: "Rajada de Veneno", nota: 2, txt: "Dano Venenoso alto, mas muitos inimigos resistem." },
    { nome: "Mensagem", nota: 2, txt: "Conversa sussurrada a distância." },
    { nome: "Elementalismo", nota: 2, txt: "Pequenos efeitos dos elementos (utilidade)." },
    { nome: "Reparar", nota: 1, txt: "Conserta objetos quebrados." }
  ],

  // Magias novas por círculo (lista de Druida, Livro do Jogador pp. 95–96).
  magias: {
    5: [
      ["Curar Ferimentos em Massa", 5, "Até seis criaturas numa Esfera de 9 m recuperam 5d8 + Sabedoria."],
      ["Restauração Maior", 4, "Remove exaustão, encantamento, petrificação, maldição ou redução de atributo. M: pó de diamante de 100 PO, consumido."],
      ["Muralha de Pedra", 4, "Muralha de pedra maciça (concentração); cria abrigos, pontes e prende inimigos."],
      ["Reencarnar", 3, "Devolve a vida num corpo novo de espécie aleatória. M: óleos de 1.000 PO, consumidos."],
      ["Comunhão com a Natureza", 3, "Conhecimento sobre o terreno em volta (ritual de exploração)."],
      ["Passo Arbóreo", 3, "Viaja de árvore em árvore (concentração)."],
      ["Praga de Insetos", 3, "Nuvem de gafanhotos que causa dano contínuo (concentração)."],
      ["Contágio", 2, "Doença que enfraquece um alvo ao longo de turnos."],
      ["Vidência", 2, "Espiona uma criatura a distância. M: foco de 1.000 PO, não consumido."],
      ["Despertar", 2, "Dá inteligência a uma fera ou planta. M: ágata de 1.000 PO, consumida."],
      ["Âncora Planar", 1, "Prende um ser de outro plano a seu serviço. M: joia de 1.000 PO, consumida."],
      ["Missão", 2, "Impõe uma ordem mágica a uma criatura."],
      ["Cúpula Antivida", 2, "Barreira que impede criaturas vivas de passar (concentração)."],
      ["Invocar Elemental", 3, "Espírito elemental intangível que prende e causa 8d8 (concentração)."]
    ],
    6: [
      ["Cura Completa", 5, "Uma criatura recupera 70 PV e deixa de estar Cega, Envenenada e Surda."],
      ["Transporte via Plantas", 4, "O grupo viaja de uma planta grande a outra, a qualquer distância no mesmo plano."],
      ["Muralha de Espinhos", 4, "Muralha que fere quem atravessa (concentração)."],
      ["Raio Solar", 3, "Linha de luz radiante que cega (concentração)."],
      ["Banquete de Heróis", 3, "Banquete que dá PV extras e imunidades por 24 h. M: tigela de 1.000 PO, consumida."],
      ["Caminhar no Vento", 3, "O grupo vira nuvem e viaja voando muito rápido."],
      ["Encontrar o Caminho", 2, "Sabe a rota até um lugar (concentração, até 1 dia). M: ferramentas de adivinhação de 100 PO."],
      ["Mover Terra", 2, "Remodela o terreno (concentração)."],
      ["De Carne para Pedra", 2, "Petrifica um alvo aos poucos (concentração)."],
      ["Invocar Feérico", 3, "Espírito feérico que ataca com dano psíquico e amedronta (concentração)."]
    ],
    7: [
      ["Regeneração", 5, "Cura 4d8 + 15 e mais 1 PV por rodada durante 1 hora; regenera membros."],
      ["Tempestade de Fogo", 4, "Grande área de fogo que você molda."],
      ["Transição Planar", 4, "Leva o grupo a outro plano. M: haste bifurcada de 250 PO."],
      ["Inverter a Gravidade", 3, "Lança tudo numa área para o alto (concentração)."],
      ["Miragem Arcana", 2, "Ilusão de terreno enorme e convincente."],
      ["Símbolo", 2, "Glifo com efeito poderoso. M: pó de diamante de 1.000 PO, consumido."]
    ],
    8: [
      ["Formas Animais", 4, "Transforma o grupo inteiro em feras por até 24 horas."],
      ["Explosão Solar", 4, "Explosão radiante enorme que cega."],
      ["Controlar o Clima", 3, "Muda o clima numa região (concentração)."],
      ["Antipatia/Simpatia", 3, "Atrai ou repele criaturas de um lugar."],
      ["Terremoto", 3, "Tremor destruidor numa área (concentração)."],
      ["Tsunami", 3, "Muralha de água gigante (concentração)."],
      ["Nuvem Incendiária", 3, "Nuvem de brasas móvel (concentração)."],
      ["Suplício", 2, "Enfraquece a mente de um alvo."]
    ],
    9: [
      ["Sexto Sentido", 5, "Por 8 horas o alvo vê o futuro imediato: vantagem e ataques contra ele com desvantagem."],
      ["Metamorfose", 4, "Você se transforma em quase qualquer criatura (concentração). M: argola de jade de 1.500 PO, não consumida."],
      ["Ressurreição Verdadeira", 4, "Traz de volta quem morreu há até 200 anos. M: diamantes de 25.000 PO, consumidos."],
      ["Tempestade da Vingança", 3, "Tempestade enorme que piora a cada rodada (concentração)."]
    ]
  },

  // Magias de 1º círculo que os talentos Tocado Por Fadas (Encantamento ou Adivinhação) e
  // Tocado Pelas Sombras (Ilusão ou Necromancia) deixam escolher, de qualquer lista (Livro do Jogador, cap. 7).
  magiasFadas: [{"nome": "Bênção", "escola": "Encantamento", "listas": "Clérigo, Paladino", "nota": 5, "txt": "Até 3 criaturas somam 1d4 em ataques e salvaguardas por 1 minuto. Concentração: concorre com Aura de Vitalidade e Convocar Elemental.", "ja": false}, {"nome": "Comando", "escola": "Encantamento", "listas": "Bardo, Clérigo, Paladino", "nota": 5, "txt": "Uma palavra (Abaixar, Aproxime-se, Fuja, Largue, Pare): salvaguarda de Sabedoria ou o alvo obedece no próximo turno. Sem concentração.", "ja": false}, {"nome": "Perdição", "escola": "Encantamento", "listas": "Bardo, Bruxo, Clérigo", "nota": 4, "txt": "Até 3 criaturas, salvaguarda de Carisma: subtraem 1d4 de ataques e salvaguardas. Concentração.", "ja": false}, {"nome": "Sussurros Dissonantes", "escola": "Encantamento", "listas": "Bardo", "nota": 4, "txt": "3d6 psíquico e o alvo gasta a reação fugindo de você (salvaguarda de Sabedoria). Sem concentração.", "ja": false}, {"nome": "Compreender Idiomas", "escola": "Adivinhação", "listas": "Bardo, Bruxo, Feiticeiro, Mago", "nota": 3, "txt": "Entende qualquer idioma falado ou escrito por 1 hora. Ritual.", "ja": false}, {"nome": "Detectar o Bem e o Mal", "escola": "Adivinhação", "listas": "Clérigo, Paladino", "nota": 3, "txt": "Sente mortos-vivos, ínferos, feéricos e outros a até 9 m. Útil na tumba necrótica. Concentração.", "ja": false}, {"nome": "Gargalhada Nefasta de Tasha", "escola": "Encantamento", "listas": "Bardo, Bruxo, Mago", "nota": 3, "txt": "Alvo fica Caído e Incapacitado (salvaguarda de Sabedoria, repete ao sofrer dano). Concentração.", "ja": false}, {"nome": "Heroísmo", "escola": "Encantamento", "listas": "Bardo, Paladino", "nota": 3, "txt": "Imune a Amedrontado e PV temporários iguais ao seu modificador (5) no início de cada turno do alvo. Concentração.", "ja": false}, {"nome": "Identificar", "escola": "Adivinhação", "listas": "Bardo, Mago", "nota": 3, "txt": "Descobre as propriedades e cargas de um item mágico. Ritual.", "ja": false}, {"nome": "Sono", "escola": "Encantamento", "listas": "Bardo, Feiticeiro, Mago", "nota": 2, "txt": "Deixa criaturas Inconscientes numa área (salvaguarda de Sabedoria). Concentração.", "ja": true}, {"nome": "Danação", "escola": "Encantamento", "listas": "Bruxo", "nota": 1, "txt": "+1d6 necrótico quando você acerta com ataque e desvantagem num tipo de teste. Feita para quem ataca muito.", "ja": false}, {"nome": "Duelo Compelido", "escola": "Encantamento", "listas": "Paladino", "nota": 1, "txt": "Força um inimigo a lutar só com você. Feita para linha de frente.", "ja": false}, {"nome": "Marca do Predador", "escola": "Adivinhação", "listas": "Guardião", "nota": 1, "txt": "Dano extra com ataques de arma.", "ja": false}, {"nome": "Amizade Animal", "escola": "Encantamento", "listas": "Bardo, Druida, Guardião", "nota": 0, "txt": "Você já pode preparar esta magia como Druida; pelo talento, o ganho é só ela ficar sempre preparada e 1 conjuração grátis por dia.", "ja": true}, {"nome": "Detectar Magia", "escola": "Adivinhação", "listas": "Bardo, Bruxo, Clérigo, Druida, Feiticeiro, Guardião, Mago, Paladino", "nota": 0, "txt": "Você já pode preparar esta magia como Druida; pelo talento, o ganho é só ela ficar sempre preparada e 1 conjuração grátis por dia.", "ja": true}, {"nome": "Detectar Veneno e Doença", "escola": "Adivinhação", "listas": "Clérigo, Druida, Guardião, Paladino", "nota": 0, "txt": "Você já pode preparar esta magia como Druida; pelo talento, o ganho é só ela ficar sempre preparada e 1 conjuração grátis por dia.", "ja": true}, {"nome": "Enfeitiçar Pessoa", "escola": "Encantamento", "listas": "Bardo, Bruxo, Druida, Feiticeiro, Mago", "nota": 0, "txt": "Você já pode preparar esta magia como Druida; pelo talento, o ganho é só ela ficar sempre preparada e 1 conjuração grátis por dia.", "ja": true}, {"nome": "Falar com Animais", "escola": "Adivinhação", "listas": "Bardo, Bruxo, Druida, Guardião", "nota": 0, "txt": "Você já pode preparar esta magia como Druida; pelo talento, o ganho é só ela ficar sempre preparada e 1 conjuração grátis por dia.", "ja": true}],
  magiasSombras: [{"nome": "Infligir Ferimentos", "escola": "Necromancia", "listas": "Clérigo", "nota": 3, "txt": "Toque: 2d10 necrótico, metade se passar na salvaguarda de Constituição.", "ja": false}, {"nome": "Leque Cromático", "escola": "Ilusão", "listas": "Bardo, Feiticeiro, Mago", "nota": 3, "txt": "Cone de 4,5 m: quem falhar na salvaguarda de Constituição fica Cego até o fim do seu próximo turno.", "ja": false}, {"nome": "Vitalidade Vazia", "escola": "Necromancia", "listas": "Feiticeiro, Mago", "nota": 3, "txt": "Você ganha 2d4 + 4 PV temporários (+5 por círculo acima do 1º). Sem concentração.", "ja": false}, {"nome": "Disfarçar-se", "escola": "Ilusão", "listas": "Bardo, Feiticeiro, Mago", "nota": 2, "txt": "Muda a sua aparência por 1 hora.", "ja": false}, {"nome": "Imagem Silenciosa", "escola": "Ilusão", "listas": "Bardo, Feiticeiro, Mago", "nota": 2, "txt": "Ilusão visual de até um cubo de 4,5 m. Concentração.", "ja": false}, {"nome": "Destruição Colérica", "escola": "Necromancia", "listas": "Paladino", "nota": 1, "txt": "Dano extra num ataque de arma e amedronta. Feita para paladino.", "ja": false}, {"nome": "Escrita Ilusória", "escola": "Ilusão", "listas": "Bardo, Bruxo, Mago", "nota": 1, "txt": "Mensagem escrita que só quem você escolher lê. Ritual.", "ja": false}, {"nome": "Raio Nauseante", "escola": "Necromancia", "listas": "Feiticeiro, Mago", "nota": 0, "txt": "Você já pode preparar esta magia como Druida; pelo talento, o ganho é só ela ficar sempre preparada e 1 conjuração grátis por dia.", "ja": true}],

  // Caminho sugerido (pode ser trocado na página)
  sugestao: {
    8: { pv: "media", talento: "lider", atr: ["Sab"], formas: ["morcego", "aranha-gigante"] },
    9: { pv: "media", magias5: ["Curar Ferimentos em Massa", "Restauração Maior", "Muralha de Pedra"] },
    10: { pv: "media", truque: "Orientação" },
    11: { pv: "media", magias6: ["Cura Completa", "Transporte via Plantas"] },
    12: { pv: "media", talento: "resiliente", atr: ["Con"] },
    13: { pv: "media", magias7: ["Regeneração", "Transição Planar"] },
    14: { pv: "media" },
    15: { pv: "media", magias8: ["Formas Animais"] },
    16: { pv: "media", talento: "asi", atr: ["Con", "Des"] },
    17: { pv: "media", magias9: ["Sexto Sentido"] },
    18: { pv: "media" },
    19: { pv: "media", dadiva: "recordacao", atr: ["Sab"] },
    20: { pv: "media" }
  }
};
