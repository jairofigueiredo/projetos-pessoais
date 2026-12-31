// Dados da Sunniva usados pelas ferramentas da ficha (js/ferramentas.js).
window.PERSONAGEM = {
  id: "sunniva",
  nome: "Sunniva",
  pvMax: 47,
  dadoVida: 8,
  dadosVida: 7,
  con: 2,
  espacos: [4, 3, 3, 1],
  resistencias: ["Necrótico", "Radiante"],
  pvTempFormaSelvagem: 7,
  concentracao: { bonus: 2, vantagem: "" },
  recuperacaoNatural: null,
  chaveCampos: "ficha-sunniva-v1",
  chaveCondicoes: "ficha-sunniva-cond",
  efeitos: [],
  efeitosPreset: [
    { nome: "Forma Estrelada", dur: { min: 10 }, conc: false },
    { nome: "Forma Selvagem", dur: { h: 3 }, conc: false },
    { nome: "Aura de Vitalidade", dur: { r: 10 }, conc: true },
    { nome: "Polimorfia", dur: { h: 1 }, conc: true },
    { nome: "Passo Sem Rastro", dur: { h: 1 }, conc: true },
    { nome: "Raio Lunar", dur: { min: 1 }, conc: true },
    { nome: "Proteção contra Energia", dur: { h: 1 }, conc: true },
    { nome: "Movimentação Livre", dur: { h: 1 }, conc: false },
    { nome: "Revelação Celestial", dur: { min: 1 }, conc: false }
  ],
  criaturasPreset: [
    { nome: "Corvo (familiar)", ca: 12, pv: 2, notas: "Deslocamento 3 m, Voo 15 m, Percepção +3, Mímica. Não ataca. Entrega magias de toque. Some no Descanso Longo.", someNoLongo: true }
  ],
  recursos: [
    { id: "maos", nome: "Mãos Curativas", max: 1, marcador: "Mãos Curativas" },
    { id: "revel", nome: "Revelação Celestial", max: 1, marcador: "Revelação Celestial" },
    { id: "pressagio", nome: "Presságio Cósmico", max: 4, marcador: "Presságio Cósmico" }
  ],
  lembretesCurto: [
    "Forma Selvagem: 1 uso de volta (também serve para a Forma Estrelada)."
  ],
  lembretesLongo: [
    "Troque as magias preparadas no Grimório.",
    "Mapa Estelar: as 4 conjurações grátis de Raio Guia voltam.",
    "Presságio Cósmico: role o d6 de novo (par: Prosperidade, ímpar: Infortúnio).",
    "Mãos Curativas e Revelação Celestial voltam.",
    "O corvo familiar some: chame de novo com Companheiro Selvagem."
  ]
};
