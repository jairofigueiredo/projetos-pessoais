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
