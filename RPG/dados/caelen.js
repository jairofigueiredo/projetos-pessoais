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
  perolaDoPoder: 3,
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
  familiar: "aranha",
  invocacoes: false,
  criaturasPreset: [
    { nome: "Cobra Constritora Gigante (Cajado da Píton)", img: "", ca: 12, pv: 60, ficha: {
      nome: "Cobra Constritora Gigante", tipo: "Fera Enorme, sem alinhamento (Cajado da Píton)", ca: 12, pv: 60, desl: "9 m, natação 9 m",
      atr: [["For", 19, "+4"], ["Des", 14, "+2"], ["Con", 12, "+1"], ["Int", 1, "−5"], ["Sab", 10, "+0"], ["Car", 3, "−4"]],
      pericias: "Percepção +2", sentidos: "Visão às Cegas 3 m, Percepção Passiva 12", idiomas: "—",
      tracos: [],
      acoes: [["Ataques Múltiplos", "Uma Mordida e uma Constrição."], ["Mordida", "+6, alcance 3 m. Acerto: 11 (2d6 + 4) perfurante."], ["Constrição", "Salvaguarda de Força CD 14, uma criatura Grande ou menor a até 3 m. Falha: 13 (2d8 + 4) contundente e Imobilizado (escapar CD 14)."]],
      regra: "Age logo depois de você, na sua Iniciativa. Comando mental sem ação, a até 18 m. Ação Bônus: volta a ser cajado e recupera os PV (1 hora até usar de novo). A 0 PV ela morre e o cajado é destruído." } }
  ],
  recursos: [
    { id: "prodigio", nome: "Prodígio (jogadas de previsão)", max: 2, marcador: "Prodígio" },
    { id: "olho", nome: "O Terceiro Olho", max: 1, marcador: "O Terceiro Olho" },
    { id: "armadura", nome: "Armadura Arcana grátis (Iniciado em Magia)", max: 1, marcador: "Iniciado em Magia" },
    { id: "varinha", nome: "Cargas da Varinha Imobilizadora", max: 7, marcador: "Cargas da Varinha Imobilizadora", manter: true },
    { id: "pocoes", nome: "Poções de Cura", max: 2, marcador: "Poções de Cura", manter: true },
    { id: "animais", nome: "Falar com Animais grátis (Gnomo do Bosque)", max: 4, marcador: "Linhagem Gnômica" }
  ],
  lembretesCurto: [
    "O Terceiro Olho volta (marque de novo como disponível).",
    "Memorizar Magia: troque uma magia preparada por outra do livro."
  ],
  lembretesLongo: [
    "Prodígio: role 2d20 e anote os dois números na caixa do Prodígio.",
    "Troque as magias preparadas no Grimório (15).",
    "Armadura Arcana grátis e os 4 usos de Falar com Animais voltam.",
    "Conjure a Armadura Arcana de novo (dura 8 horas).",
    "Varinha Imobilizadora: recupera 1d6 + 1 cargas ao amanhecer (role e marque no item)."
  ]
};
