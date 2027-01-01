// Fichas completas das feras usadas em Forma Selvagem e Polimorfia, conferidas
// no Livro dos Monstros 2024 em português (Apêndice A: Animais).
// Condição: o Livro dos Monstros escreve "agarrado"; aqui fica "Imobilizado",
// que é o nome da condição no Livro do Jogador e no simulador de condições.
// Diferença entre os livros: a Pantera do Livro do Jogador (apêndice B) tem CA 14,
// Des 15 e Furtividade +6; o Livro dos Monstros, mais novo, tem CA 13, Des 16,
// Iniciativa +3 e Furtividade +7. Vale o Livro dos Monstros.
window.FERAS = {
 "urso": {
  "n": "Urso Negro",
  "tipo": "Fera Média, sem alinhamento",
  "size": "Médio",
  "ca": 11,
  "pv": "19 (3d8 + 6)",
  "hp": 19,
  "init": 1,
  "desl": "9 m, escalada 9 m, natação 9 m",
  "spd": "9 m · escalar 9 · nadar 9",
  "ab": [
   15,
   12,
   14,
   2,
   12,
   7
  ],
  "salv": {},
  "per": {
   "Percepção": 5
  },
  "resist": "",
  "sentidos": "Percepção passiva 15, visão no escuro 18 m",
  "nd": "1/2",
  "tracos": [],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz dois ataques de Rasgar."
   ],
   [
    "Rasgar",
    "Ataque corpo a corpo +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) de dano cortante."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Rasgar (×2, Ataques Múltiplos)",
    "+4",
    "1d6+2 cortante",
    "Alcance 1,5 m"
   ]
  ]
 },
 "lobo": {
  "n": "Lobo",
  "tipo": "Fera Média, sem alinhamento",
  "size": "Médio",
  "ca": 12,
  "pv": "11 (2d8 + 2)",
  "hp": 11,
  "init": 2,
  "desl": "12 m",
  "spd": "12 m",
  "ab": [
   14,
   15,
   12,
   3,
   12,
   6
  ],
  "salv": {},
  "per": {
   "Furtividade": 4,
   "Percepção": 5
  },
  "resist": "",
  "sentidos": "Percepção passiva 15, visão no escuro 18 m",
  "nd": "1/4",
  "tracos": [
   [
    "Táticas de Grupo",
    "Vantagem numa jogada de ataque contra uma criatura se um aliado do lobo, sem a condição Incapacitado, estiver a até 1,5 m dela."
   ]
  ],
  "acoes": [
   [
    "Mordida",
    "Ataque corpo a corpo +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) de dano perfurante. Se o alvo for Médio ou menor, fica Caído."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Mordida",
    "+4",
    "1d6+2 perfurante",
    "Alvo Médio ou menor fica Caído"
   ]
  ]
 },
 "croc": {
  "n": "Crocodilo",
  "tipo": "Fera Grande, sem alinhamento",
  "size": "Grande",
  "ca": 12,
  "pv": "13 (2d10 + 2)",
  "hp": 13,
  "init": 0,
  "desl": "6 m, natação 9 m",
  "spd": "6 m · nadar 9",
  "ab": [
   15,
   10,
   13,
   2,
   10,
   5
  ],
  "salv": {
   "2": 3
  },
  "per": {
   "Furtividade": 2
  },
  "resist": "",
  "sentidos": "Percepção passiva 10",
  "nd": "1/2",
  "tracos": [
   [
    "Prender a Respiração",
    "Pode prender a respiração por 1 hora."
   ]
  ],
  "acoes": [
   [
    "Mordida",
    "Ataque corpo a corpo +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) de dano perfurante. Se o alvo for Médio ou menor, fica Imobilizado (CD 12 para escapar) e, enquanto isso, Contido."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Mordida",
    "+4",
    "1d8+2 perfurante",
    "Médio ou menor: Imobilizado (CD 12) e Contido"
   ]
  ]
 },
 "aranha": {
  "n": "Aranha-lobo Gigante",
  "tipo": "Fera Média, sem alinhamento",
  "size": "Médio",
  "ca": 13,
  "pv": "11 (2d8 + 2)",
  "hp": 11,
  "init": 3,
  "desl": "12 m, escalada 12 m",
  "spd": "12 m · escalar 12",
  "ab": [
   12,
   16,
   13,
   3,
   12,
   4
  ],
  "salv": {},
  "per": {
   "Furtividade": 7,
   "Percepção": 3
  },
  "resist": "",
  "sentidos": "Percepção passiva 13, visão às cegas 3 m, visão no escuro 18 m",
  "nd": "1/4",
  "tracos": [
   [
    "Escalada de Aranha",
    "Escala superfícies difíceis, inclusive tetos, sem precisar de teste de atributo."
   ]
  ],
  "acoes": [
   [
    "Mordida",
    "Ataque corpo a corpo +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) de dano perfurante mais 5 (2d4) de dano venenoso."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Mordida",
    "+5",
    "1d4+3 perfurante + 2d4 venenoso",
    "Alcance 1,5 m"
   ]
  ]
 },
 "gato": {
  "n": "Gato",
  "tipo": "Fera Minúscula, sem alinhamento",
  "size": "Minúsculo",
  "ca": 12,
  "pv": "2 (1d4)",
  "hp": 2,
  "init": 2,
  "desl": "12 m, escalada 12 m",
  "spd": "12 m · escalar 12",
  "ab": [
   3,
   15,
   10,
   3,
   12,
   7
  ],
  "salv": {
   "1": 4
  },
  "per": {
   "Furtividade": 4,
   "Percepção": 3
  },
  "resist": "",
  "sentidos": "Percepção passiva 13, visão no escuro 18 m",
  "nd": "0",
  "tracos": [
   [
    "Saltador",
    "A distância de salto usa a Destreza em vez da Força."
   ]
  ],
  "acoes": [
   [
    "Arranhar",
    "Ataque corpo a corpo +4, alcance 1,5 m. Acerto: 1 de dano cortante."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Arranhar",
    "+4",
    "1 cortante",
    "Alcance 1,5 m"
   ]
  ]
 },
 "cmont": {
  "n": "Cavalo de Montaria",
  "tipo": "Fera Grande, sem alinhamento",
  "size": "Grande",
  "ca": 11,
  "pv": "13 (2d10 + 2)",
  "hp": 13,
  "init": 1,
  "desl": "18 m",
  "spd": "18 m",
  "ab": [
   16,
   13,
   12,
   2,
   11,
   7
  ],
  "salv": {},
  "per": {},
  "resist": "",
  "sentidos": "Percepção passiva 10",
  "nd": "1/4",
  "tracos": [],
  "acoes": [
   [
    "Cascos",
    "Ataque corpo a corpo +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) de dano contundente."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Cascos",
    "+5",
    "1d8+3 contundente",
    "Alcance 1,5 m"
   ]
  ]
 },
 "pantera": {
  "n": "Pantera",
  "tipo": "Fera Média, sem alinhamento",
  "size": "Médio",
  "ca": 13,
  "pv": "13 (3d8)",
  "hp": 13,
  "init": 3,
  "desl": "15 m, escalada 12 m",
  "spd": "15 m · escalar 12",
  "ab": [
   14,
   16,
   10,
   3,
   14,
   7
  ],
  "salv": {},
  "per": {
   "Furtividade": 7,
   "Percepção": 4
  },
  "resist": "",
  "sentidos": "Percepção passiva 14, visão no escuro 18 m",
  "nd": "1/4",
  "tracos": [],
  "acoes": [
   [
    "Rasgar",
    "Ataque corpo a corpo +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) de dano cortante."
   ]
  ],
  "bonus": [
   [
    "Fuga Ligeira",
    "Executa a ação Desengajar ou Esconder."
   ]
  ],
  "atk": [
   [
    "Rasgar",
    "+5",
    "1d6+3 cortante",
    "Alcance 1,5 m"
   ],
   [
    "Fuga Ligeira (ação bônus)",
    "—",
    "—",
    "Desengajar ou Esconder"
   ]
  ]
 },
 "cguerra": {
  "n": "Cavalo de Guerra",
  "tipo": "Fera Grande, sem alinhamento",
  "size": "Grande",
  "ca": 11,
  "pv": "19 (3d10 + 3)",
  "hp": 19,
  "init": 1,
  "desl": "18 m",
  "spd": "18 m",
  "ab": [
   18,
   12,
   13,
   2,
   12,
   7
  ],
  "salv": {
   "4": 3
  },
  "per": {},
  "resist": "",
  "sentidos": "Percepção passiva 11",
  "nd": "1/2",
  "tracos": [],
  "acoes": [
   [
    "Cascos",
    "Ataque corpo a corpo +6, alcance 1,5 m. Acerto: 9 (2d4 + 4) de dano contundente. Se o alvo for Grande ou menor e o cavalo tiver se movido pelo menos 6 m em linha reta até ele logo antes do acerto, sofre mais 5 (2d4) de dano contundente e fica Caído."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Cascos",
    "+6",
    "2d4+4 contundente",
    "Após 6 m em linha reta: +2d4 e alvo Grande ou menor fica Caído"
   ]
  ]
 },
 "macaco": {
  "n": "Macaco",
  "tipo": "Fera Média, sem alinhamento",
  "size": "Médio",
  "ca": 12,
  "pv": "19 (3d8 + 6)",
  "hp": 19,
  "init": 2,
  "desl": "9 m, escalada 9 m",
  "spd": "9 m · escalar 9",
  "ab": [
   16,
   14,
   14,
   6,
   12,
   7
  ],
  "salv": {},
  "per": {
   "Atletismo": 5,
   "Percepção": 3
  },
  "resist": "",
  "sentidos": "Percepção passiva 13",
  "nd": "1/2",
  "tracos": [],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz dois ataques de Punho."
   ],
   [
    "Punho",
    "Ataque corpo a corpo +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) de dano contundente."
   ],
   [
    "Rocha (recarga 6)",
    "Ataque à distância +5, distância 7,5/15 m. Acerto: 10 (2d6 + 3) de dano contundente."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Punho (×2, Ataques Múltiplos)",
    "+5",
    "1d4+3 contundente",
    "Alcance 1,5 m"
   ],
   [
    "Rocha (recarga 6)",
    "+5",
    "2d6+3 contundente",
    "7,5/15 m"
   ]
  ]
 },
 "rato": {
  "n": "Rato",
  "tipo": "Fera Minúscula, sem alinhamento",
  "size": "Minúsculo",
  "ca": 10,
  "pv": "1 (1d4 − 1)",
  "hp": 1,
  "init": 0,
  "desl": "6 m, escalada 6 m",
  "spd": "6 m · escalar 6",
  "ab": [
   2,
   11,
   9,
   2,
   10,
   4
  ],
  "salv": {},
  "per": {
   "Percepção": 2
  },
  "resist": "",
  "sentidos": "Percepção passiva 12, visão no escuro 9 m",
  "nd": "0",
  "tracos": [
   [
    "Ágil",
    "Não provoca ataques de oportunidade quando sai do alcance de um inimigo."
   ]
  ],
  "acoes": [
   [
    "Mordida",
    "Ataque corpo a corpo +2, alcance 1,5 m. Acerto: 1 de dano perfurante."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Mordida",
    "+2",
    "1 perfurante",
    "Alcance 1,5 m"
   ]
  ]
 },
 "pgmacaco": {
  "n": "Macaco Gigante",
  "tipo": "Fera Enorme, sem alinhamento",
  "size": "Enorme",
  "ca": 12,
  "pv": "168 (16d12 + 64)",
  "hp": 168,
  "init": 5,
  "desl": "12 m, escalada 12 m",
  "spd": "12 m · escalar 12",
  "ab": [
   23,
   14,
   18,
   5,
   12,
   7
  ],
  "salv": {},
  "per": {
   "Atletismo": 9,
   "Percepção": 4,
   "Sobrevivência": 4
  },
  "resist": "",
  "sentidos": "Percepção passiva 14",
  "nd": "7",
  "tracos": [],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz dois ataques de Punho."
   ],
   [
    "Punho",
    "Ataque corpo a corpo +9, alcance 3 m. Acerto: 22 (3d10 + 6) de dano contundente."
   ],
   [
    "Arremesso de Pedra (recarga 6)",
    "Arremessa uma pedra num ponto que vê a até 27 m. Salvaguarda de Destreza CD 17 para cada criatura numa esfera de 1,5 m de raio. Falha: 24 (7d6) de dano contundente, e Grande ou menor fica Caído. Sucesso: metade do dano."
   ]
  ],
  "bonus": [
   [
    "Saltar",
    "Salta até 9 m gastando 3 m de movimento."
   ]
  ],
  "atk": [
   [
    "Punho (×2, Ataques Múltiplos)",
    "+9",
    "3d10+6 contundente",
    "Alcance 3 m"
   ],
   [
    "Arremesso de Pedra (recarga 6)",
    "CD 17 Des",
    "7d6 contundente",
    "Até 27 m, esfera de 1,5 m; Grande ou menor fica Caído; metade no sucesso"
   ]
  ]
 },
 "pmamute": {
  "n": "Mamute",
  "tipo": "Fera Enorme, sem alinhamento",
  "size": "Enorme",
  "ca": 13,
  "pv": "126 (11d12 + 55)",
  "hp": 126,
  "init": 2,
  "desl": "15 m",
  "spd": "15 m",
  "ab": [
   24,
   9,
   21,
   3,
   11,
   6
  ],
  "salv": {
   "0": 10,
   "2": 8
  },
  "per": {},
  "resist": "",
  "sentidos": "Percepção passiva 10",
  "nd": "6",
  "tracos": [],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz dois ataques de Trespassar."
   ],
   [
    "Trespassar",
    "Ataque corpo a corpo +10, alcance 3 m. Acerto: 18 (2d10 + 7) de dano perfurante. Se o alvo for Enorme ou menor e o mamute tiver se movido pelo menos 6 m em linha reta até ele logo antes do acerto, fica Caído."
   ]
  ],
  "bonus": [
   [
    "Atropelar",
    "Salvaguarda de Destreza CD 18, uma criatura Caída a até 1,5 m. Falha: 29 (4d10 + 7) de dano contundente. Sucesso: metade."
   ]
  ],
  "atk": [
   [
    "Trespassar (×2, Ataques Múltiplos)",
    "+10",
    "2d10+7 perfurante",
    "Alcance 3 m; após 6 m em linha reta, alvo Enorme ou menor fica Caído"
   ],
   [
    "Atropelar (ação bônus)",
    "CD 18 Des",
    "4d10+7 contundente",
    "Criatura Caída a 1,5 m; metade no sucesso"
   ]
  ]
 },
 "ptrice": {
  "n": "Tricerátopo",
  "tipo": "Fera Enorme (dinossauro), sem alinhamento",
  "size": "Enorme",
  "ca": 14,
  "pv": "114 (12d12 + 36)",
  "hp": 114,
  "init": -1,
  "desl": "15 m",
  "spd": "15 m",
  "ab": [
   22,
   9,
   17,
   2,
   11,
   5
  ],
  "salv": {},
  "per": {},
  "resist": "",
  "sentidos": "Percepção passiva 10",
  "nd": "5",
  "tracos": [],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz dois ataques de Trespassar."
   ],
   [
    "Trespassar",
    "Ataque corpo a corpo +9, alcance 1,5 m. Acerto: 19 (2d12 + 6) de dano perfurante. Se o alvo for Enorme ou menor e o tricerátopo tiver se movido pelo menos 6 m em linha reta até ele logo antes do acerto, sofre mais 9 (2d8) de dano perfurante e fica Caído."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Trespassar (×2, Ataques Múltiplos)",
    "+9",
    "2d12+6 perfurante",
    "Após 6 m em linha reta: +2d8 e alvo Enorme ou menor fica Caído"
   ]
  ]
 },
 "pcroc": {
  "n": "Crocodilo Gigante",
  "tipo": "Fera Enorme, sem alinhamento",
  "size": "Enorme",
  "ca": 14,
  "pv": "85 (9d12 + 27)",
  "hp": 85,
  "init": -1,
  "desl": "9 m, natação 15 m",
  "spd": "9 m · nadar 15",
  "ab": [
   21,
   9,
   17,
   2,
   10,
   7
  ],
  "salv": {},
  "per": {
   "Furtividade": 5
  },
  "resist": "",
  "sentidos": "Percepção passiva 10",
  "nd": "5",
  "tracos": [
   [
    "Prender a Respiração",
    "Pode prender a respiração por 1 hora."
   ]
  ],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz um ataque de Mordida e um de Cauda."
   ],
   [
    "Mordida",
    "Ataque corpo a corpo +8, alcance 1,5 m. Acerto: 21 (3d10 + 5) de dano perfurante. Se o alvo for Grande ou menor, fica Imobilizado (CD 15 para escapar); enquanto isso, fica Contido e não pode ser alvo da Cauda."
   ],
   [
    "Cauda",
    "Ataque corpo a corpo +8, alcance 3 m. Acerto: 18 (3d8 + 5) de dano contundente. Se o alvo for Grande ou menor, fica Caído."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Mordida (Ataques Múltiplos)",
    "+8",
    "3d10+5 perfurante",
    "Grande ou menor: Imobilizado (CD 15) e Contido"
   ],
   [
    "Cauda (Ataques Múltiplos)",
    "+8",
    "3d8+5 contundente",
    "Alcance 3 m; Grande ou menor fica Caído; não no alvo Imobilizado"
   ]
  ]
 },
 "ptubarao": {
  "n": "Tubarão Gigante",
  "tipo": "Fera Enorme, sem alinhamento",
  "size": "Enorme",
  "ca": 13,
  "pv": "92 (8d12 + 40)",
  "hp": 92,
  "init": 3,
  "desl": "1,5 m, natação 18 m",
  "spd": "1,5 m · nadar 18",
  "ab": [
   23,
   11,
   21,
   1,
   10,
   5
  ],
  "salv": {},
  "per": {
   "Percepção": 3
  },
  "resist": "",
  "sentidos": "Percepção passiva 13, visão às cegas 18 m",
  "nd": "5",
  "tracos": [
   [
    "Respirar na Água",
    "Só respira debaixo d’água."
   ]
  ],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz dois ataques de Mordida."
   ],
   [
    "Mordida",
    "Ataque corpo a corpo +9 (com Vantagem se o alvo não estiver com todos os PV), alcance 1,5 m. Acerto: 22 (3d10 + 6) de dano perfurante."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Mordida (×2, Ataques Múltiplos)",
    "+9",
    "3d10+6 perfurante",
    "Vantagem se o alvo não estiver com todos os PV"
   ]
  ]
 },
 "pelefante": {
  "n": "Elefante",
  "tipo": "Fera Enorme, sem alinhamento",
  "size": "Enorme",
  "ca": 12,
  "pv": "76 (8d12 + 24)",
  "hp": 76,
  "init": -1,
  "desl": "12 m",
  "spd": "12 m",
  "ab": [
   22,
   9,
   17,
   3,
   11,
   6
  ],
  "salv": {},
  "per": {},
  "resist": "",
  "sentidos": "Percepção passiva 10",
  "nd": "4",
  "tracos": [],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz dois ataques de Trespassar."
   ],
   [
    "Trespassar",
    "Ataque corpo a corpo +8, alcance 1,5 m. Acerto: 15 (2d8 + 6) de dano perfurante. Se o alvo for Enorme ou menor e o elefante tiver se movido pelo menos 6 m em linha reta até ele logo antes do acerto, fica Caído."
   ]
  ],
  "bonus": [
   [
    "Atropelar",
    "Salvaguarda de Destreza CD 16, uma criatura Caída a até 1,5 m. Falha: 17 (2d10 + 6) de dano contundente. Sucesso: metade."
   ]
  ],
  "atk": [
   [
    "Trespassar (×2, Ataques Múltiplos)",
    "+8",
    "2d8+6 perfurante",
    "Após 6 m em linha reta, alvo Enorme ou menor fica Caído"
   ],
   [
    "Atropelar (ação bônus)",
    "CD 16 Des",
    "2d10+6 contundente",
    "Criatura Caída a 1,5 m; metade no sucesso"
   ]
  ]
 },
 "porca": {
  "n": "Baleia Assassina (orca)",
  "tipo": "Fera Enorme, sem alinhamento",
  "size": "Enorme",
  "ca": 12,
  "pv": "90 (12d12 + 12)",
  "hp": 90,
  "init": 2,
  "desl": "1,5 m, natação 18 m",
  "spd": "1,5 m · nadar 18",
  "ab": [
   19,
   14,
   13,
   3,
   12,
   7
  ],
  "salv": {},
  "per": {
   "Furtividade": 4,
   "Percepção": 3
  },
  "resist": "",
  "sentidos": "Percepção passiva 13, visão às cegas 36 m",
  "nd": "3",
  "tracos": [
   [
    "Prender a Respiração",
    "Pode prender a respiração por 30 minutos."
   ]
  ],
  "acoes": [
   [
    "Mordida",
    "Ataque corpo a corpo +6, alcance 1,5 m. Acerto: 21 (5d6 + 4) de dano perfurante."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Mordida",
    "+6",
    "5d6+4 perfurante",
    "Alcance 1,5 m"
   ]
  ]
 },
 "pescorp": {
  "n": "Escorpião Gigante",
  "tipo": "Fera Grande, sem alinhamento",
  "size": "Grande",
  "ca": 15,
  "pv": "52 (7d10 + 14)",
  "hp": 52,
  "init": 1,
  "desl": "12 m",
  "spd": "12 m",
  "ab": [
   16,
   13,
   15,
   1,
   9,
   3
  ],
  "salv": {},
  "per": {},
  "resist": "",
  "sentidos": "Percepção passiva 9, visão às cegas 18 m",
  "nd": "3",
  "tracos": [],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz dois ataques de Garra e um de Ferrão."
   ],
   [
    "Garra",
    "Ataque corpo a corpo +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) de dano contundente. Se o alvo for Grande ou menor, fica Imobilizado (CD 13 para escapar) por uma das duas garras."
   ],
   [
    "Ferrão",
    "Ataque corpo a corpo +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) de dano perfurante mais 11 (2d10) de dano venenoso."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Garra (×2, Ataques Múltiplos)",
    "+5",
    "1d6+3 contundente",
    "Grande ou menor: Imobilizado (CD 13)"
   ],
   [
    "Ferrão (Ataques Múltiplos)",
    "+5",
    "1d8+3 perfurante + 2d10 venenoso",
    "Alcance 1,5 m"
   ]
  ]
 },
 "pursop": {
  "n": "Urso Polar",
  "tipo": "Fera Grande, sem alinhamento",
  "size": "Grande",
  "ca": 12,
  "pv": "42 (5d10 + 15)",
  "hp": 42,
  "init": 2,
  "desl": "12 m, natação 12 m",
  "spd": "12 m · nadar 12",
  "ab": [
   20,
   14,
   16,
   2,
   13,
   7
  ],
  "salv": {},
  "per": {
   "Furtividade": 4,
   "Percepção": 5
  },
  "resist": "Gélido",
  "sentidos": "Percepção passiva 15, visão no escuro 18 m",
  "nd": "2",
  "tracos": [],
  "acoes": [
   [
    "Ataques Múltiplos",
    "Faz dois ataques de Rasgar."
   ],
   [
    "Rasgar",
    "Ataque corpo a corpo +7, alcance 1,5 m. Acerto: 9 (1d8 + 5) de dano cortante."
   ]
  ],
  "bonus": [],
  "atk": [
   [
    "Rasgar (×2, Ataques Múltiplos)",
    "+7",
    "1d8+5 cortante",
    "Alcance 1,5 m"
   ]
  ]
 }
};
// Atualiza a lista de formas da ficha com os números do Livro dos Monstros.
window.aplicarFeras = function (F) {
  const md = v => Math.floor((v - 10) / 2);
  F.forEach(f => {
    const d = window.FERAS[f.id]; if (!d) return;
    const sen = d.sentidos.replace(/^Percepção passiva \d+,?\s*/, "");
    Object.assign(f, { n: d.n, nd: d.nd, size: d.size, ca: d.ca, hp: d.hp, init: d.init, spd: d.spd, ab: d.ab, sk: d.per, atk: d.atk,
      sen: sen ? sen.charAt(0).toUpperCase() + sen.slice(1) : "—",
      tr: d.tracos.map(t => t[0]).concat(d.resist ? ["Resistência a dano " + d.resist] : []).join(" · ") || "",
      sv: Object.keys(d.salv).length ? d.salv : undefined, ficha: d });
    if (!f.sv) delete f.sv;
  });
};
window.fichaFeraHtml = function (d) {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = v => { const n = Math.floor((v - 10) / 2); return (n >= 0 ? "+" : "−") + Math.abs(n); };
  const N = ["For", "Des", "Con", "Int", "Sab", "Car"];
  const sv = i => d.salv[i] != null ? (d.salv[i] >= 0 ? "+" : "−") + Math.abs(d.salv[i]) : md(d.ab[i]);
  const li = (t, a) => a.length ? `<h5>${t}</h5>` + a.map(([n, x]) => `<p><b>${esc(n)}.</b> ${esc(x)}</p>`).join("") : "";
  const per = Object.entries(d.per).map(([k, v]) => `${k} +${v}`).join(", ");
  return `<details class="ffera"><summary>Ficha completa da fera (Livro dos Monstros)</summary>
    <p class="ffera-t">${esc(d.tipo)}</p>
    <p><b>CA</b> ${d.ca} · <b>Iniciativa</b> ${d.init >= 0 ? "+" : "−"}${Math.abs(d.init)} · <b>PV</b> ${esc(d.pv)} · <b>Deslocamento</b> ${esc(d.desl)}</p>
    <table><tr>${N.map(n => `<th>${n}</th>`).join("")}</tr><tr>${d.ab.map((v, i) => `<td>${v} <small>(${md(v)})</small></td>`).join("")}</tr><tr>${N.map((n, i) => `<td><small>salv. ${sv(i)}</small></td>`).join("")}</tr></table>
    ${per ? `<p><b>Perícias</b> ${esc(per)}</p>` : ""}${d.resist ? `<p><b>Resistências</b> ${esc(d.resist)}</p>` : ""}
    <p><b>Sentidos</b> ${esc(d.sentidos)} · <b>ND</b> ${esc(d.nd)}</p>
    ${li("Traços", d.tracos)}${li("Ações", d.acoes)}${li("Ações bônus", d.bonus)}${li("Reações", d.reacoes || [])}${d.fonte ? `<p class="ffera-t">Fonte: ${esc(d.fonte)}</p>` : ""}</details>`;
};
