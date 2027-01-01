// Dados de Caelen Cipher usados pelas ferramentas da ficha (js/ferramentas.js).
window.PERSONAGEM = {
  id: "caelen",
  nome: "Caelen Cipher",
  pvMax: 72,
  dadoVida: 6,
  dadosVida: 10,
  con: 3,
  espacos: [4, 3, 3, 3, 2],
  resistencias: [],
  concentracao: { bonus: 3, vantagem: "Conjurador Bélico" },
  recuperacaoNatural: { teto: 5, maiorCirculo: 5, nome: "Recuperação Arcana", semMagiaGratis: true },
  perolaDoPoder: 0,
  chaveCampos: "ficha-caelen-v1",
  chaveCondicoes: "ficha-caelen-cond",
  efeitos: [],
  efeitosPreset: [
    { nome: "Armadura Arcana", dur: { h: 8 }, conc: false },
    { nome: "Escudo Arcano", dur: { r: 1 }, conc: false },
    { nome: "Reflexos", dur: { min: 1 }, conc: false },
    { nome: "Alterar-se", dur: { h: 1 }, conc: true },
    { nome: "Paralisar Pessoa", dur: { min: 1 }, conc: true },
    { nome: "Paralisar Monstro", dur: { min: 1 }, conc: true },
    { nome: "Espinho Mental", dur: { h: 1 }, conc: true },
    { nome: "Toque Vampírico", dur: { min: 1 }, conc: true },
    { nome: "Lentidão", dur: { min: 1 }, conc: true },
    { nome: "Voo", dur: { min: 10 }, conc: true },
    { nome: "Polimorfia", dur: { h: 1 }, conc: true },
    { nome: "O Terceiro Olho", dur: { h: 8 }, conc: false }
  ],
  ataqueTxt: "+9",
  cdTxt: "17",
  criaturasPreset: [],
  recursos: [
    { id: "prodigio", nome: "Prodígio (jogadas de previsão)", max: 2, marcador: "Prodígio" },
    { id: "olho", nome: "O Terceiro Olho", max: 1, marcador: "O Terceiro Olho" },
    { id: "armadura", nome: "Armadura Arcana grátis (Iniciado em Magia)", max: 1, marcador: "Armadura Arcana" },
    { id: "animais", nome: "Falar com Animais grátis (Gnomo do Bosque)", max: 4, marcador: "Falar com Animais" }
  ],
  lembretesCurto: [
    "O Terceiro Olho volta (marque de novo como disponível).",
    "Memorizar Magia: troque uma magia preparada por outra do livro."
  ],
  lembretesLongo: [
    "Prodígio: role 2d20 e anote os dois números na caixa do Prodígio.",
    "Troque as magias preparadas no Grimório (15).",
    "Armadura Arcana grátis e os 4 usos de Falar com Animais voltam.",
    "Conjure a Armadura Arcana de novo (dura 8 horas)."
  ]
};
