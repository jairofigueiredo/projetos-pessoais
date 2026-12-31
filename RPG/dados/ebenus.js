// Dados do Ebenus usados pelas ferramentas da ficha (js/ferramentas.js).
window.PERSONAGEM = {
  id: "ebenus",
  nome: "Ebenus",
  pvMax: 58,
  dadoVida: 8,
  dadosVida: 7,
  con: 2,
  espacos: [4, 3, 3, 1],
  resistencias: ["Gélido"],
  pvTempFormaSelvagem: 7,
  concentracao: { bonus: 2, vantagem: "Conjurador Bélico" },
  recuperacaoNatural: { teto: 4, maiorCirculo: 5 },
  chaveCampos: "ficha-ebenus-v1",
  chaveCondicoes: "ficha-ebenus-cond",
  efeitos: [
    { id: "chifre", nome: "Chifre do Tarrasque", tipos: "todos" },
    { id: "pelerocha", nome: "Pele-Rocha", tipos: ["Contundente", "Cortante", "Perfurante"] }
  ],
  efeitosPreset: [
    { nome: "Aura de Vitalidade", dur: { r: 10 }, conc: true },
    { nome: "Forma Selvagem", dur: { h: 3 }, conc: false },
    { nome: "Polimorfia", dur: { h: 1 }, conc: true },
    { nome: "Convocar Elemental", dur: { h: 1 }, conc: true },
    { nome: "Pele-Rocha", dur: { h: 1 }, conc: true, liga: "pelerocha" },
    { nome: "Emaranhar", dur: { min: 1 }, conc: true },
    { nome: "Paralisar Pessoa", dur: { min: 1 }, conc: true },
    { nome: "Névoa Obscurecente", dur: { h: 1 }, conc: true },
    { nome: "Aumentar/Reduzir", dur: { min: 1 }, conc: true },
    { nome: "Proteção contra Energia", dur: { h: 1 }, conc: true },
    { nome: "Bordão Místico", dur: { min: 1 }, conc: false },
    { nome: "Mesclar-se às Rochas", dur: { h: 8 }, conc: false },
    { nome: "Chifre do Tarrasque", dur: { min: 10 }, conc: false, liga: "chifre" },
    { nome: "Voo Dracônico", dur: { min: 10 }, conc: false }
  ],
  criaturasPreset: [
    { nome: "Coruja (familiar)", img: "../../img/personagens/coruja-token.png", ca: 11, pv: 1, notas: "Voo 18 m, Sobrevoo, Visão no Escuro 36 m, Percepção +5. Não ataca. Entrega magias de toque. Some no Descanso Longo.", someNoLongo: true },
    { nome: "Espírito Elemental de Terra (4º)", ca: 15, pv: 50, notas: "Deslocamento 12 m, Escavação 12 m. 2 Pancadas: +7 (+8 com a Foice), 1d10 + 8 Contundente. Resistência a Cortante e Perfurante.", efeito: "Convocar Elemental" },
    { nome: "Espírito Elemental de Ar (4º)", ca: 15, pv: 50, notas: "Voo 12 m (paira). 2 Pancadas: +7 (+8 com a Foice), 1d10 + 8 Elétrico. Estado Amorfo.", efeito: "Convocar Elemental" },
    { nome: "Espírito Elemental de Água (4º)", ca: 15, pv: 50, notas: "Natação 12 m. 2 Pancadas: +7 (+8 com a Foice), 1d10 + 8 Gélido. Estado Amorfo.", efeito: "Convocar Elemental" },
    { nome: "Espírito Elemental de Fogo (4º)", ca: 15, pv: 50, notas: "2 Pancadas: +7 (+8 com a Foice), 1d10 + 8 Ígneo. Estado Amorfo.", efeito: "Convocar Elemental" }
  ],
  recursos: [
    { id: "sopro", nome: "Sopro Dracônico", max: 3, marcador: "Sopro" },
    { id: "voo", nome: "Voo Dracônico", max: 1, marcador: "Voo Dracônico" }
  ],
  lembretesCurto: [
    "Recuperação Natural: até 4 círculos de espaços, uma vez por Descanso Longo.",
    "Forma Selvagem: 1 uso de volta."
  ],
  lembretesLongo: [
    "Troque as magias preparadas e escolha o Terreno do Círculo da Terra.",
    "A coruja familiar some: chame de novo com Companheiro Selvagem.",
    "Sopro Dracônico e Voo Dracônico voltam.",
    "Chifre do Tarrasque: role 1d20 para a recarga (CD 20).",
    "Pérola do Poder volta ao amanhecer."
  ]
};
