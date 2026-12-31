// Catálogo de compras: itens mágicos do Livro do Mestre 2024 (cap. 7) e
// equipamento do Livro do Jogador 2024 (cap. 6), com análise para o Ebenus.
// Preço de item mágico pela tabela Raridade e Valor (Livro do Mestre, capítulo de itens mágicos):
// Comum 100 PO, Incomum 400, Raro 4.000, Muito raro 40.000, Lendário 200.000.
// Consumíveis (menos pergaminhos) valem metade. Item feito sobre arma ou armadura
// soma o preço dela. O mestre decide se o item está à venda.
window.CATALOGO = {
  personagem: "Ebenus",
  ouro: 100,
  sintonizados: ["Foice Lunar", "Pérola do Poder", "Chifre do Tarrasque"],
  precos: { "Comum": 100, "Incomum": 400, "Raro": 4000, "Muito raro": 40000, "Lendário": 200000 },
  // [nome, raridade, categoria, sintonização, efeito, nota (0–5), por que para o Ebenus, extras]
  itens: [
    // ----- Defesa -----
    ["Escudo +1", "Incomum", "Defesa", "", "+1 na CA além do bônus normal do escudo. Também existe +2 (raro) e +3 (muito raro).", 5, "Não ocupa sintonização, e o Ebenus já usa escudo: CA 14 vira 15. O melhor primeiro item.", { base: 10, var: [["Escudo +2", "Raro"], ["Escudo +3", "Muito raro"]] }],
    ["Armadura +1 (Couro Batido)", "Raro", "Defesa", "", "+1 na CA. Também existe +2 (muito rara) e +3 (lendária).", 4, "Sem sintonização. Com Couro Batido, a CA chega a 16 (17 com Escudo +1).", { base: 45 }],
    ["Escudo Sentinela", "Incomum", "Defesa", "", "Vantagem em Iniciativa e em Sabedoria (Percepção) enquanto empunhado.", 4, "Sem sintonização. Agir antes no combate é ótimo para quem cura e controla.", { base: 10 }],
    ["Manto de Proteção", "Incomum", "Defesa", "Sim", "+1 na CA e em todas as salvaguardas.", 4, "Barato e forte, mas pede sintonização (você teria que largar um dos três itens atuais)." ],
    ["Pedra da Boa Sorte", "Incomum", "Defesa", "Sim", "+1 em testes de atributo e salvaguardas.", 3, "Bom, mas concorre pela sintonização com o Manto de Proteção." ],
    ["Anel de Proteção", "Raro", "Defesa", "Sim", "+1 na CA e em todas as salvaguardas.", 3, "Igual ao Manto de Proteção, só que dez vezes mais caro." ],
    ["Broche Égide", "Incomum", "Defesa", "Sim", "Resistência a dano Energético e imunidade a Mísseis Mágicos.", 2, "Nichado." ],
    ["Capa Deslocadora", "Raro", "Defesa", "Sim", "Ataques contra você têm Desvantagem (para até o início do seu turno depois de você sofrer dano).", 3, "Muito forte para não ser atingido, mas exige sintonização." ],
    ["Anel da Evasão", "Raro", "Defesa", "Sim", "3 cargas: ao falhar numa salvaguarda de Destreza, gaste 1 com a reação para passar.", 2, "Útil contra sopros de dragão." ],
    ["Anel da Resistência", "Raro", "Defesa", "", "Resistência a um tipo de dano (a pedra define qual).", 3, "Sem sintonização. O de Elétrico seria ótimo contra o rei dragão azul." ],
    ["Escudo Animado", "Muito raro", "Defesa", "Sim", "Com ação bônus, o escudo flutua e te protege sozinho por 1 minuto, deixando as mãos livres.", 2, "O Conjurador Bélico já resolve gestos com escudo na mão." , { base: 10 }],
    ["Periapto da Proteção contra Veneno", "Raro", "Defesa", "Sim", "Imunidade a dano Venenoso e à condição Envenenado.", 1, "A Proteção Natural do nível 10 já dá imunidade a Envenenado." ],
    // ----- Magia -----
    ["Cajado das Matas", "Raro", "Magia", "Druida", "6 cargas. Bastão mágico +2, +2 no ataque mágico; conjura Amizade Animal, Falar com Animais, Pele-casca, Passo sem Rastro, Muralha de Espinhos e outras; pode virar uma árvore.", 4, "Feito para druida. Mais magias por dia e +2 no ataque; trocaria a Foice Lunar como foco." ],
    ["Cajado da Cura", "Raro", "Magia", "Bardo, clérigo ou druida", "10 cargas (recupera 1d6 + 4 por dia). Curar Ferimentos (1 carga por círculo, até 4º), Restauração Menor (2) e Curar Ferimentos em Massa (5).", 5, "O sonho do curador: cura sem gastar espaços, quase todo dia." ],
    ["Colar de Contas de Oração", "Raro", "Magia", "Clérigo, druida ou paladino", "1d4 + 2 contas; cada uma conjura uma magia de apoio (como Bênção ou Curar Ferimentos) com ação bônus, 1 vez por dia.", 4, "Apoio extra com ação bônus." ],
    ["Varinha do Mago de Guerra +1", "Incomum", "Magia", "Conjurador", "+1 nas jogadas de ataque mágico e ignora Cobertura Parcial. Existe +2 (rara) e +3 (muito rara).", 2, "O Ebenus usa mais salvaguardas que ataques mágicos.", { var: [["Varinha do Mago de Guerra +2", "Raro"], ["Varinha do Mago de Guerra +3", "Muito raro"]] }],
    ["Anel Porta-Magia", "Raro", "Magia", "Sim", "Guarda até 5 círculos de magias para conjurar depois (as suas ou de aliados).", 4, "Guarda Curar Ferimentos ou Passo Nebuloso para emergências." ],
    ["Cajado do Enxame de Insetos", "Raro", "Magia", "Sim (druida pode)", "10 cargas. Nuvem de insetos que escurece a área e conjura Praga de Insetos e Inseto Gigante.", 2, "Controle de área." ],
    ["Cajado do Definhamento", "Raro", "Magia", "Sim", "3 cargas. Ao acertar como bastão, +2d10 de dano Necrótico.", 1, "Feito para ataques com arma." ],
    ["Manto da Natureza", "Incomum", "Magia", "Druida ou guardião", "Serve de foco druídico; esconde-se com ação bônus em área parcialmente obscurecida.", 2, "Furtividade. Exige sintonização." ],
    ["Rubi do Conjurador de Guerra", "Comum", "Magia", "Conjurador", "Uma arma simples ou marcial vira foco de conjuração.", 1, "A Foice Lunar já é foco." ],
    ["Pedra de Ioun da Intuição", "Muito raro", "Magia", "Sim", "Sabedoria +2, até no máximo 20.", 1, "Com o Líder Inspirador no nível 8 a Sabedoria já chega a 20." ],
    ["Pedra de Ioun da Percepção", "Raro", "Magia", "Sim", "Vantagem em Iniciativa e em Sabedoria (Percepção).", 2, "O Escudo Sentinela faz o mesmo sem sintonização." ],
    ["Tomo da Compreensão", "Muito raro", "Magia", "", "Depois de 48 horas de estudo, Sabedoria +2, até 30.", 4, "Sem sintonização e permanente: passa do limite de 20." ],
    ["Manual da Saúde Corporal", "Muito raro", "Magia", "", "Depois de 48 horas de estudo, Constituição +2, até 30.", 3, "PV e concentração para sempre." ],
    // ----- Saúde -----
    ["Periapto da Cicatrização", "Incomum", "Saúde", "Sim", "Salvaguarda Contra Morte de 9 ou menos vira 10, e Dados de Vida curam o dobro.", 3, "Bom para todo o grupo; no Ebenus, dobra a cura dos Dados de Vida no descanso curto." ],
    ["Periapto da Saúde", "Incomum", "Saúde", "Sim", "Ação mágica: recupera 2d4 + 2 PV.", 1, "Pouco perto das magias de cura." ],
    ["Amuleto da Saúde", "Raro", "Saúde", "Sim", "Constituição passa a 19.", 3, "Con 14 → 19: +14 PV no nível 7 (2 a mais por nível) e concentração bem melhor." ],
    ["Anel da Regeneração", "Muito raro", "Saúde", "Sim", "Recupera 1d6 PV a cada 10 minutos e regenera membros perdidos.", 2, "Fora de combate." ],
    // ----- Movimento -----
    ["Botas das Terras Glaciais", "Incomum", "Movimento", "Sim", "Resistência a Gélido, aguenta frio extremo e ignora terreno difícil de gelo e neve.", 1, "O Ebenus já resiste a Gélido por ser draconato de prata." ],
    ["Botas Aladas", "Incomum", "Movimento", "Sim", "4 cargas: ação mágica para voar 9 m por 1 hora.", 2, "O Voo Dracônico e as formas voadoras do nível 8 cobrem boa parte disso." ],
    ["Capa Alada", "Raro", "Movimento", "Sim", "Asas com voo de 18 m por até 1 hora.", 2, "Idem." ],
    ["Vassoura Voadora", "Incomum", "Movimento", "Sim", "Montaria voadora a 15 m, carrega até 200 kg.", 2, "Pode levar um aliado." ],
    ["Anel da Livre Movimentação", "Raro", "Movimento", "Sim", "Ignora terreno difícil e não pode ficar Contido, Paralisado ou ter o deslocamento reduzido por magia.", 3, "Proteção contra controle." ],
    ["Sandálias da Escalada de Aranha", "Incomum", "Movimento", "Sim", "Escala paredes e tetos com as mãos livres.", 1, "As formas de aranha fazem isso." ],
    ["Colar da Adaptabilidade", "Incomum", "Movimento", "Sim", "Respira em qualquer ambiente e tem Vantagem contra Envenenado.", 2, "Gases e água." ],
    // ----- Utilidade -----
    ["Bolsa Cabe-Tudo", "Incomum", "Utilidade", "", "Guarda até 250 kg (2 m³) e pesa sempre 2,5 kg.", 4, "Sem sintonização. Resolve o tesouro e os suprimentos do grupo." ],
    ["Mochila Prestativa de Heward", "Raro", "Utilidade", "", "Três bolsos extradimensionais; o item que você procura fica sempre por cima.", 2, "A Bolsa Cabe-Tudo é bem mais barata." ],
    ["Garrafa da Água Infinita", "Incomum", "Utilidade", "", "Água sem fim, em jato ou fonte.", 1, "Criar ou Destruir Água já faz isso." ],
    ["Elmo da Telepatia", "Incomum", "Utilidade", "Sim", "Telepatia a 9 m; Detectar Pensamentos ou Sugestão 1 vez por dia.", 2, "Social e investigação." ],
    ["Gema da Visão", "Raro", "Utilidade", "Sim", "3 cargas: Visão Verdadeira a 36 m por 10 minutos.", 2, "Contra ilusões e invisíveis." ],
    ["Anel de Influenciar Animais", "Raro", "Utilidade", "", "3 cargas: Amizade Animal, Medo (feras) ou Falar com Animais.", 1, "Você já faz isso com magias." ],
    ["Capa do Povo Élfico", "Incomum", "Utilidade", "Sim", "Vantagem em Furtividade, e quem tenta te perceber tem Desvantagem.", 2, "Para o batedor." ],
    ["Manto do Morcego", "Raro", "Utilidade", "Sim", "Vantagem em Furtividade e voo de 12 m na penumbra ou escuridão.", 2, "Masmorras escuras." ],
    // ----- Consumíveis -----
    ["Poção de Cura Maior", "Incomum", "Consumível", "", "Ação bônus: cura 4d4 + 4.", 3, "Reserva para quando os espaços acabarem.", { cons: true }],
    ["Poção de Cura Superior", "Raro", "Consumível", "", "Ação bônus: cura 8d4 + 8.", 3, "Idem, mais forte.", { cons: true }],
    ["Poção da Resistência", "Incomum", "Consumível", "", "Resistência a um tipo de dano por 1 hora.", 3, "Elétrico antes de enfrentar o dragão azul.", { cons: true }],
    ["Poção de Respirar na Água", "Incomum", "Consumível", "", "Respira debaixo d’água por 24 horas.", 1, "Você tem a magia.", { cons: true }]
  ],
  // Compras comuns e componentes (Livro do Jogador, cap. 6 e 7)
  comuns: [
    ["Couro Batido", 45, "Armadura leve: CA 12 + Des. Troca o Couro: CA 14 vira 15.", 5],
    ["Poção de Cura", 50, "Ação bônus, cura 2d4 + 2. Você pode fazer com o Kit de Herbalismo: 25 PO de material e 1 dia.", 5],
    ["Antitoxina", 50, "Vantagem contra veneno por 1 hora. Também dá para fabricar com o Kit de Herbalismo.", 2],
    ["Kit de Curandeiro (reposição)", 5, "10 usos para o talento Curandeiro.", 4],
    ["Diamante de 300 PO (Revivificar)", 300, "Componente consumido de Revivificar. Ter um guardado é o seguro de vida do grupo.", 5],
    ["Bolota dourada (Invocar Fera)", 200, "Componente de Invocar Fera. Não é gasto: compra uma vez.", 4],
    ["Flor dourada (Convocar Feérico)", 300, "Componente de Convocar Feérico. Não é gasto.", 3],
    ["Frasco com ouro (Convocar Elemental)", 400, "Componente de Convocar Elemental. Não é gasto.", 3],
    ["Pó de diamante de 100 PO", 100, "Pele-Rocha e, no nível 9, Restauração Maior. Consumido a cada uso.", 3],
    ["Água benta", 25, "Proteção Contra o Bem e o Mal. Consumida.", 2],
    ["Couraça Peitoral", 400, "Armadura média: CA 14 + Des (máx. 2). Só com o talento Especialista em Armaduras Médias. CA 17 com escudo.", 2]
  ]
};
