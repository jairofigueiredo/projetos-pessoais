// Todas as Feras até ND 8 (e a Lula Gigante, ND 6) para a Polimorfia.
// Números conferidos com o SRD 5.2 (CC BY 4.0), que reproduz os blocos do Livro dos
// Monstros 2024; nomes oficiais em português do Livro dos Monstros. As feras que já
// estavam conferidas página a página (dados/feras.js) usam aquele texto.
// Condição: o Livro dos Monstros escreve "agarrado"; aqui fica "Imobilizado".
window.FERAS = {
"abutre": {
"n": "Abutre",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 10,
"pv": "5 (1d8 + 1)",
"hp": 5,
"init": 0,
"desl": "3 m, voo 15 m",
"spd": "3 m · voar 15",
"ab": [
7,
10,
13,
2,
12,
4
],
"salv": {},
"per": {
"Percepção": 3
},
"resist": "",
"sentidos": "Percepção passiva 13",
"nd": "0",
"tracos": [
[
"Táticas de Matilha",
"Tem Vantagem na jogada de ataque contra uma criatura se pelo menos um aliado estiver a até 1,5 m dela e não estiver Incapacitado."
]
],
"acoes": [
[
"Bico",
"Ataque corpo a corpo: +2, alcance 1,5 m. Acerto: 2 (1d4) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Bico",
"+2",
"1d4 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"aranha": {
"n": "Aranha",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 12,
"pv": "1 (1d4 − 1)",
"hp": 1,
"init": 2,
"desl": "6 m, escalada 6 m",
"spd": "6 m · escalar 6",
"ab": [
2,
14,
8,
1,
10,
2
],
"salv": {},
"per": {
"Furtividade": 4
},
"resist": "",
"sentidos": "Percepção passiva 10, visão no escuro 9 m",
"nd": "0",
"tracos": [
[
"Escalada de Aranha",
"Escala superfícies difíceis, inclusive tetos, sem teste de atributo."
],
[
"Andar na Teia",
"Ignora as restrições de movimento de teias e sabe onde está qualquer outra criatura em contato com a mesma teia."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 1 de dano perfurante mais 2 (1d4) de dano venenoso."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"1 perfurante + 1d4 venenoso",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"babuino": {
"n": "Babuíno",
"tipo": "Fera Pequena, sem alinhamento",
"size": "Pequeno",
"ca": 12,
"pv": "3 (1d6)",
"hp": 3,
"init": 2,
"desl": "9 m, escalada 9 m",
"spd": "9 m · escalar 9",
"ab": [
8,
14,
11,
4,
12,
6
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 11",
"nd": "0",
"tracos": [
[
"Táticas de Matilha",
"Tem Vantagem na jogada de ataque contra uma criatura se pelo menos um aliado estiver a até 1,5 m dela e não estiver Incapacitado."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +1, alcance 1,5 m. Acerto: 1 (1d4 − 1) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+1",
"1d4−1 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"besouro-de-fogo-gigante": {
"n": "Besouro de Fogo Gigante",
"tipo": "Fera Pequena, sem alinhamento",
"size": "Pequeno",
"ca": 13,
"pv": "4 (1d6 + 1)",
"hp": 4,
"init": 0,
"desl": "9 m, escalada 9 m",
"spd": "9 m · escalar 9",
"ab": [
8,
10,
12,
1,
7,
3
],
"salv": {},
"per": {},
"resist": "Fire",
"sentidos": "Percepção passiva 8, visão às cegas 9 m",
"nd": "0",
"tracos": [
[
"Iluminação",
"Emite Luz Plena num raio de 3 m e Penumbra por mais 3 m."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +1, alcance 1,5 m. Acerto: 1 de dano ígneo."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+1",
"1 ígneo",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"cabra": {
"n": "Cabra",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 10,
"pv": "4 (1d8)",
"hp": 4,
"init": 0,
"desl": "12 m, escalada 9 m",
"spd": "12 m · escalar 9",
"ab": [
11,
10,
11,
2,
10,
5
],
"salv": {
"0": 2
},
"per": {
"Percepção": 2
},
"resist": "",
"sentidos": "Percepção passiva 12, visão no escuro 18 m",
"nd": "0",
"tracos": [],
"acoes": [
[
"Marrada",
"Ataque corpo a corpo: +2, alcance 1,5 m. Acerto: 1 de dano contundente, ou 2 (1d4) de dano contundente se a fera tiver se movido 6+ m em linha reta até o alvo imediatamente antes do acerto."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Marrada",
"+2",
"1 contundente",
"Alcance 1,5 m; ou 2 (1d4) de dano contundente se a fera tiver se movido 6+ m em linha reta até o alvo imediatamente antes do acerto"
]
],
"fonte": "SRD 5.2"
},
"caranguejo": {
"n": "Caranguejo",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 11,
"pv": "3 (1d4 + 1)",
"hp": 3,
"init": 0,
"desl": "6 m, natação 6 m",
"spd": "6 m · nadar 6",
"ab": [
6,
11,
12,
1,
8,
2
],
"salv": {},
"per": {
"Furtividade": 2
},
"resist": "",
"sentidos": "Percepção passiva 9, visão às cegas 9 m",
"nd": "0",
"tracos": [
[
"Anfíbio",
"Respira ar e água."
]
],
"acoes": [
[
"Garra",
"Ataque corpo a corpo: +2, alcance 1,5 m. Acerto: 1 de dano contundente."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Garra",
"+2",
"1 contundente",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"cavalo-marinho": {
"n": "Cavalo-Marinho",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 12,
"pv": "1 (1d4 − 1)",
"hp": 1,
"init": 1,
"desl": "1,5 m, natação 6 m",
"spd": "1,5 m · nadar 6",
"ab": [
1,
12,
8,
1,
10,
2
],
"salv": {},
"per": {
"Percepção": 2,
"Furtividade": 5
},
"resist": "",
"sentidos": "Percepção passiva 12",
"nd": "0",
"tracos": [
[
"Respirar na Água",
"Só respira debaixo d’água."
]
],
"acoes": [
[
"Disparada de Bolhas",
"Debaixo d’água, move-se até todo o deslocamento de natação sem provocar Ataques de Oportunidade."
]
],
"bonus": [],
"reacoes": [],
"atk": [],
"fonte": "SRD 5.2"
},
"cervo": {
"n": "Cervo",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 13,
"pv": "4 (1d8)",
"hp": 4,
"init": 3,
"desl": "15 m",
"spd": "15 m",
"ab": [
11,
16,
11,
2,
14,
5
],
"salv": {},
"per": {
"Percepção": 4
},
"resist": "",
"sentidos": "Percepção passiva 14, visão no escuro 18 m",
"nd": "0",
"tracos": [
[
"Ágil",
"Não provoca Ataque de Oportunidade ao sair do alcance de um inimigo."
]
],
"acoes": [
[
"Marrada",
"Ataque corpo a corpo: +2, alcance 1,5 m. Acerto: 2 (1d4) de dano contundente."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Marrada",
"+2",
"1d4 contundente",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"chacal": {
"n": "Chacal",
"tipo": "Fera Pequena, sem alinhamento",
"size": "Pequeno",
"ca": 12,
"pv": "3 (1d6)",
"hp": 3,
"init": 2,
"desl": "12 m",
"spd": "12 m",
"ab": [
8,
15,
11,
3,
12,
6
],
"salv": {},
"per": {
"Percepção": 5,
"Furtividade": 4
},
"resist": "",
"sentidos": "Percepção passiva 15, visão no escuro 27 m",
"nd": "0",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +1, alcance 1,5 m. Acerto: 1 (1d4 − 1) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+1",
"1d4−1 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"coruja": {
"n": "Coruja",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 11,
"pv": "1 (1d4 − 1)",
"hp": 1,
"init": 1,
"desl": "1,5 m, voo 18 m",
"spd": "1,5 m · voar 18",
"ab": [
3,
13,
8,
2,
12,
7
],
"salv": {},
"per": {
"Percepção": 5,
"Furtividade": 5
},
"resist": "",
"sentidos": "Percepção passiva 15, visão no escuro 36 m",
"nd": "0",
"tracos": [
[
"Sobrevoo",
"Não provoca Ataque de Oportunidade ao sair voando do alcance de um inimigo."
]
],
"acoes": [
[
"Garras",
"Ataque corpo a corpo: +3, alcance 1,5 m. Acerto: 1 de dano cortante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Garras",
"+3",
"1 cortante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"corvo": {
"n": "Corvo",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 12,
"pv": "2 (1d4)",
"hp": 2,
"init": 2,
"desl": "3 m, voo 15 m",
"spd": "3 m · voar 15",
"ab": [
2,
14,
10,
5,
13,
6
],
"salv": {},
"per": {
"Percepção": 3
},
"resist": "",
"sentidos": "Percepção passiva 13",
"nd": "0",
"tracos": [
[
"Imitação",
"Imita sons simples que ouviu, como um sussurro ou um guincho. Quem ouve percebe a imitação com Sabedoria (Intuição) CD 10."
]
],
"acoes": [
[
"Bico",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 1 de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Bico",
"+4",
"1 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"doninha": {
"n": "Doninha",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 13,
"pv": "1 (1d4 − 1)",
"hp": 1,
"init": 3,
"desl": "9 m, escalada 9 m",
"spd": "9 m · escalar 9",
"ab": [
3,
16,
8,
2,
12,
3
],
"salv": {},
"per": {
"Acrobacia": 5,
"Percepção": 3,
"Furtividade": 5
},
"resist": "",
"sentidos": "Percepção passiva 13, visão no escuro 18 m",
"nd": "0",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 1 de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+5",
"1 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"escorpiao": {
"n": "Escorpião",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 11,
"pv": "1 (1d4 − 1)",
"hp": 1,
"init": 0,
"desl": "3 m",
"spd": "3 m",
"ab": [
2,
11,
8,
1,
8,
2
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 9, visão às cegas 3 m",
"nd": "0",
"tracos": [],
"acoes": [
[
"Ferrão",
"Ataque corpo a corpo: +2, alcance 1,5 m. Acerto: 1 de dano perfurante mais 3 (1d6) de dano venenoso."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Ferrão",
"+2",
"1 perfurante + 1d6 venenoso",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"falcao": {
"n": "Falcão",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 13,
"pv": "1 (1d4 − 1)",
"hp": 1,
"init": 3,
"desl": "3 m, voo 18 m",
"spd": "3 m · voar 18",
"ab": [
5,
16,
8,
2,
14,
6
],
"salv": {},
"per": {
"Percepção": 6
},
"resist": "",
"sentidos": "Percepção passiva 16",
"nd": "0",
"tracos": [],
"acoes": [
[
"Garras",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 1 de dano cortante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Garras",
"+5",
"1 cortante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"hiena": {
"n": "Hiena",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 11,
"pv": "5 (1d8 + 1)",
"hp": 5,
"init": 1,
"desl": "15 m",
"spd": "15 m",
"ab": [
11,
13,
12,
2,
12,
5
],
"salv": {},
"per": {
"Percepção": 3
},
"resist": "",
"sentidos": "Percepção passiva 13, visão no escuro 18 m",
"nd": "0",
"tracos": [
[
"Táticas de Matilha",
"Tem Vantagem na jogada de ataque contra uma criatura se pelo menos um aliado estiver a até 1,5 m dela e não estiver Incapacitado."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +2, alcance 1,5 m. Acerto: 3 (1d6) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+2",
"1d6 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"lagarto": {
"n": "Lagarto",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 10,
"pv": "2 (1d4)",
"hp": 2,
"init": 0,
"desl": "6 m, escalada 6 m",
"spd": "6 m · escalar 6",
"ab": [
2,
11,
10,
1,
8,
3
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 9, visão no escuro 9 m",
"nd": "0",
"tracos": [
[
"Escalada de Aranha",
"Escala superfícies difíceis, inclusive tetos, sem teste de atributo."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +2, alcance 1,5 m. Acerto: 1 de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+2",
"1 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"morcego": {
"n": "Morcego",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 12,
"pv": "1 (1d4 − 1)",
"hp": 1,
"init": 2,
"desl": "1,5 m, voo 9 m",
"spd": "1,5 m · voar 9",
"ab": [
2,
15,
8,
2,
12,
4
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 11, visão às cegas 18 m",
"nd": "0",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 1 de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"1 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"piranha": {
"n": "Piranha",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 13,
"pv": "1 (1d4 − 1)",
"hp": 1,
"init": 3,
"desl": "1,5 m, natação 12 m",
"spd": "1,5 m · nadar 12",
"ab": [
2,
16,
9,
1,
7,
2
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 8, visão no escuro 18 m",
"nd": "0",
"tracos": [
[
"Respirar na Água",
"Só respira debaixo d’água."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +5 (com Vantagem se o alvo não estiver com todos os PV), alcance 1,5 m. Acerto: 1 de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+5",
"1 perfurante",
"Alcance 1,5 m; vantagem se o alvo não estiver com todos os PV"
]
],
"fonte": "SRD 5.2"
},
"polvo": {
"n": "Polvo",
"tipo": "Fera Pequena, sem alinhamento",
"size": "Pequeno",
"ca": 12,
"pv": "3 (1d6)",
"hp": 3,
"init": 2,
"desl": "1,5 m, natação 9 m",
"spd": "1,5 m · nadar 9",
"ab": [
4,
15,
11,
3,
10,
4
],
"salv": {},
"per": {
"Percepção": 2,
"Furtividade": 6
},
"resist": "",
"sentidos": "Percepção passiva 12, visão no escuro 9 m",
"nd": "0",
"tracos": [
[
"Compressão",
"Passa por um espaço de até 2,5 cm de largura sem gastar movimento extra."
],
[
"Respirar na Água",
"Só respira debaixo d’água."
]
],
"acoes": [
[
"Tentáculos",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 1 de dano contundente."
]
],
"bonus": [],
"reacoes": [
[
"Nuvem de Tinta (1/dia)",
"Gatilho: uma criatura termina o turno a até 1,5 m dele debaixo d’água. Resposta: solta tinta num Cubo de 1,5 m centrado em si e nada até todo o deslocamento de natação. O Cubo fica totalmente obscurecido por 1 minuto ou até uma corrente forte dispersar a tinta."
]
],
"atk": [
[
"Tentáculos",
"+4",
"1 contundente",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"ra": {
"n": "Rã",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 11,
"pv": "1 (1d4 − 1)",
"hp": 1,
"init": 1,
"desl": "6 m, natação 6 m",
"spd": "6 m · nadar 6",
"ab": [
1,
13,
8,
1,
8,
3
],
"salv": {},
"per": {
"Percepção": 1,
"Furtividade": 3
},
"resist": "",
"sentidos": "Percepção passiva 11, visão no escuro 9 m",
"nd": "0",
"tracos": [
[
"Anfíbio",
"Respira ar e água."
],
[
"Salto Parado",
"Salto em Distância de até 3 m e Salto em Altura de até 1,5 m, com ou sem corrida."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +3, alcance 1,5 m. Acerto: 1 de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+3",
"1 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"texugo": {
"n": "Texugo",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 11,
"pv": "5 (1d4 + 3)",
"hp": 5,
"init": 0,
"desl": "6 m, escavação 1,5 m",
"spd": "6 m · escavar 1,5",
"ab": [
10,
11,
16,
2,
12,
5
],
"salv": {},
"per": {
"Percepção": 3
},
"resist": "venenoso",
"sentidos": "Percepção passiva 13, visão no escuro 9 m",
"nd": "0",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +2, alcance 1,5 m. Acerto: 1 de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+2",
"1 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"aguia": {
"n": "Águia",
"tipo": "Fera Pequena, sem alinhamento",
"size": "Pequeno",
"ca": 12,
"pv": "4 (1d6 + 1)",
"hp": 4,
"init": 2,
"desl": "3 m, voo 18 m",
"spd": "3 m · voar 18",
"ab": [
6,
15,
12,
2,
14,
7
],
"salv": {},
"per": {
"Percepção": 6
},
"resist": "",
"sentidos": "Percepção passiva 16",
"nd": "0",
"tracos": [],
"acoes": [
[
"Garras",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) de dano cortante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Garras",
"+4",
"1d4+2 cortante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"camelo": {
"n": "Camelo",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 10,
"pv": "17 (2d10 + 6)",
"hp": 17,
"init": -1,
"desl": "15 m",
"spd": "15 m",
"ab": [
15,
8,
17,
2,
11,
5
],
"salv": {
"2": 5
},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 10, visão no escuro 18 m",
"nd": "1/8",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) de dano contundente."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"1d4+2 contundente",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"caranguejo-gigante": {
"n": "Caranguejo Gigante",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 15,
"pv": "13 (3d8)",
"hp": 13,
"init": 1,
"desl": "9 m, natação 9 m",
"spd": "9 m · nadar 9",
"ab": [
13,
13,
11,
1,
9,
3
],
"salv": {},
"per": {
"Furtividade": 3
},
"resist": "",
"sentidos": "Percepção passiva 9, visão às cegas 9 m",
"nd": "1/8",
"tracos": [
[
"Anfíbio",
"Respira ar e água."
]
],
"acoes": [
[
"Garra",
"Ataque corpo a corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) de dano contundente. Se o alvo for uma criatura Média ou menor, fica Imobilizado (CD 11 para escapar) por uma das duas garras."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Garra",
"+3",
"1d6+1 contundente",
"Alcance 1,5 m; se o alvo for uma criatura Média ou menor, fica Imobilizado (CD 11 para escapar) por uma das duas garras"
]
],
"fonte": "SRD 5.2"
},
"cobra-venenosa": {
"n": "Cobra Venenosa",
"tipo": "Fera Minúscula, sem alinhamento",
"size": "Minúsculo",
"ca": 12,
"pv": "5 (2d4)",
"hp": 5,
"init": 2,
"desl": "9 m, natação 9 m",
"spd": "9 m · nadar 9",
"ab": [
2,
15,
11,
1,
10,
3
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 10, visão às cegas 3 m",
"nd": "1/8",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) de dano perfurante mais 3 (1d6) de dano venenoso."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"1d4+2 perfurante + 1d6 venenoso",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"doninha-gigante": {
"n": "Doninha Gigante",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 13,
"pv": "9 (2d8)",
"hp": 9,
"init": 3,
"desl": "12 m, escalada 9 m",
"spd": "12 m · escalar 9",
"ab": [
11,
17,
10,
4,
12,
5
],
"salv": {},
"per": {
"Acrobacia": 5,
"Percepção": 3,
"Furtividade": 5
},
"resist": "",
"sentidos": "Percepção passiva 13, visão no escuro 18 m",
"nd": "1/8",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+5",
"1d4+3 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"falcao-de-sangue": {
"n": "Falcão de Sangue",
"tipo": "Fera Pequena, sem alinhamento",
"size": "Pequeno",
"ca": 12,
"pv": "7 (2d6)",
"hp": 7,
"init": 2,
"desl": "3 m, voo 18 m",
"spd": "3 m · voar 18",
"ab": [
6,
14,
10,
3,
14,
5
],
"salv": {},
"per": {
"Percepção": 6
},
"resist": "",
"sentidos": "Percepção passiva 16",
"nd": "1/8",
"tracos": [
[
"Táticas de Matilha",
"Tem Vantagem na jogada de ataque contra uma criatura se pelo menos um aliado estiver a até 1,5 m dela e não estiver Incapacitado."
]
],
"acoes": [
[
"Bico",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) de dano perfurante, ou 6 (1d8 + 2) de dano perfurante se o alvo estiver Ensanguentado."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Bico",
"+4",
"1d4+2 perfurante",
"Alcance 1,5 m; ou 6 (1d8 + 2) de dano perfurante se o alvo estiver Ensanguentado"
]
],
"fonte": "SRD 5.2"
},
"mastim": {
"n": "Mastim",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 12,
"pv": "5 (1d8 + 1)",
"hp": 5,
"init": 2,
"desl": "12 m",
"spd": "12 m",
"ab": [
13,
14,
12,
3,
12,
7
],
"salv": {
"4": 3
},
"per": {
"Percepção": 5
},
"resist": "",
"sentidos": "Percepção passiva 15, visão no escuro 18 m",
"nd": "1/8",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) de dano perfurante. Se o alvo for uma criatura Média ou menor, fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+3",
"1d6+1 perfurante",
"Alcance 1,5 m; se o alvo for uma criatura Média ou menor, fica Caído"
]
],
"fonte": "SRD 5.2"
},
"mula": {
"n": "Mula",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 10,
"pv": "11 (2d8 + 2)",
"hp": 11,
"init": 0,
"desl": "12 m",
"spd": "12 m",
"ab": [
14,
10,
13,
2,
10,
5
],
"salv": {
"0": 4
},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 10",
"nd": "1/8",
"tracos": [
[
"Besta de Carga",
"Conta como um tamanho maior para calcular a capacidade de carga."
]
],
"acoes": [
[
"Cascos",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) de dano contundente."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Cascos",
"+4",
"1d4+2 contundente",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"ponei": {
"n": "Pônei",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 10,
"pv": "11 (2d8 + 2)",
"hp": 11,
"init": 0,
"desl": "12 m",
"spd": "12 m",
"ab": [
15,
10,
13,
2,
11,
7
],
"salv": {
"0": 4
},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 10",
"nd": "1/8",
"tracos": [],
"acoes": [
[
"Cascos",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) de dano contundente."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Cascos",
"+4",
"1d4+2 contundente",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"rato-gigante": {
"n": "Rato Gigante",
"tipo": "Fera Pequena, sem alinhamento",
"size": "Pequeno",
"ca": 13,
"pv": "7 (2d6)",
"hp": 7,
"init": 3,
"desl": "9 m, escalada 9 m",
"spd": "9 m · escalar 9",
"ab": [
7,
16,
11,
2,
10,
4
],
"salv": {
"1": 5
},
"per": {
"Percepção": 2
},
"resist": "",
"sentidos": "Percepção passiva 12, visão no escuro 18 m",
"nd": "1/8",
"tracos": [
[
"Táticas de Matilha",
"Tem Vantagem na jogada de ataque contra uma criatura se pelo menos um aliado estiver a até 1,5 m dela e não estiver Incapacitado."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+5",
"1d4+3 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"alce": {
"n": "Alce",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 10,
"pv": "11 (2d10)",
"hp": 11,
"init": 0,
"desl": "15 m",
"spd": "15 m",
"ab": [
16,
10,
11,
2,
10,
6
],
"salv": {},
"per": {
"Percepção": 2
},
"resist": "",
"sentidos": "Percepção passiva 12, visão no escuro 18 m",
"nd": "1/4",
"tracos": [],
"acoes": [
[
"Marrada",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) de dano contundente. Se o alvo for uma criatura Grande ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 3 (1d6) de dano contundente extra e fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Marrada",
"+5",
"1d6+3 contundente",
"Alcance 1,5 m; se o alvo for uma criatura Grande ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 3 (1d6) de dano contundente extra e fica Caído"
]
],
"fonte": "SRD 5.2"
},
"aranha-lobo-gigante": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"cavalo-de-carga": {
"n": "Cavalo de Carga",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 10,
"pv": "15 (2d10 + 4)",
"hp": 15,
"init": 0,
"desl": "12 m",
"spd": "12 m",
"ab": [
18,
10,
15,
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
"Ataque corpo a corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) de dano contundente."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Cascos",
"+6",
"1d4+4 contundente",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"cavalo-de-montaria": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"centopeia-gigante": {
"n": "Centopeia Gigante",
"tipo": "Fera Pequena, sem alinhamento",
"size": "Pequeno",
"ca": 14,
"pv": "9 (2d6 + 2)",
"hp": 9,
"init": 2,
"desl": "9 m, escalada 9 m",
"spd": "9 m · escalar 9",
"ab": [
5,
14,
12,
1,
7,
3
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 8, visão às cegas 9 m",
"nd": "1/4",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) de dano perfurante. e o alvo fica Envenenado até o início do próximo turno da fera."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"1d4+2 perfurante",
"Alcance 1,5 m; e o alvo fica Envenenado até o início do próximo turno da fera"
]
],
"fonte": "SRD 5.2"
},
"cobra-constritora": {
"n": "Cobra Constritora",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 13,
"pv": "13 (2d10 + 2)",
"hp": 13,
"init": 2,
"desl": "9 m, natação 9 m",
"spd": "9 m · nadar 9",
"ab": [
15,
14,
12,
1,
10,
3
],
"salv": {},
"per": {
"Percepção": 2,
"Furtividade": 4
},
"resist": "",
"sentidos": "Percepção passiva 12, visão às cegas 3 m",
"nd": "1/4",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) de dano perfurante."
],
[
"Constrição",
"Salvaguarda de Força: CD 12, uma criatura Média ou menor que a fera possa ver a até 1,5 m. Falha: 7 (3d4) de dano contundente e o alvo fica Imobilizado (CD 12 para escapar)."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"1d8+2 perfurante",
"Alcance 1,5 m"
],
[
"Constrição",
"CD 12 For",
"3d4 contundente",
"Uma criatura Média ou menor que a fera possa ver a até 1,5 m; o alvo fica Imobilizado (CD 12 para escapar)"
]
],
"fonte": "SRD 5.2"
},
"cobra-venenosa-gigante": {
"n": "Cobra Venenosa Gigante",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 14,
"pv": "11 (2d8 + 2)",
"hp": 11,
"init": 4,
"desl": "12 m, natação 12 m",
"spd": "12 m · nadar 12",
"ab": [
10,
18,
13,
2,
10,
3
],
"salv": {},
"per": {
"Percepção": 2
},
"resist": "",
"sentidos": "Percepção passiva 12, visão às cegas 3 m",
"nd": "1/4",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +6, alcance 3 m. Acerto: 6 (1d4 + 4) de dano perfurante mais 4 (1d8) de dano venenoso."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+6",
"1d4+4 perfurante + 1d8 venenoso",
"Alcance 3 m"
]
],
"fonte": "SRD 5.2"
},
"javali": {
"n": "Javali",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 11,
"pv": "13 (2d8 + 4)",
"hp": 13,
"init": 0,
"desl": "12 m",
"spd": "12 m",
"ab": [
13,
11,
14,
2,
9,
5
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 9",
"nd": "1/4",
"tracos": [
[
"Fúria Ensanguentada",
"Tem Vantagem nas jogadas de ataque enquanto estiver Ensanguentado."
]
],
"acoes": [
[
"Chifrada",
"Ataque corpo a corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) de dano perfurante. Se o alvo for uma criatura Média ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 3 (1d6) de dano perfurante extra e fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Chifrada",
"+3",
"1d6+1 perfurante",
"Alcance 1,5 m; se o alvo for uma criatura Média ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 3 (1d6) de dano perfurante extra e fica Caído"
]
],
"fonte": "SRD 5.2"
},
"lagarto-gigante": {
"n": "Lagarto Gigante",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 12,
"pv": "19 (3d10 + 3)",
"hp": 19,
"init": 1,
"desl": "12 m, escalada 12 m",
"spd": "12 m · escalar 12",
"ab": [
15,
12,
13,
2,
10,
5
],
"salv": {
"1": 3
},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 10, visão no escuro 18 m",
"nd": "1/4",
"tracos": [
[
"Escalada de Aranha",
"Escala superfícies difíceis, inclusive tetos, sem teste de atributo."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"1d8+2 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"morcego-gigante": {
"n": "Morcego Gigante",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 13,
"pv": "22 (4d10)",
"hp": 22,
"init": 3,
"desl": "3 m, voo 18 m",
"spd": "3 m · voar 18",
"ab": [
15,
16,
11,
2,
12,
6
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 11, visão às cegas 36 m",
"nd": "1/4",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+5",
"1d6+3 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"pteranodonte": {
"n": "Pteranodonte",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 13,
"pv": "13 (3d8)",
"hp": 13,
"init": 2,
"desl": "3 m, voo 18 m",
"spd": "3 m · voar 18",
"ab": [
12,
15,
10,
2,
9,
5
],
"salv": {},
"per": {
"Percepção": 1
},
"resist": "",
"sentidos": "Percepção passiva 11",
"nd": "1/4",
"tracos": [
[
"Sobrevoo",
"Não provoca Ataque de Oportunidade ao sair voando do alcance de um inimigo."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"1d8+2 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"ra-gigante": {
"n": "Rã Gigante",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 11,
"pv": "18 (4d8)",
"hp": 18,
"init": 1,
"desl": "9 m, natação 9 m",
"spd": "9 m · nadar 9",
"ab": [
12,
13,
11,
2,
10,
3
],
"salv": {},
"per": {
"Percepção": 2,
"Furtividade": 4
},
"resist": "",
"sentidos": "Percepção passiva 12, visão no escuro 9 m",
"nd": "1/4",
"tracos": [
[
"Anfíbio",
"Respira ar e água."
],
[
"Salto Parado",
"Salto em Distância de até 6 m e Salto em Altura de até 3 m, com ou sem corrida."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +3, alcance 1,5 m. Acerto: 5 (1d6 + 2) de dano perfurante. Se o alvo for uma criatura Média ou menor, fica Imobilizado (CD 11 para escapar)."
],
[
"Engolir",
"Engole um alvo Pequeno ou menor que esteja Imobilizando. Engolido, o alvo deixa de estar Imobilizado, mas fica Cego e Contido, com Cobertura Total contra efeitos de fora. Enquanto tem alguém engolido, não pode usar Mordida. Se a fera morrer, o alvo sai usando 1,5 m de movimento e fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+3",
"1d6+2 perfurante",
"Alcance 1,5 m; se o alvo for uma criatura Média ou menor, fica Imobilizado (CD 11 para escapar)"
]
],
"fonte": "SRD 5.2"
},
"texugo-gigante": {
"n": "Texugo Gigante",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 13,
"pv": "15 (2d8 + 6)",
"hp": 15,
"init": 0,
"desl": "9 m, escavação 3 m",
"spd": "9 m · escavar 3",
"ab": [
13,
10,
17,
2,
12,
5
],
"salv": {},
"per": {
"Percepção": 3
},
"resist": "venenoso",
"sentidos": "Percepção passiva 13, visão no escuro 18 m",
"nd": "1/4",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +3, alcance 1,5 m. Acerto: 6 (2d4 + 1) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+3",
"2d4+1 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"cabra-gigante": {
"n": "Cabra Gigante",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 11,
"pv": "19 (3d10 + 3)",
"hp": 19,
"init": 1,
"desl": "12 m, escalada 9 m",
"spd": "12 m · escalar 9",
"ab": [
17,
13,
12,
3,
12,
6
],
"salv": {
"0": 5
},
"per": {
"Percepção": 3
},
"resist": "",
"sentidos": "Percepção passiva 13, visão no escuro 18 m",
"nd": "1/2",
"tracos": [],
"acoes": [
[
"Marrada",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) de dano contundente. Se o alvo for uma criatura Grande ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 5 (2d4) de dano contundente extra e fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Marrada",
"+5",
"1d6+3 contundente",
"Alcance 1,5 m; se o alvo for uma criatura Grande ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 5 (2d4) de dano contundente extra e fica Caído"
]
],
"fonte": "SRD 5.2"
},
"cavalo-de-guerra": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"cavalo-marinho-gigante": {
"n": "Cavalo-Marinho Gigante",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 14,
"pv": "16 (3d10)",
"hp": 16,
"init": 1,
"desl": "1,5 m, natação 12 m",
"spd": "1,5 m · nadar 12",
"ab": [
15,
12,
11,
2,
12,
5
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 11",
"nd": "1/2",
"tracos": [
[
"Respirar na Água",
"Só respira debaixo d’água."
]
],
"acoes": [
[
"Marrada",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) de dano contundente, ou 11 (2d8 + 2) de dano contundente se a fera tiver se movido 6+ m em linha reta até o alvo imediatamente antes do acerto."
]
],
"bonus": [
[
"Disparada de Bolhas",
"Debaixo d’água, move-se até metade do deslocamento de natação sem provocar Ataques de Oportunidade."
]
],
"reacoes": [],
"atk": [
[
"Marrada",
"+4",
"2d6+2 contundente",
"Alcance 1,5 m; ou 11 (2d8 + 2) de dano contundente se a fera tiver se movido 6+ m em linha reta até o alvo imediatamente antes do acerto"
]
],
"fonte": "SRD 5.2"
},
"crocodilo": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"tubarao-de-recife": {
"n": "Tubarão de Recife",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 12,
"pv": "22 (4d8 + 4)",
"hp": 22,
"init": 2,
"desl": "1,5 m, natação 9 m",
"spd": "1,5 m · nadar 9",
"ab": [
14,
15,
13,
1,
10,
4
],
"salv": {},
"per": {
"Percepção": 2
},
"resist": "",
"sentidos": "Percepção passiva 12, visão às cegas 9 m",
"nd": "1/2",
"tracos": [
[
"Táticas de Matilha",
"Tem Vantagem na jogada de ataque contra uma criatura se pelo menos um aliado estiver a até 1,5 m dela e não estiver Incapacitado."
],
[
"Respirar na Água",
"Só respira debaixo d’água."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"2d4+2 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"urso-negro": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"vespa-gigante": {
"n": "Vespa Gigante",
"tipo": "Fera Média, sem alinhamento",
"size": "Médio",
"ca": 13,
"pv": "22 (5d8)",
"hp": 22,
"init": 2,
"desl": "3 m, voo 15 m",
"spd": "3 m · voar 15",
"ab": [
10,
14,
10,
1,
10,
3
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 10",
"nd": "1/2",
"tracos": [
[
"Sobrevoo",
"Não provoca Ataque de Oportunidade ao sair voando do alcance de um inimigo."
]
],
"acoes": [
[
"Ferrão",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) de dano perfurante mais 5 (2d4) de dano venenoso."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Ferrão",
"+4",
"1d6+2 perfurante + 2d4 venenoso",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"aranha-gigante": {
"n": "Aranha Gigante",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 14,
"pv": "26 (4d10 + 4)",
"hp": 26,
"init": 3,
"desl": "9 m, escalada 9 m",
"spd": "9 m · escalar 9",
"ab": [
14,
16,
12,
2,
11,
4
],
"salv": {},
"per": {
"Percepção": 4,
"Furtividade": 7
},
"resist": "",
"sentidos": "Percepção passiva 14, visão no escuro 18 m",
"nd": "1",
"tracos": [
[
"Escalada de Aranha",
"Escala superfícies difíceis, inclusive tetos, sem teste de atributo."
],
[
"Andar na Teia",
"Ignora as restrições de movimento de teias e sabe onde está qualquer outra criatura em contato com a mesma teia."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) de dano perfurante mais 7 (2d6) de dano venenoso."
],
[
"Teia (Recarga 5–6)",
"Salvaguarda de Destreza: CD 13, uma criatura que a aranha possa ver a até 18 m. Falha: o alvo fica Contido até a teia ser destruída (CA 10; 5 PV; Vulnerabilidade a dano ígneo; Imunidade a dano venenoso e psíquico)."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+5",
"1d8+3 perfurante + 2d6 venenoso",
"Alcance 1,5 m"
],
[
"Teia (Recarga 5–6)",
"CD 13 Des",
"—",
"Uma criatura que a aranha possa ver a até 18 m; o alvo fica Contido até a teia ser destruída (CA 10; 5 PV; vulnerabilidade a dano ígneo; imunidade a dano venenoso e psíquico)"
]
],
"fonte": "SRD 5.2"
},
"hiena-gigante": {
"n": "Hiena Gigante",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 12,
"pv": "45 (6d10 + 12)",
"hp": 45,
"init": 2,
"desl": "15 m",
"spd": "15 m",
"ab": [
16,
14,
14,
2,
12,
7
],
"salv": {},
"per": {
"Percepção": 3
},
"resist": "",
"sentidos": "Percepção passiva 13, visão no escuro 18 m",
"nd": "1",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) de dano perfurante."
]
],
"bonus": [
[
"Fúria Assassina (1/dia)",
"Logo depois de causar dano a uma criatura que já estava Ensanguentada, move-se até metade do deslocamento e faz um ataque de Mordida."
]
],
"reacoes": [],
"atk": [
[
"Mordida",
"+5",
"2d6+3 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"leao": {
"n": "Leão",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 12,
"pv": "22 (4d10)",
"hp": 22,
"init": 2,
"desl": "15 m",
"spd": "15 m",
"ab": [
17,
15,
11,
3,
12,
8
],
"salv": {},
"per": {
"Percepção": 3,
"Furtividade": 4
},
"resist": "",
"sentidos": "Percepção passiva 13, visão no escuro 18 m",
"nd": "1",
"tracos": [
[
"Táticas de Matilha",
"Tem Vantagem na jogada de ataque contra uma criatura se pelo menos um aliado estiver a até 1,5 m dela e não estiver Incapacitado."
],
[
"Salto com Corrida",
"Com 3 m de corrida, faz Salto em Distância de até 7,5 m."
]
],
"acoes": [
[
"Ataques Múltiplos",
"Faz dois ataques de Rasgar. Pode trocar um ataque por um uso de Rugido."
],
[
"Rasgar",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) de dano cortante."
],
[
"Rugido",
"Salvaguarda de Sabedoria: CD 11, uma criatura a até 4,5 m. Falha: o alvo fica Amedrontado até o início do próximo turno da fera."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Rasgar (Ataques Múltiplos)",
"+5",
"1d8+3 cortante",
"Alcance 1,5 m"
],
[
"Rugido",
"CD 11 Sab",
"—",
"Uma criatura a até 4,5 m; o alvo fica Amedrontado até o início do próximo turno da fera"
]
],
"fonte": "SRD 5.2"
},
"lobo-atroz": {
"n": "Lobo Atroz",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 14,
"pv": "22 (3d10 + 6)",
"hp": 22,
"init": 2,
"desl": "15 m",
"spd": "15 m",
"ab": [
17,
15,
15,
3,
12,
7
],
"salv": {},
"per": {
"Percepção": 5,
"Furtividade": 4
},
"resist": "",
"sentidos": "Percepção passiva 15, visão no escuro 18 m",
"nd": "1",
"tracos": [
[
"Táticas de Matilha",
"Tem Vantagem na jogada de ataque contra uma criatura se pelo menos um aliado estiver a até 1,5 m dela e não estiver Incapacitado."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) de dano perfurante. Se o alvo for uma criatura Grande ou menor, fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+5",
"1d10+3 perfurante",
"Alcance 1,5 m; se o alvo for uma criatura Grande ou menor, fica Caído"
]
],
"fonte": "SRD 5.2"
},
"polvo-gigante": {
"n": "Polvo Gigante",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 11,
"pv": "45 (7d10 + 7)",
"hp": 45,
"init": 1,
"desl": "3 m, natação 18 m",
"spd": "3 m · nadar 18",
"ab": [
17,
13,
13,
5,
10,
4
],
"salv": {},
"per": {
"Percepção": 4,
"Furtividade": 5
},
"resist": "",
"sentidos": "Percepção passiva 14, visão no escuro 18 m",
"nd": "1",
"tracos": [
[
"Respirar na Água",
"Só respira debaixo d’água. Fora da água, prende a respiração por 1 hora."
]
],
"acoes": [
[
"Tentáculos",
"Ataque corpo a corpo: +5, alcance 3 m. Acerto: 10 (2d6 + 3) de dano contundente. Se o alvo for uma criatura Média ou menor, fica Imobilizado (CD 13 para escapar) pelos oito tentáculos. Enquanto Imobilizado, o alvo também fica Contido."
]
],
"bonus": [],
"reacoes": [
[
"Nuvem de Tinta (1/dia)",
"Gatilho: sofre dano debaixo d’água. Resposta: solta tinta num Cubo de 3 m centrado em si e nada até todo o deslocamento de natação. O Cubo fica totalmente obscurecido por 1 minuto ou até uma corrente forte dispersar a tinta."
]
],
"atk": [
[
"Tentáculos",
"+5",
"2d6+3 contundente",
"Alcance 3 m; se o alvo for uma criatura Média ou menor, fica Imobilizado (CD 13 para escapar) pelos oito tentáculos. Enquanto Imobilizado, o alvo também fica Contido"
]
],
"fonte": "SRD 5.2"
},
"sapo-gigante": {
"n": "Sapo Gigante",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 11,
"pv": "39 (6d10 + 6)",
"hp": 39,
"init": 1,
"desl": "9 m, natação 9 m",
"spd": "9 m · nadar 9",
"ab": [
15,
13,
13,
2,
10,
3
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 10, visão no escuro 18 m",
"nd": "1",
"tracos": [
[
"Anfíbio",
"Respira ar e água."
],
[
"Salto Parado",
"Salto em Distância de até 6 m e Salto em Altura de até 3 m, com ou sem corrida."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) de dano perfurante mais 5 (2d4) de dano venenoso. Se o alvo for uma criatura Média ou menor, fica Imobilizado (CD 12 para escapar)."
],
[
"Engolir",
"Engole um alvo Médio ou menor que esteja Imobilizando. Engolido, o alvo deixa de estar Imobilizado, mas fica Cego e Contido, com Cobertura Total contra efeitos de fora, e sofre 10 (3d6) de dano ácido no fim de cada turno da fera. Só engole um alvo por vez; se a fera morrer, o alvo sai usando 1,5 m de movimento e fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+4",
"1d6+2 perfurante + 2d4 venenoso",
"Alcance 1,5 m; se o alvo for uma criatura Média ou menor, fica Imobilizado (CD 12 para escapar)"
]
],
"fonte": "SRD 5.2"
},
"tigre": {
"n": "Tigre",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 13,
"pv": "30 (4d10 + 8)",
"hp": 30,
"init": 3,
"desl": "12 m",
"spd": "12 m",
"ab": [
17,
16,
14,
3,
12,
8
],
"salv": {},
"per": {
"Percepção": 3,
"Furtividade": 7
},
"resist": "",
"sentidos": "Percepção passiva 13, visão no escuro 18 m",
"nd": "1",
"tracos": [],
"acoes": [
[
"Rasgar",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) de dano cortante. Se o alvo for uma criatura Grande ou menor, fica Caído."
]
],
"bonus": [
[
"Fuga Ágil",
"Faz a ação Desengajar ou Esconder."
]
],
"reacoes": [],
"atk": [
[
"Rasgar",
"+5",
"2d6+3 cortante",
"Alcance 1,5 m; se o alvo for uma criatura Grande ou menor, fica Caído"
]
],
"fonte": "SRD 5.2"
},
"urso-pardo": {
"n": "Urso Pardo",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 11,
"pv": "22 (3d10 + 6)",
"hp": 22,
"init": 1,
"desl": "12 m, escalada 9 m",
"spd": "12 m · escalar 9",
"ab": [
17,
12,
15,
2,
13,
7
],
"salv": {},
"per": {
"Percepção": 3
},
"resist": "",
"sentidos": "Percepção passiva 13, visão no escuro 18 m",
"nd": "1",
"tracos": [],
"acoes": [
[
"Ataques Múltiplos",
"Faz um ataque de Mordida e um ataque de Garra."
],
[
"Mordida",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) de dano perfurante."
],
[
"Garra",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) de dano cortante. Se o alvo for uma criatura Grande ou menor, fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida (Ataques Múltiplos)",
"+5",
"1d8+3 perfurante",
"Alcance 1,5 m"
],
[
"Garra",
"+5",
"1d4+3 cortante",
"Alcance 1,5 m; se o alvo for uma criatura Grande ou menor, fica Caído"
]
],
"fonte": "SRD 5.2"
},
"alossauro": {
"n": "Alossauro",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 13,
"pv": "51 (6d10 + 18)",
"hp": 51,
"init": 1,
"desl": "18 m",
"spd": "18 m",
"ab": [
19,
13,
17,
2,
12,
5
],
"salv": {},
"per": {
"Percepção": 5
},
"resist": "",
"sentidos": "Percepção passiva 15",
"nd": "2",
"tracos": [],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +6, alcance 1,5 m. Acerto: 15 (2d10 + 4) de dano perfurante."
],
[
"Garras",
"Ataque corpo a corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) de dano cortante. Se o alvo for uma criatura Grande ou menor e a fera tiver se movido 9+ m em linha reta até ele imediatamente antes do acerto, o alvo fica Caído e a fera pode fazer um ataque de Mordida contra ele."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+6",
"2d10+4 perfurante",
"Alcance 1,5 m"
],
[
"Garras",
"+6",
"1d8+4 cortante",
"Alcance 1,5 m; se o alvo for uma criatura Grande ou menor e a fera tiver se movido 9+ m em linha reta até ele imediatamente antes do acerto, o alvo fica Caído e a fera pode fazer um ataque de Mordida contra ele"
]
],
"fonte": "SRD 5.2"
},
"cobra-constritora-gigante": {
"n": "Cobra Constritora Gigante",
"tipo": "Fera Enorme, sem alinhamento",
"size": "Enorme",
"ca": 12,
"pv": "60 (8d12 + 8)",
"hp": 60,
"init": 2,
"desl": "9 m, natação 9 m",
"spd": "9 m · nadar 9",
"ab": [
19,
14,
12,
1,
10,
3
],
"salv": {},
"per": {
"Percepção": 2
},
"resist": "",
"sentidos": "Percepção passiva 12, visão às cegas 3 m",
"nd": "2",
"tracos": [],
"acoes": [
[
"Ataques Múltiplos",
"Faz um ataque de Mordida e usa Constrição."
],
[
"Mordida",
"Ataque corpo a corpo: +6, alcance 3 m. Acerto: 11 (2d6 + 4) de dano perfurante."
],
[
"Constrição",
"Salvaguarda de Força: CD 14, uma criatura Grande ou menor que a fera possa ver a até 3 m. Falha: 13 (2d8 + 4) de dano contundente e o alvo fica Imobilizado (CD 14 para escapar)."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida (Ataques Múltiplos)",
"+6",
"2d6+4 perfurante",
"Alcance 3 m"
],
[
"Constrição",
"CD 14 For",
"2d8+4 contundente",
"Uma criatura Grande ou menor que a fera possa ver a até 3 m; o alvo fica Imobilizado (CD 14 para escapar)"
]
],
"fonte": "SRD 5.2"
},
"javali-gigante": {
"n": "Javali Gigante",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 13,
"pv": "42 (5d10 + 15)",
"hp": 42,
"init": 0,
"desl": "12 m",
"spd": "12 m",
"ab": [
17,
10,
16,
2,
7,
5
],
"salv": {
"0": 5
},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 8",
"nd": "2",
"tracos": [
[
"Fúria Ensanguentada",
"Tem Vantagem nas jogadas de ataque corpo a corpo enquanto estiver Ensanguentado."
]
],
"acoes": [
[
"Chifrada",
"Ataque corpo a corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) de dano perfurante. Se o alvo for uma criatura Grande ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 7 (2d6) de dano perfurante extra e fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Chifrada",
"+5",
"2d6+3 perfurante",
"Alcance 1,5 m; se o alvo for uma criatura Grande ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 7 (2d6) de dano perfurante extra e fica Caído"
]
],
"fonte": "SRD 5.2"
},
"plesiossauro": {
"n": "Plesiossauro",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 13,
"pv": "68 (8d10 + 24)",
"hp": 68,
"init": 2,
"desl": "6 m, natação 12 m",
"spd": "6 m · nadar 12",
"ab": [
18,
15,
16,
2,
12,
5
],
"salv": {},
"per": {
"Percepção": 3,
"Furtividade": 4
},
"resist": "",
"sentidos": "Percepção passiva 13",
"nd": "2",
"tracos": [
[
"Prender a Respiração",
"Prende a respiração por 1 hora."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +6, alcance 3 m. Acerto: 11 (2d6 + 4) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+6",
"2d6+4 perfurante",
"Alcance 3 m"
]
],
"fonte": "SRD 5.2"
},
"rinoceronte": {
"n": "Rinoceronte",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 13,
"pv": "45 (6d10 + 12)",
"hp": 45,
"init": -1,
"desl": "12 m",
"spd": "12 m",
"ab": [
21,
8,
15,
2,
12,
6
],
"salv": {},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 11",
"nd": "2",
"tracos": [],
"acoes": [
[
"Chifrada",
"Ataque corpo a corpo: +7, alcance 1,5 m. Acerto: 14 (2d8 + 5) de dano perfurante. Se o alvo for uma criatura Grande ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 9 (2d8) de dano perfurante extra e fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Chifrada",
"+7",
"2d8+5 perfurante",
"Alcance 1,5 m; se o alvo for uma criatura Grande ou menor e a fera tiver se movido 6+ m em linha reta até ele imediatamente antes do acerto, o alvo sofre 9 (2d8) de dano perfurante extra e fica Caído"
]
],
"fonte": "SRD 5.2"
},
"tigre-dentes-de-sabre": {
"n": "Tigre-Dentes-de-Sabre",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 13,
"pv": "52 (7d10 + 14)",
"hp": 52,
"init": 3,
"desl": "12 m",
"spd": "12 m",
"ab": [
18,
17,
15,
3,
12,
8
],
"salv": {
"0": 6,
"1": 5
},
"per": {
"Percepção": 5,
"Furtividade": 7
},
"resist": "",
"sentidos": "Percepção passiva 15, visão no escuro 18 m",
"nd": "2",
"tracos": [
[
"Salto com Corrida",
"Com 3 m de corrida, faz Salto em Distância de até 7,5 m."
]
],
"acoes": [
[
"Ataques Múltiplos",
"Faz dois ataques de Rasgar."
],
[
"Rasgar",
"Ataque corpo a corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) de dano cortante."
]
],
"bonus": [
[
"Fuga Ágil",
"Faz a ação Desengajar ou Esconder."
]
],
"reacoes": [],
"atk": [
[
"Rasgar (Ataques Múltiplos)",
"+6",
"2d6+4 cortante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"tubarao-cacador": {
"n": "Tubarão Caçador",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 12,
"pv": "45 (6d10 + 12)",
"hp": 45,
"init": 2,
"desl": "1,5 m, natação 12 m",
"spd": "1,5 m · nadar 12",
"ab": [
18,
14,
15,
1,
10,
4
],
"salv": {},
"per": {
"Percepção": 2
},
"resist": "",
"sentidos": "Percepção passiva 12, visão às cegas 18 m",
"nd": "2",
"tracos": [
[
"Respirar na Água",
"Só respira debaixo d’água."
]
],
"acoes": [
[
"Mordida",
"Ataque corpo a corpo: +6 (com Vantagem se o alvo não estiver com todos os PV), alcance 1,5 m. Acerto: 14 (3d6 + 4) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida",
"+6",
"3d6+4 perfurante",
"Alcance 1,5 m; vantagem se o alvo não estiver com todos os PV"
]
],
"fonte": "SRD 5.2"
},
"urso-polar": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"anquilossauro": {
"n": "Anquilossauro",
"tipo": "Fera Enorme, sem alinhamento",
"size": "Enorme",
"ca": 15,
"pv": "68 (8d12 + 16)",
"hp": 68,
"init": 0,
"desl": "9 m",
"spd": "9 m",
"ab": [
19,
11,
15,
2,
12,
5
],
"salv": {
"0": 6
},
"per": {},
"resist": "",
"sentidos": "Percepção passiva 11",
"nd": "3",
"tracos": [],
"acoes": [
[
"Ataques Múltiplos",
"Faz dois ataques de Cauda."
],
[
"Cauda",
"Ataque corpo a corpo: +6, alcance 3 m. Acerto: 9 (1d10 + 4) de dano contundente. Se o alvo for uma criatura Enorme ou menor, fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Cauda (Ataques Múltiplos)",
"+6",
"1d10+4 contundente",
"Alcance 3 m; se o alvo for uma criatura Enorme ou menor, fica Caído"
]
],
"fonte": "SRD 5.2"
},
"baleia-assassina": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"escorpiao-gigante": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"archelon": {
"n": "Archelon",
"tipo": "Fera Enorme, sem alinhamento",
"size": "Enorme",
"ca": 17,
"pv": "90 (12d12 + 12)",
"hp": 90,
"init": 3,
"desl": "6 m, natação 24 m",
"spd": "6 m · nadar 24",
"ab": [
18,
16,
13,
4,
14,
6
],
"salv": {},
"per": {
"Furtividade": 5
},
"resist": "",
"sentidos": "Percepção passiva 12",
"nd": "4",
"tracos": [
[
"Anfíbio",
"Respira ar e água."
]
],
"acoes": [
[
"Ataques Múltiplos",
"Faz dois ataques de Mordida."
],
[
"Mordida",
"Ataque corpo a corpo: +6, alcance 1,5 m. Acerto: 14 (3d6 + 4) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida (Ataques Múltiplos)",
"+6",
"3d6+4 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"elefante": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"hipopotamo": {
"n": "Hipopótamo",
"tipo": "Fera Grande, sem alinhamento",
"size": "Grande",
"ca": 14,
"pv": "82 (11d10 + 22)",
"hp": 82,
"init": -2,
"desl": "9 m, natação 9 m",
"spd": "9 m · nadar 9",
"ab": [
21,
7,
15,
2,
12,
4
],
"salv": {
"0": 7
},
"per": {
"Percepção": 3
},
"resist": "",
"sentidos": "Percepção passiva 13",
"nd": "4",
"tracos": [
[
"Prender a Respiração",
"Prende a respiração por 10 minutos."
]
],
"acoes": [
[
"Ataques Múltiplos",
"Faz dois ataques de Mordida."
],
[
"Mordida",
"Ataque corpo a corpo: +7, alcance 1,5 m. Acerto: 16 (2d10 + 5) de dano perfurante."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida (Ataques Múltiplos)",
"+7",
"2d10+5 perfurante",
"Alcance 1,5 m"
]
],
"fonte": "SRD 5.2"
},
"crocodilo-gigante": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"triceratopo": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"tubarao-gigante": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"lula-gigante": {
"n": "Lula Gigante",
"tipo": "Fera Enorme, sem alinhamento",
"size": "Enorme",
"ca": 12,
"pv": "120 (16d12 + 16)",
"hp": 120,
"init": 2,
"desl": "1,5 m, natação 24 m",
"spd": "1,5 m · nadar 24",
"ab": [
23,
14,
12,
5,
11,
4
],
"salv": {
"0": 9,
"1": 5
},
"per": {
"Percepção": 6
},
"resist": "",
"sentidos": "Percepção passiva 16, visão no escuro 36 m",
"nd": "6",
"tracos": [
[
"Respirar na Água",
"Só respira debaixo d’água."
]
],
"acoes": [
[
"Ataques Múltiplos",
"Faz um ataque de Mordida e um ataque de Tentáculo."
],
[
"Mordida",
"Ataque corpo a corpo: +9, alcance 1,5 m. Acerto: 28 (4d10 + 6) de dano perfurante."
],
[
"Tentáculo",
"Ataque corpo a corpo: +9, alcance 4,5 m. Acerto: 19 (3d8 + 6) de dano contundente. Se o alvo for uma criatura Enorme ou menor, fica Imobilizado (CD 16 para escapar) por um dos dois tentáculos, e a lula pode puxá-lo até 3 m em linha reta para perto de si."
]
],
"bonus": [],
"reacoes": [
[
"Nuvem de Tinta (1/dia)",
"Gatilho: sofre dano debaixo d’água. Resposta: solta tinta num cubo de 4,5 m centrado em si e nada até todo o deslocamento de natação. O cubo fica totalmente obscurecido por 1 minuto ou até uma corrente forte dispersar a tinta."
]
],
"atk": [
[
"Mordida (Ataques Múltiplos)",
"+9",
"4d10+6 perfurante",
"Alcance 1,5 m"
],
[
"Tentáculo",
"+9",
"3d8+6 contundente",
"Alcance 4,5 m; enorme ou menor fica Imobilizado (CD 16) e é puxado até 3 m"
]
],
"fonte": "Livro dos Monstros"
},
"mamute": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"macaco-gigante": {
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
],
"reacoes": [],
"fonte": "Livro dos Monstros"
},
"tiranossauro-rex": {
"n": "Tiranossauro Rex",
"tipo": "Fera Enorme, sem alinhamento",
"size": "Enorme",
"ca": 13,
"pv": "136 (13d12 + 52)",
"hp": 136,
"init": 3,
"desl": "15 m",
"spd": "15 m",
"ab": [
25,
10,
19,
2,
12,
9
],
"salv": {
"0": 10,
"4": 4
},
"per": {
"Percepção": 4
},
"resist": "",
"sentidos": "Percepção passiva 14",
"nd": "8",
"tracos": [],
"acoes": [
[
"Ataques Múltiplos",
"Faz um ataque de Mordida e um ataque de Cauda."
],
[
"Mordida",
"Ataque corpo a corpo: +10, alcance 3 m. Acerto: 33 (4d12 + 7) de dano perfurante. Se o alvo for uma criatura Grande ou menor, fica Imobilizado (CD 17 para escapar). Enquanto Imobilizado, o alvo também fica Contido e não pode ser alvo da Cauda."
],
[
"Cauda",
"Ataque corpo a corpo: +10, alcance 4,5 m. Acerto: 25 (4d8 + 7) de dano contundente. Se o alvo for uma criatura Enorme ou menor, fica Caído."
]
],
"bonus": [],
"reacoes": [],
"atk": [
[
"Mordida (Ataques Múltiplos)",
"+10",
"4d12+7 perfurante",
"Alcance 3 m; se o alvo for uma criatura Grande ou menor, fica Imobilizado (CD 17 para escapar). Enquanto Imobilizado, o alvo também fica Contido e não pode ser alvo da Cauda"
],
[
"Cauda",
"+10",
"4d8+7 contundente",
"Alcance 4,5 m; se o alvo for uma criatura Enorme ou menor, fica Caído"
]
],
"fonte": "SRD 5.2"
}
};
