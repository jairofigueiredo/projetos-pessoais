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
  familiar: "coruja",
  perolaDoPoder: 3, // recupera 1 espaço de até 3º círculo por dia
  ataqueTxt: "+7 (+8 com a Foice Lunar)",
  cdTxt: "15 (16 com a Foice Lunar)",
  criaturasPreset: [],
  recursos: [
    { id: "sopro", nome: "Ataque de Sopro", max: 3, marcador: "Sopro" },
    { id: "voo", nome: "Voo Dracônico", max: 1, marcador: "Voo Dracônico" }
  ],
  lembretesCurto: [
    "Recuperação Natural: até 4 círculos de espaços, uma vez por Descanso Longo.",
    "Forma Selvagem: 1 uso de volta."
  ],
  lembretesLongo: [
    "Troque as magias preparadas e escolha o Terreno do Círculo da Terra.",
    "A coruja familiar some: chame de novo com Companheiro Selvagem.",
    "Ataque de Sopro e Voo Dracônico voltam.",
    "Chifre do Tarrasque: role 1d20 para a recarga (CD 20).",
    "Pérola do Poder volta ao amanhecer."
  ]
};
