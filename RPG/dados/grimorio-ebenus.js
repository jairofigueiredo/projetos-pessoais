// Grimório de Ebenus (gerado a partir da planilha do claude.ai).
window.GRIMORIO = {
 "id": "ebenus",
 "nome": "Ebenus",
 "limitePreparadas": 11,
 "limiteTruques": 4,
 "espacos": [
  4,
  3,
  3,
  1
 ],
 "notas": [
  "V = palavras faladas em voz alta · S = gesto com uma mão livre · M = material (o foco substitui o material sem custo)",
  "Vezes = quantas vezes você planeja conjurar no dia; a Ficha mostra um losango para riscar a cada uso.",
  "Duração: 1 rodada = 6 s; \"Até\" = concentração, pode acabar antes. Uma magia de círculo menor pode usar um espaço maior, por isso a situação confere de cima para baixo.",
  "CD 15 · ataque +7 (16 · +8 empunhando a Foice Lunar). As magias sempre preparadas não contam nas 11, mas os usos delas gastam espaço."
 ],
 "termos": [
  [
   "Resistência",
   "O dano daquele tipo é reduzido à metade, arredondando para baixo. Um golpe de 13 vira 6."
  ],
  [
   "Imunidade",
   "Não sofre nenhum dano daquele tipo, ou não pode receber aquela condição."
  ],
  [
   "Vulnerabilidade",
   "O dano daquele tipo é dobrado."
  ],
  [
   "Vantagem / desvantagem",
   "Role 2d20 e fique com o maior (vantagem) ou o menor (desvantagem). Uma vantagem e uma desvantagem se anulam."
  ],
  [
   "Salvaguarda (CD 15)",
   "O alvo rola 1d20 + o modificador pedido e precisa tirar 15 ou mais para resistir. Empunhando a Foice Lunar, a CD é 16."
  ],
  [
   "Ataque com magia (+7)",
   "Você rola 1d20 + 7 contra a CA do alvo. Empunhando a Foice Lunar, +8. Um 20 natural é crítico: dobra os dados de dano."
  ],
  [
   "Concentração",
   "Só uma magia de concentração por vez. Ao sofrer dano, faça salvaguarda de Constituição CD 10 ou metade do dano (máximo 30); falhou, a magia acaba. Com Conjurador de Guerra, você rola com vantagem."
  ],
  [
   "PV temporários",
   "Uma reserva que absorve o dano antes dos seus PV. Não somam entre si (fica o maior) e não são curados por magia."
  ],
  [
   "Terreno difícil",
   "Cada 1,5 m de movimento custa 3 m de deslocamento."
  ],
  [
   "Levemente obscurecida",
   "Penumbra ou névoa fina: desvantagem em Sabedoria (Percepção) que dependa da visão."
  ],
  [
   "Muito obscurecida",
   "Escuridão ou névoa densa: quem tenta ver algo lá dentro fica, na prática, Cego para isso."
  ],
  [
   "Agarrado",
   "Deslocamento 0 e desvantagem em ataques contra quem não for quem o agarra. Quem agarra pode arrastá-lo. Para escapar: teste de Força (Atletismo) ou Destreza (Acrobacia) contra a CD."
  ],
  [
   "Amedrontado",
   "Desvantagem em testes e ataques enquanto vê a fonte do medo, e não pode se aproximar dela por vontade própria."
  ],
  [
   "Caído",
   "Só rasteja (custa o dobro) ou gasta metade do deslocamento para levantar. Desvantagem nos próprios ataques. Ataques contra ele a até 1,5 m têm vantagem; de mais longe, desvantagem."
  ],
  [
   "Cego",
   "Falha em testes que dependem da visão. Ataques contra ele têm vantagem; os ataques dele têm desvantagem."
  ],
  [
   "Contido",
   "Deslocamento 0. Ataques contra ele têm vantagem, os dele têm desvantagem, e tem desvantagem em salvaguardas de Destreza."
  ],
  [
   "Enfeitiçado",
   "Não pode atacar nem mirar com efeitos nocivos quem o enfeitiçou, e quem o enfeitiçou tem vantagem em testes para interagir socialmente com ele."
  ],
  [
   "Envenenado",
   "Desvantagem em jogadas de ataque e em testes de atributo."
  ],
  [
   "Incapacitado",
   "Não pode usar ação, ação bônus nem reação, nem falar, e perde a concentração."
  ],
  [
   "Inconsciente",
   "Incapacitado e Caído, larga o que segura, falha em salvaguardas de Força e Destreza; ataques contra ele têm vantagem, e um acerto a até 1,5 m é crítico."
  ],
  [
   "Invisível",
   "Não pode ser visto sem magia ou sentidos especiais. Ataques contra ele têm desvantagem e os dele têm vantagem."
  ],
  [
   "Paralisado",
   "Incapacitado e com deslocamento 0, falha em salvaguardas de Força e Destreza; ataques contra ele têm vantagem, e um acerto a até 1,5 m é crítico."
  ],
  [
   "Surdo",
   "Não ouve e falha em testes que dependem da audição."
  ],
  [
   "Círculo maior",
   "Conjurar a magia com um espaço de círculo acima do mínimo; o efeito cresce como indicado em cada magia."
  ]
 ],
 "magias": [
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Arte Druídica",
   "circulo": "Truque",
   "efeito": {
    "m": "Escolha um efeito: prevê o clima do local nas próximas 24 h; faz uma flor desabrochar ou uma semente brotar; cria um efeito sensorial inofensivo (folhas caindo, cheiro de terra) num cubo de 1,5 m; ou acende/apaga uma vela, tocha ou fogueira pequena. Sem dano e sem teste.",
    "ft": "Escolha um efeito: prevê o clima do local nas próximas 24 h; faz uma flor desabrochar ou uma semente brotar; cria um efeito sensorial inofensivo (folhas caindo, cheiro de terra) num cubo de 5 pés; ou acende/apaga uma vela, tocha ou fogueira pequena. Sem dano e sem teste."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": {
    "m": "Um objeto ou um cubo de 1,5 m",
    "ft": "Um objeto ou um cubo de 5 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Folha que sabe do vento, conta-me o amanhã.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Bordão Místico",
   "circulo": "Truque",
   "efeito": "Seu bordão ou clava fica mágico. Nos ataques com ele, use Sabedoria (+4) no acerto e no dano: ataque +7, dano 1d10 + 4 contundente (o dado vira d10 no nível 5). Pode trocar o tipo de dano para força. Acaba se você soltar a arma.",
   "tempo": "Ação bônus",
   "alcance": "Toque",
   "alvos": "Seu bordão ou clava",
   "v": "V",
   "s": "S",
   "m": "Visco",
   "palavras": "Madeira viva, desperta e golpeia.",
   "duracao": "1 minuto (10 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Rajada de Veneno",
   "circulo": "Truque",
   "efeito": "Ataque à distância com magia (+7) contra uma criatura. Acerto: 2d12 + 4 de veneno (+4 da Conjuração Potente). Muitas criaturas resistem ou são imunes a veneno.",
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Da seiva amarga, o espinho invisível.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Necromancia"
  },
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Chicote de Espinhos",
   "circulo": "Truque",
   "efeito": {
    "m": "Ataque corpo a corpo com magia (+7), com alcance de 9 m. Acerto: 2d6 + 4 perfurante e, se o alvo for Grande ou menor, você o puxa até 3 m na sua direção.",
    "ft": "Ataque corpo a corpo com magia (+7), com alcance de 30 pés. Acerto: 2d6 + 4 perfurante e, se o alvo for Grande ou menor, você o puxa até 10 pés na sua direção."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "Caule com espinhos",
   "palavras": "Ramo faminto, traz-me o que se afasta.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Reparar",
   "circulo": "Truque",
   "efeito": {
    "m": "Repara uma única quebra ou rasgo de até 30 cm num objeto (corrente, chave, roupa, odre). Não recupera um item mágico destruído.",
    "ft": "Repara uma única quebra ou rasgo de até 1 pé num objeto (corrente, chave, roupa, odre). Não recupera um item mágico destruído."
   },
   "tempo": "1 minuto",
   "alcance": "Toque",
   "alvos": "1 objeto",
   "v": "V",
   "s": "S",
   "m": "Dois ímãs",
   "palavras": "O que se partiu, a raiz reúne.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Elementalismo",
   "circulo": "Truque",
   "efeito": {
    "m": "Efeito elemental menor num cubo de 1,5 m: brisa que agita objetos leves, nuvem de poeira ou névoa, faíscas que acendem algo inflamável, ou moldar terra, areia ou água numa forma simples por 1 hora. Sem dano.",
    "ft": "Efeito elemental menor num cubo de 5 pés: brisa que agita objetos leves, nuvem de poeira ou névoa, faíscas que acendem algo inflamável, ou moldar terra, areia ou água numa forma simples por 1 hora. Sem dano."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": {
    "m": "Um cubo de 1,5 m",
    "ft": "Um cubo de 5 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Ar, terra, fogo e água: obedeçam em pequeno.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Trovão",
   "circulo": "Truque",
   "efeito": {
    "m": "Toda criatura a até 1,5 m de você faz salvaguarda de Constituição (CD 15). Falha: 2d6 + 4 de trovão. Sucesso: nada. O estrondo é ouvido a 30 m.",
    "ft": "Toda criatura a até 5 pés de você faz salvaguarda de Constituição (CD 15). Falha: 2d6 + 4 de trovão. Sucesso: nada. O estrondo é ouvido a 100 pés."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (emanação 1,5 m)",
    "ft": "Pessoal (emanação 5 pés)"
   },
   "alvos": {
    "m": "Toda criatura a até 1,5 m de você",
    "ft": "Toda criatura a até 5 pés de você"
   },
   "v": "—",
   "s": "S",
   "m": "—",
   "palavras": "Sem palavras: o estalo nasce do gesto.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Fagulha Estelar",
   "circulo": "Truque",
   "efeito": {
    "m": "Ataque à distância com magia (+7). Acerto: 2d8 + 4 radiante, e o alvo emite luz fraca num raio de 3 m e não pode ficar Invisível até o fim do seu próximo turno.",
    "ft": "Ataque à distância com magia (+7). Acerto: 2d8 + 4 radiante, e o alvo emite luz fraca num raio de 10 pés e não pode ficar Invisível até o fim do seu próximo turno."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Estrela errante, marca quem se esconde.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Mensagem",
   "circulo": "Truque",
   "efeito": {
    "m": "Você aponta para uma criatura e sussurra uma mensagem; só ela ouve e pode responder num sussurro. Passa por frestas, mas não por 30 cm de pedra, 2,5 cm de metal comum, chumbo ou 90 cm de madeira.",
    "ft": "Você aponta para uma criatura e sussurra uma mensagem; só ela ouve e pode responder num sussurro. Passa por frestas, mas não por 1 pé de pedra, 1 pol. de metal comum, chumbo ou 3 pés de madeira."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "36 m",
    "ft": "120 pés"
   },
   "alvos": "1 criatura",
   "v": "—",
   "s": "S",
   "m": "Fio de cobre",
   "palavras": "Sem palavras: o sussurro viaja pelo gesto.",
   "duracao": "1 rodada (6 segundos)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Orientação",
   "circulo": "Truque",
   "efeito": "Escolha uma perícia. Uma criatura voluntária que você toca soma 1d4 a cada teste de atributo com essa perícia enquanto a magia durar.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Que a mata guie tua mão.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Acudir os Moribundos",
   "circulo": "Truque",
   "efeito": {
    "m": "Uma criatura com 0 PV fica Estável: para de fazer salvaguardas contra a morte, mas não recupera PV. No nível 5, o alcance dobra para 9 m.",
    "ft": "Uma criatura com 0 PV fica Estável: para de fazer salvaguardas contra a morte, mas não recupera PV. No nível 5, o alcance dobra para 30 pés."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "4,5 m",
    "ft": "15 pés"
   },
   "alvos": "1 criatura com 0 PV",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Ainda não é tua hora. Fica.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Necromancia"
  },
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Criar Chamas",
   "circulo": "Truque",
   "efeito": {
    "m": "Uma chama surge na sua mão: luz plena num raio de 6 m e fraca por mais 6 m. Como ação Mágica, você a arremessa: ataque à distância com magia (+7) a até 18 m, 2d8 + 4 de fogo. A magia acaba ao arremessar.",
    "ft": "Uma chama surge na sua mão: luz plena num raio de 20 pés e fraca por mais 20 pés. Como ação Mágica, você a arremessa: ataque à distância com magia (+7) a até 60 pés, 2d8 + 4 de fogo. A magia acaba ao arremessar."
   },
   "tempo": "Ação bônus",
   "alcance": "Pessoal",
   "alvos": "1 criatura (ao arremessar)",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Brasa do sol guardado, acorda na minha palma.",
   "duracao": "10 minutos (100 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Resistência",
   "circulo": "Truque",
   "efeito": "Escolha um tipo de dano. Quando a criatura tocada sofrer dano desse tipo, reduz o dano em 1d4, uma vez por turno.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Casca sobre a pele, raiz sob os pés.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Raio de Gelo",
   "circulo": "Truque",
   "efeito": {
    "m": "Ataque à distância com magia (+7). Acerto: 2d8 + 4 de frio e o deslocamento do alvo cai 3 m até o início do seu próximo turno.",
    "ft": "Ataque à distância com magia (+7). Acerto: 2d8 + 4 de frio e o deslocamento do alvo cai 10 pés até o início do seu próximo turno."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Sopro do inverno, prende teus passos.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Sempre preparada (terreno Polar)",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Raio de Fogo",
   "circulo": "Truque",
   "efeito": {
    "m": "Ataque à distância com magia (+7), alcance 36 m. Acerto: 2d10 + 4 de fogo. Um objeto inflamável que ninguém segura pega fogo.",
    "ft": "Ataque à distância com magia (+7), alcance 120 pés. Acerto: 2d10 + 4 de fogo. Um objeto inflamável que ninguém segura pega fogo."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "36 m",
    "ft": "120 pés"
   },
   "alvos": "1 criatura ou objeto",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Areia ardente, voa!",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Terreno Árido",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Toque Chocante",
   "circulo": "Truque",
   "efeito": "Ataque corpo a corpo com magia (+7). Acerto: 2d8 + 4 de relâmpago e o alvo não pode fazer ataques de oportunidade até o início do turno dele.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Trovão na ponta da garra.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Terreno Temperado",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Bolha Ácida",
   "circulo": "Truque",
   "efeito": {
    "m": "Esfera de 1,5 m de raio a até 18 m: cada criatura nela faz salvaguarda de Destreza (CD 15). Falha: 2d6 + 4 de ácido. Sucesso: nada.",
    "ft": "Esfera de 5 pés de raio a até 60 pés: cada criatura nela faz salvaguarda de Destreza (CD 15). Falha: 2d6 + 4 de ácido. Sucesso: nada."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": {
    "m": "Toda criatura na esfera de 1,5 m",
    "ft": "Toda criatura na esfera de 5 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Orvalho podre, cai sobre ti.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Terreno Tropical",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Amizade Animal",
   "circulo": "1º",
   "efeito": "Uma Fera que você vê faz salvaguarda de Sabedoria (CD 15). Falha: fica Enfeitiçada por você pela duração. Acaba se você ou um aliado a ferir. Círculo maior: +1 Fera por círculo.",
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 Fera (+1 por círculo acima do 1º)",
   "v": "V",
   "s": "S",
   "m": "Um pouco de comida",
   "palavras": "Irmão de pelo, não temas o meu sangue.",
   "duracao": "24 horas",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Encantamento"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Bom Fruto",
   "circulo": "1º",
   "efeito": "Surgem 10 frutos. Comer um (ação bônus) cura 1 PV e alimenta por um dia inteiro. Os frutos murcham em 24 horas.",
   "tempo": "Ação",
   "alcance": "Pessoal",
   "alvos": "Quem comer os 10 frutos",
   "v": "V",
   "s": "S",
   "m": "Raminho de visco",
   "palavras": "Terra, dá o que for preciso e nada além.",
   "duracao": "24 horas",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": 1,
   "nome": "Emaranhar",
   "circulo": "1º",
   "efeito": {
    "m": "Quadrado de 6 m a até 27 m vira terreno difícil. Cada criatura na área faz salvaguarda de Força (CD 15); falha = Contida. Ela pode usar a ação para um teste de Força (Atletismo) contra CD 15 para se soltar.",
    "ft": "Quadrado de 20 pés a até 90 pés vira terreno difícil. Cada criatura na área faz salvaguarda de Força (CD 15); falha = Contida. Ela pode usar a ação para um teste de Força (Atletismo) contra CD 15 para se soltar."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "27 m",
    "ft": "90 pés"
   },
   "alvos": {
    "m": "Toda criatura no quadrado de 6 m",
    "ft": "Toda criatura no quadrado de 20 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Raízes, segurem quem pisa sem licença.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Criar ou Destruir Água",
   "circulo": "1º",
   "efeito": {
    "m": "Cria até cerca de 40 L de água limpa num recipiente, ou como chuva num cubo de 9 m que apaga chamas expostas. Ou destrói até 40 L de água, ou névoa num cubo de 9 m. Círculo maior: +40 L por círculo.",
    "ft": "Cria até cerca de 40 L de água limpa num recipiente, ou como chuva num cubo de 30 pés que apaga chamas expostas. Ou destrói até 40 L de água, ou névoa num cubo de 30 pés. Círculo maior: +40 L por círculo."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "Área ou recipiente",
   "v": "V",
   "s": "S",
   "m": "Mistura de água e areia",
   "palavras": "Nuvem, entrega. Poça, devolve.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": true,
   "vezes": 2,
   "nome": "Curar Ferimentos",
   "circulo": "1º",
   "efeito": "Uma criatura que você toca recupera 2d8 + 4 PV (mais 1d4 com a Foice Lunar). Círculo maior: +2d8 por círculo.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Fecha, carne. Volta, ciclo.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Detectar Magia",
   "circulo": "1º",
   "efeito": {
    "m": "Você sente magia a até 9 m. Como ação Mágica, vê uma aura em volta de cada criatura ou objeto mágico visível e descobre a escola da magia. Bloqueado por 30 cm de pedra, 2,5 cm de metal comum, chumbo ou 90 cm de madeira.",
    "ft": "Você sente magia a até 30 pés. Como ação Mágica, vê uma aura em volta de cada criatura ou objeto mágico visível e descobre a escola da magia. Bloqueado por 1 pé de pedra, 1 pol. de metal comum, chumbo ou 3 pés de madeira."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (9 m)",
    "ft": "Pessoal (30 pés)"
   },
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Mostra-me o fio que não é da floresta.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Detectar Veneno e Doença",
   "circulo": "1º",
   "efeito": {
    "m": "Você sente a presença e a localização de venenos, criaturas venenosas e doenças a até 9 m, e identifica o tipo de cada um. Mesmos bloqueios de Detectar Magia.",
    "ft": "Você sente a presença e a localização de venenos, criaturas venenosas e doenças a até 30 pés, e identifica o tipo de cada um. Mesmos bloqueios de Detectar Magia."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (9 m)",
    "ft": "Pessoal (30 pés)"
   },
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "Folha de teixo",
   "palavras": "Folha de teixo, aponta a morte suja.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Enfeitiçar Pessoa",
   "circulo": "1º",
   "efeito": "Um humanoide faz salvaguarda de Sabedoria (CD 15), com vantagem se você ou aliados estão lutando com ele. Falha: Enfeitiçado até a magia acabar ou até você ou um aliado o ferir. Ao final, ele sabe que foi enfeitiçado. Círculo maior: +1 alvo por círculo.",
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 humanoide (+1 por círculo acima do 1º)",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Ouve a voz do bosque e descansa a lâmina.",
   "duracao": "1 hora (600 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Encantamento"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Faca de Gelo",
   "circulo": "1º",
   "efeito": {
    "m": "Ataque à distância com magia (+7): acerto causa 1d10 perfurante. Acertando ou não, o gelo explode: o alvo e cada criatura a até 1,5 m dele fazem Destreza (CD 15) ou sofrem 2d6 de frio. Círculo maior: +1d6 de frio.",
    "ft": "Ataque à distância com magia (+7): acerto causa 1d10 perfurante. Acertando ou não, o gelo explode: o alvo e cada criatura a até 5 pés dele fazem Destreza (CD 15) ou sofrem 2d6 de frio. Círculo maior: +1d6 de frio."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": {
    "m": "1 criatura + toda criatura a até 1,5 m dela",
    "ft": "1 criatura + toda criatura a até 5 pés dela"
   },
   "v": "—",
   "s": "S",
   "m": "Gota de água ou gelo",
   "palavras": "Sem palavras: o gelo nasce do gesto.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Falar com Animais",
   "circulo": "1º",
   "efeito": "Você entende Feras e conversa com elas. A maioria sabe pouco, mas conta o que viu ou farejou por perto no último dia.",
   "tempo": "Ação",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Abre-se a língua sem palavras.",
   "duracao": "10 minutos (100 rodadas)",
   "conc": false,
   "ritual": true,
   "origem": "Sempre preparada (Druídico)",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Fogo das Fadas",
   "circulo": "1º",
   "efeito": {
    "m": "Cubo de 6 m: cada criatura faz salvaguarda de Destreza (CD 15). Falha: fica contornada de luz fraca, não pode ficar Invisível, e ataques contra ela têm vantagem.",
    "ft": "Cubo de 20 pés: cada criatura faz salvaguarda de Destreza (CD 15). Falha: fica contornada de luz fraca, não pode ficar Invisível, e ataques contra ela têm vantagem."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": {
    "m": "Toda criatura no cubo de 6 m",
    "ft": "Toda criatura no cubo de 20 pés"
   },
   "v": "V",
   "s": "—",
   "m": "—",
   "palavras": "Luz do sereno, revela!",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Névoa Obscurecente",
   "circulo": "1º",
   "efeito": {
    "m": "Esfera de névoa com 6 m de raio: a área fica Muito Obscurecida. Um vento forte (como Lufada de Vento) dispersa a névoa. Círculo maior: +6 m de raio por círculo.",
    "ft": "Esfera de névoa com 20 pés de raio: a área fica Muito Obscurecida. Um vento forte (como Lufada de Vento) dispersa a névoa. Círculo maior: +20 pés de raio por círculo."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "36 m",
    "ft": "120 pés"
   },
   "alvos": {
    "m": "Área (esfera de 6 m)",
    "ft": "Área (esfera de 20 pés)"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Bruma da clareira, cobre-nos.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Sempre preparada (terreno Polar)",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Onda Trovejante",
   "circulo": "1º",
   "efeito": {
    "m": "Cubo de 4,5 m saindo de você: cada criatura faz salvaguarda de Constituição (CD 15). Falha: 2d8 de trovão e é empurrada 3 m. Sucesso: metade do dano, sem empurrão. O estrondo é ouvido a 90 m. Círculo maior: +1d8.",
    "ft": "Cubo de 15 pés saindo de você: cada criatura faz salvaguarda de Constituição (CD 15). Falha: 2d8 de trovão e é empurrada 10 pés. Sucesso: metade do dano, sem empurrão. O estrondo é ouvido a 300 pés. Círculo maior: +1d8."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (cubo 4,5 m)",
    "ft": "Pessoal (cubo 15 pés)"
   },
   "alvos": {
    "m": "Toda criatura no cubo de 4,5 m",
    "ft": "Toda criatura no cubo de 15 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Para trás, em nome da tempestade!",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Palavra Curativa",
   "circulo": "1º",
   "efeito": {
    "m": "Uma criatura que você vê a até 18 m recupera 2d4 + 4 PV (mais 1d4 com a Foice Lunar). Por ser ação bônus, levanta um aliado caído e você ainda usa a ação. Círculo maior: +2d4 por círculo.",
    "ft": "Uma criatura que você vê a até 60 pés recupera 2d4 + 4 PV (mais 1d4 com a Foice Lunar). Por ser ação bônus, levanta um aliado caído e você ainda usa a ação. Círculo maior: +2d4 por círculo."
   },
   "tempo": "Ação bônus",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": "1 criatura",
   "v": "V",
   "s": "—",
   "m": "—",
   "palavras": "Levanta-te. A colheita ainda não é tua.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Passos Largos",
   "circulo": "1º",
   "efeito": {
    "m": "O deslocamento da criatura tocada aumenta em 3 m. Círculo maior: +1 alvo por círculo.",
    "ft": "O deslocamento da criatura tocada aumenta em 10 pés. Círculo maior: +1 alvo por círculo."
   },
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura (+1 por círculo acima do 1º)",
   "v": "V",
   "s": "S",
   "m": "Pitada de terra",
   "palavras": "Pés de cervo, estrada curta.",
   "duracao": "1 hora (600 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Proteção Contra o Bem e o Mal",
   "circulo": "1º",
   "efeito": "Contra Aberrações, Celestiais, Elementais, Feéricos, Ínferos e Mortos-Vivos: eles têm desvantagem nos ataques contra o alvo, e o alvo não pode ser Enfeitiçado, Amedrontado ou possuído por eles.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária",
   "v": "V",
   "s": "S",
   "m": "Água benta de 25+ po, consumida",
   "palavras": "O que não nasceu deste mundo não te toca.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Purificar Alimentos e Bebidas",
   "circulo": "1º",
   "efeito": {
    "m": "Toda comida e bebida não mágica numa esfera de 1,5 m fica livre de veneno e podridão.",
    "ft": "Toda comida e bebida não mágica numa esfera de 5 pés fica livre de veneno e podridão."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "3 m",
    "ft": "10 pés"
   },
   "alvos": {
    "m": "Comida e bebida na esfera de 1,5 m",
    "ft": "Comida e bebida na esfera de 5 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Limpa o fruto, limpa a fonte.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Salto",
   "circulo": "1º",
   "efeito": {
    "m": "Uma vez por turno, o alvo pode saltar até 9 m gastando só 3 m de deslocamento. Círculo maior: +1 alvo por círculo.",
    "ft": "Uma vez por turno, o alvo pode saltar até 30 pés gastando só 10 pés de deslocamento. Círculo maior: +1 alvo por círculo."
   },
   "tempo": "Ação bônus",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária (+1 por círculo acima do 1º)",
   "v": "V",
   "s": "S",
   "m": "Perna de gafanhoto",
   "palavras": "Pernas de gafanhoto, céu perto.",
   "duracao": "1 minuto (10 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Mãos Flamejantes",
   "circulo": "1º",
   "efeito": {
    "m": "Cone de 4,5 m: cada criatura faz salvaguarda de Destreza (CD 15). Falha: 3d6 de fogo. Sucesso: metade. Objetos inflamáveis soltos pegam fogo. Círculo maior: +1d6.",
    "ft": "Cone de 15 pés: cada criatura faz salvaguarda de Destreza (CD 15). Falha: 3d6 de fogo. Sucesso: metade. Objetos inflamáveis soltos pegam fogo. Círculo maior: +1d6."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (cone 4,5 m)",
    "ft": "Pessoal (cone 15 pés)"
   },
   "alvos": {
    "m": "Toda criatura no cone de 4,5 m",
    "ft": "Toda criatura no cone de 15 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Deserto, abre a boca!",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Terreno Árido",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Sono",
   "circulo": "1º",
   "efeito": {
    "m": "Esfera de 1,5 m de raio a até 18 m: cada criatura escolhida faz Sabedoria (CD 15). Falha: Incapacitada até o fim do seu próximo turno; então repete a salvaguarda e, se falhar de novo, fica Inconsciente até a magia acabar, sofrer dano ou alguém a sacudir. Quem não dorme ou é imune a Exaustão passa automaticamente.",
    "ft": "Esfera de 5 pés de raio a até 60 pés: cada criatura escolhida faz Sabedoria (CD 15). Falha: Incapacitada até o fim do seu próximo turno; então repete a salvaguarda e, se falhar de novo, fica Inconsciente até a magia acabar, sofrer dano ou alguém a sacudir. Quem não dorme ou é imune a Exaustão passa automaticamente."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": {
    "m": "As criaturas que você escolher na esfera de 1,5 m",
    "ft": "As criaturas que você escolher na esfera de 5 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Areia ou pétalas de rosa",
   "palavras": "Dorme como a semente no inverno.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Terreno Temperado",
   "escola": "Encantamento"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Aprimorar Atributo",
   "circulo": "2º",
   "efeito": "Escolha um atributo: a criatura tocada tem vantagem nos testes de atributo dele. Círculo maior: +1 alvo por círculo.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura (+1 por círculo acima do 2º)",
   "v": "V",
   "s": "S",
   "m": "Pelo ou pena de uma fera",
   "palavras": "A força da fera emprestada a ti.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Augúrio",
   "circulo": "2º",
   "efeito": "Pergunte sobre algo que pretende fazer nos próximos 30 minutos. O mestre responde com um presságio: Bem, Mal, Bem e Mal, ou Nada. Repetir antes de um descanso longo pode dar resposta ao acaso.",
   "tempo": "1 minuto",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "Varetas ou ossos marcados de 25+ po (não é gasto: compra uma vez e reutiliza)",
   "palavras": "Ossos e varetas, digam o que o vento esconde.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Aumentar/Reduzir",
   "circulo": "2º",
   "efeito": "Aumentar: a criatura ou objeto cresce uma categoria de tamanho, tem vantagem em testes e salvaguardas de Força e +1d4 de dano com armas. Reduzir: encolhe uma categoria, desvantagem em Força e −1d4 de dano (mínimo 1). Quem não quiser faz Constituição (CD 15).",
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 criatura ou objeto",
   "v": "V",
   "s": "S",
   "m": "Pó de ferro",
   "palavras": "Cresce como o carvalho. / Encolhe como a bolota.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Auxílio",
   "circulo": "2º",
   "efeito": "Até 3 criaturas: PV máximos e atuais sobem 5 pela duração. Círculo maior: +5 por círculo.",
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "Até 3 criaturas",
   "v": "V",
   "s": "S",
   "m": "Tira de pano branco",
   "palavras": "Três folhas, um tronco: resistam.",
   "duracao": "8 horas",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Chama Contínua",
   "circulo": "2º",
   "efeito": {
    "m": "Uma chama sem calor e que não consome nada surge num objeto e ilumina como uma tocha (luz plena 6 m, fraca mais 6 m). Pode ser coberta, mas não apagada; só Dissipar Magia a encerra.",
    "ft": "Uma chama sem calor e que não consome nada surge num objeto e ilumina como uma tocha (luz plena 20 pés, fraca mais 20 pés). Pode ser coberta, mas não apagada; só Dissipar Magia a encerra."
   },
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 objeto",
   "v": "V",
   "s": "S",
   "m": "Pó de rubi de 50 po, consumido",
   "palavras": "Chama que não consome, queima para sempre.",
   "duracao": "Até ser dissipada",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Crescer Espinhos",
   "circulo": "2º",
   "efeito": {
    "m": "Esfera de 6 m de raio vira terreno difícil e espinhosa: quem entra ou se move dentro dela sofre 2d4 perfurante a cada 1,5 m. Quem não viu a conjuração precisa de Sabedoria (Percepção) CD 15 para notar o perigo.",
    "ft": "Esfera de 20 pés de raio vira terreno difícil e espinhosa: quem entra ou se move dentro dela sofre 2d4 perfurante a cada 5 pés. Quem não viu a conjuração precisa de Sabedoria (Percepção) CD 15 para notar o perigo."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "45 m",
    "ft": "150 pés"
   },
   "alvos": {
    "m": "Quem andar na esfera de 6 m",
    "ft": "Quem andar na esfera de 20 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Sete espinhos",
   "palavras": "Que a terra se arme.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Encontrar Armadilhas",
   "circulo": "2º",
   "efeito": {
    "m": "Você sente se há alguma armadilha, mecânica ou mágica, à vista a até 36 m, e o tipo geral do perigo, mas não onde ela está.",
    "ft": "Você sente se há alguma armadilha, mecânica ou mágica, à vista a até 120 pés, e o tipo geral do perigo, mas não onde ela está."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "36 m",
    "ft": "120 pés"
   },
   "alvos": "Área à sua vista",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Onde a mão do homem escondeu dentes?",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Esfera Flamejante",
   "circulo": "2º",
   "efeito": {
    "m": "Esfera de fogo de 1,5 m de raio a até 18 m. Quem termina o turno a até 1,5 m dela faz Destreza (CD 15): 2d6 de fogo, metade no sucesso. Ação bônus: você a move até 9 m; se ela bater numa criatura, essa faz a salvaguarda e a esfera para. Círculo maior: +1d6.",
    "ft": "Esfera de fogo de 5 pés de raio a até 60 pés. Quem termina o turno a até 5 pés dela faz Destreza (CD 15): 2d6 de fogo, metade no sucesso. Ação bônus: você a move até 30 pés; se ela bater numa criatura, essa faz a salvaguarda e a esfera para. Círculo maior: +1d6."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": {
    "m": "Quem ficar a até 1,5 m da esfera",
    "ft": "Quem ficar a até 5 pés da esfera"
   },
   "v": "V",
   "s": "S",
   "m": "Sebo, enxofre e pó de ferro",
   "palavras": "Sol pequeno, rola e consome.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Esquentar Metal",
   "circulo": "2º",
   "efeito": "Um objeto de metal (arma, armadura) fica em brasa: quem o toca sofre 2d8 de fogo. Quem o segura ou veste faz Constituição (CD 15) ou larga o objeto; se não largar, tem desvantagem em ataques e testes. Ação bônus: repete o dano. Círculo maior: +1d8.",
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": "1 objeto de metal",
   "v": "V",
   "s": "S",
   "m": "Ferro e uma chama",
   "palavras": "Ferro, lembra-te da forja.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Paralisar Pessoa",
   "circulo": "2º",
   "efeito": {
    "m": "Um humanoide faz salvaguarda de Sabedoria (CD 15). Falha: Paralisado. No fim de cada turno dele, repete a salvaguarda e se solta no sucesso. Círculo maior: +1 humanoide por círculo (todos a até 9 m um do outro).",
    "ft": "Um humanoide faz salvaguarda de Sabedoria (CD 15). Falha: Paralisado. No fim de cada turno dele, repete a salvaguarda e se solta no sucesso. Círculo maior: +1 humanoide por círculo (todos a até 30 pés um do outro)."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": "1 humanoide (+1 por círculo acima do 2º)",
   "v": "V",
   "s": "S",
   "m": "Pedaço reto de ferro",
   "palavras": "Pela justiça de Bahamut, para!",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Sempre preparada (terreno Polar)",
   "escola": "Encantamento"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Invocar Fera",
   "circulo": "2º",
   "efeito": "Um Espírito Bestial (Ar, Terra ou Água) surge e luta ao seu lado; age logo depois de você e obedece aos seus comandos. As estatísticas estão no Livro do Jogador; ele fica mais forte com um espaço de círculo maior.",
   "tempo": "Ação",
   "alcance": {
    "m": "27 m",
    "ft": "90 pés"
   },
   "alvos": "1 espírito invocado",
   "v": "V",
   "s": "S",
   "m": "Pena, pelo e cauda de peixe numa bolota dourada de 200 po (não é gasto: compra uma vez e reutiliza)",
   "palavras": "Espírito da mata, vem e luta comigo.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Lâmina Flamejante",
   "circulo": "2º",
   "efeito": {
    "m": "Uma lâmina de fogo surge na sua mão: ataque corpo a corpo com magia (+7), 3d6 + 4 de fogo, e luz num raio de 3 m. Círculo maior: +1d6 por círculo.",
    "ft": "Uma lâmina de fogo surge na sua mão: ataque corpo a corpo com magia (+7), 3d6 + 4 de fogo, e luz num raio de 10 pés. Círculo maior: +1d6 por círculo."
   },
   "tempo": "Ação bônus",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "Folha de sumagre",
   "palavras": "Folha de fogo na minha garra.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Localizar Animais ou Plantas",
   "circulo": "2º",
   "efeito": {
    "m": "Diga um tipo de Fera ou planta: você descobre a direção e a distância do mais próximo a até 8 km.",
    "ft": "Diga um tipo de Fera ou planta: você descobre a direção e a distância do mais próximo a até 5 milhas."
   },
   "tempo": "Ação",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "Pelo de cão de caça",
   "palavras": "Mostra-me onde vive o que procuro.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Localizar Objeto",
   "circulo": "2º",
   "efeito": {
    "m": "Você sente a direção de um objeto que já viu de perto, se estiver a até 300 m, ou do mais próximo de um tipo (por exemplo, um altar). Chumbo bloqueia.",
    "ft": "Você sente a direção de um objeto que já viu de perto, se estiver a até 1000 pés, ou do mais próximo de um tipo (por exemplo, um altar). Chumbo bloqueia."
   },
   "tempo": "Ação",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "Galho bifurcado",
   "palavras": "Galho bifurcado, aponta.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Lufada de Vento",
   "circulo": "2º",
   "efeito": {
    "m": "Linha de 18 m × 3 m saindo de você: cada criatura faz Força (CD 15) ou é empurrada 4,5 m. Andar contra o vento custa o dobro. Dispersa gases e apaga chamas desprotegidas. Ação bônus: muda a direção.",
    "ft": "Linha de 60 pés × 10 pés saindo de você: cada criatura faz Força (CD 15) ou é empurrada 15 pés. Andar contra o vento custa o dobro. Dispersa gases e apaga chamas desprotegidas. Ação bônus: muda a direção."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (linha 18 m)",
    "ft": "Pessoal (linha 60 pés)"
   },
   "alvos": {
    "m": "Toda criatura na linha de 18 m",
    "ft": "Toda criatura na linha de 60 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Semente de leguminosa",
   "palavras": "Vento norte, varre!",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Mensageiro Animal",
   "circulo": "2º",
   "efeito": {
    "m": "Um animal Miúdo leva sua mensagem de até 25 palavras a um local que você descreve e a repete para quem você descreveu. Viaja cerca de 80 km por dia voando ou 40 km por terra.",
    "ft": "Um animal Miúdo leva sua mensagem de até 25 palavras a um local que você descreve e a repete para quem você descreveu. Viaja cerca de 50 milhas por dia voando ou 25 milhas por terra."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 animal Miúdo",
   "v": "V",
   "s": "S",
   "m": "Um pouco de comida",
   "palavras": "Leva minhas palavras, pequeno irmão.",
   "duracao": "24 horas",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Encantamento"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Passo Sem Rastro",
   "circulo": "2º",
   "efeito": {
    "m": "Você e as criaturas escolhidas a até 9 m ganham +10 em Destreza (Furtividade) e não deixam rastros. A aura se move com você.",
    "ft": "Você e as criaturas escolhidas a até 30 pés ganham +10 em Destreza (Furtividade) e não deixam rastros. A aura se move com você."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (emanação 9 m)",
    "ft": "Pessoal (emanação 30 pés)"
   },
   "alvos": {
    "m": "Você e as criaturas escolhidas a até 9 m",
    "ft": "Você e as criaturas escolhidas a até 30 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Cinzas de visco queimado",
   "palavras": "Que a terra esqueça nossos passos.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Pele-casca",
   "circulo": "2º",
   "efeito": "A Classe de Armadura do alvo não pode ser menor que 17, qualquer que seja a armadura.",
   "tempo": "Ação bônus",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária",
   "v": "V",
   "s": "S",
   "m": "Punhado de casca de árvore",
   "palavras": "Casca do velho carvalho, veste-me.",
   "duracao": "1 hora (600 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Proteção Contra Veneno",
   "circulo": "2º",
   "efeito": "Encerra a condição Envenenado do alvo. Pela duração: vantagem nas salvaguardas contra ficar Envenenado e resistência a dano de veneno (todo dano de veneno pela metade).",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "O veneno não encontra morada aqui.",
   "duracao": "1 hora (600 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Raio Lunar",
   "circulo": "2º",
   "efeito": {
    "m": "Cilindro de luz de 1,5 m de raio e 12 m de altura. Quem entra nele pela primeira vez num turno ou começa o turno nele faz Constituição (CD 15): 2d10 radiante, metade no sucesso. Metamorfos têm desvantagem e voltam à forma real. Ação bônus: move até 18 m. Círculo maior: +1d10.",
    "ft": "Cilindro de luz de 5 pés de raio e 40 pés de altura. Quem entra nele pela primeira vez num turno ou começa o turno nele faz Constituição (CD 15): 2d10 radiante, metade no sucesso. Metamorfos têm desvantagem e voltam à forma real. Ação bônus: move até 60 pés. Círculo maior: +1d10."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "36 m",
    "ft": "120 pés"
   },
   "alvos": "Quem entrar ou estiver no cilindro",
   "v": "V",
   "s": "S",
   "m": "Folha de semente da lua",
   "palavras": "Lua, desce e julga.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Restauração Menor",
   "circulo": "2º",
   "efeito": "Encerra uma condição da criatura tocada: Cego, Surdo, Paralisado ou Envenenado.",
   "tempo": "Ação bônus",
   "alcance": "Toque",
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Sai do sangue o que não pertence.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Sentido Feral",
   "circulo": "2º",
   "efeito": "Você usa a visão e a audição de uma Fera voluntária; enquanto isso, fica Cego e Surdo para o que acontece com o seu próprio corpo.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 Fera voluntária",
   "v": "—",
   "s": "S",
   "m": "—",
   "palavras": "Sem palavras: basta tocar a fera.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Visão no Escuro",
   "circulo": "2º",
   "efeito": {
    "m": "O alvo ganha Visão no Escuro de 45 m.",
    "ft": "O alvo ganha Visão no Escuro de 150 pés."
   },
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária",
   "v": "V",
   "s": "S",
   "m": "Cenoura seca",
   "palavras": "Olhos de coruja, abram-se.",
   "duracao": "8 horas",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Turvar",
   "circulo": "2º",
   "efeito": "Seu corpo fica borrado e tremeluzente: ataques contra você têm desvantagem. Não funciona contra quem não depende da visão para enxergar você.",
   "tempo": "Ação",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "—",
   "m": "—",
   "palavras": "Miragem, esconde minha forma.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Terreno Árido",
   "escola": "Ilusão"
  },
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Passo Nebuloso",
   "circulo": "2º",
   "efeito": {
    "m": "Você se teletransporta até 9 m para um espaço desocupado que consiga ver.",
    "ft": "Você se teletransporta até 30 pés para um espaço desocupado que consiga ver."
   },
   "tempo": "Ação bônus",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "—",
   "m": "—",
   "palavras": "Entre uma bruma e outra.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Terreno Temperado",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Teia",
   "circulo": "2º",
   "efeito": {
    "m": "Cubo de 6 m de teia: terreno difícil e Levemente Obscurecido. Quem entra ou começa o turno nela faz Destreza (CD 15) ou fica Contido; pode usar a ação para um teste de Força (Atletismo) CD 15 para se soltar. A teia é inflamável.",
    "ft": "Cubo de 20 pés de teia: terreno difícil e Levemente Obscurecido. Quem entra ou começa o turno nela faz Destreza (CD 15) ou fica Contido; pode usar a ação para um teste de Força (Atletismo) CD 15 para se soltar. A teia é inflamável."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": {
    "m": "Toda criatura no cubo de 6 m",
    "ft": "Toda criatura no cubo de 20 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Teia de aranha",
   "palavras": "Fios da floresta, prendam!",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Terreno Tropical",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Crescimento de Plantas",
   "circulo": "3º",
   "efeito": {
    "m": "Como ação: plantas num raio de 30 m ficam densas, e cada 1,5 m de movimento custa 6 m. Em 8 horas: plantas num raio de 0,8 km ficam enriquecidas e dão o dobro da colheita por um ano.",
    "ft": "Como ação: plantas num raio de 100 pés ficam densas, e cada 5 pés de movimento custa 20 pés. Em 8 horas: plantas num raio de 0,5 milha ficam enriquecidas e dão o dobro da colheita por um ano."
   },
   "tempo": "Ação ou 8 horas",
   "alcance": {
    "m": "45 m",
    "ft": "150 pés"
   },
   "alvos": "Área (plantas)",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Cresce, mata, cresce sem medida!",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Caminhar Sobre as Águas",
   "circulo": "3º",
   "efeito": {
    "m": "Até 10 criaturas andam sobre qualquer líquido como se fosse chão firme. Quem estiver submerso sobe à superfície a 18 m por rodada.",
    "ft": "Até 10 criaturas andam sobre qualquer líquido como se fosse chão firme. Quem estiver submerso sobe à superfície a 60 pés por rodada."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "Até 10 criaturas voluntárias",
   "v": "V",
   "s": "S",
   "m": "Pedaço de cortiça",
   "palavras": "Rio, sustenta-nos.",
   "duracao": "1 hora (600 rodadas)",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Arma Elemental",
   "circulo": "3º",
   "efeito": "Uma arma não mágica fica mágica: +1 nos ataques e +1d4 de dano do tipo escolhido (ácido, frio, fogo, relâmpago ou trovão). Círculo 5–6: +2 e +2d4; círculo 7+: +3 e +3d4.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 arma não mágica",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Desperta o elemento no aço.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": true,
   "vezes": 2,
   "nome": "Aura de Vitalidade",
   "circulo": "3º",
   "efeito": {
    "m": "Aura de 9 m em volta de você. Ao criar a aura e no início de cada um dos seus turnos, uma criatura dentro dela (você incluso) recupera 2d6 PV, sem gastar ação. Em 1 minuto são até 10 curas (cerca de 20d6). Círculo maior: não aumenta.",
    "ft": "Aura de 30 pés em volta de você. Ao criar a aura e no início de cada um dos seus turnos, uma criatura dentro dela (você incluso) recupera 2d6 PV, sem gastar ação. Em 1 minuto são até 10 curas (cerca de 20d6). Círculo maior: não aumenta."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (emanação 9 m)",
    "ft": "Pessoal (emanação 30 pés)"
   },
   "alvos": "1 criatura na aura a cada cura",
   "v": "V",
   "s": "—",
   "m": "—",
   "palavras": "Toda vida que me cerca, floresce.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Invocar Animais",
   "circulo": "3º",
   "efeito": {
    "m": "Uma matilha espectral Grande surge a até 18 m. Quem entra a até 3 m dela ou termina o turno lá faz Destreza (CD 15): 3d10 cortante, metade no sucesso, uma vez por turno. No seu turno, você move a matilha até 9 m sem gastar ação. Círculo maior: +1d10.",
    "ft": "Uma matilha espectral Grande surge a até 60 pés. Quem entra a até 10 pés dela ou termina o turno lá faz Destreza (CD 15): 3d10 cortante, metade no sucesso, uma vez por turno. No seu turno, você move a matilha até 30 pés sem gastar ação. Círculo maior: +1d10."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": {
    "m": "Quem ficar a até 3 m da matilha",
    "ft": "Quem ficar a até 10 pés da matilha"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Matilha de prata, corre comigo!",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Convocar Relâmpagos",
   "circulo": "3º",
   "efeito": {
    "m": "Uma nuvem de tempestade surge acima de você. Ao conjurar e como ação Mágica nos turnos seguintes, escolha um ponto sob ela: cilindro de 1,5 m de raio, Destreza (CD 15), 3d10 de relâmpago, metade no sucesso. Sob tempestade natural: +1d10. Círculo maior: +1d10.",
    "ft": "Uma nuvem de tempestade surge acima de você. Ao conjurar e como ação Mágica nos turnos seguintes, escolha um ponto sob ela: cilindro de 5 pés de raio, Destreza (CD 15), 3d10 de relâmpago, metade no sucesso. Sob tempestade natural: +1d10. Círculo maior: +1d10."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "36 m",
    "ft": "120 pés"
   },
   "alvos": {
    "m": "Toda criatura no cilindro de 1,5 m, a cada raio",
    "ft": "Toda criatura no cilindro de 5 pés, a cada raio"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Céu, empresta-me tua fúria.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Dissipar Magia",
   "circulo": "3º",
   "efeito": "Encerra toda magia de 3º círculo ou menor numa criatura, objeto ou efeito. Para magia de círculo maior, faça um teste de Sabedoria (+4) contra CD 10 + o círculo dela. Círculo maior: encerra automaticamente até aquele círculo.",
   "tempo": "Ação",
   "alcance": {
    "m": "36 m",
    "ft": "120 pés"
   },
   "alvos": "1 criatura, objeto ou efeito",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "O que foi tecido, desfaz-se.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Falar com Plantas",
   "circulo": "3º",
   "efeito": {
    "m": "Plantas a até 9 m ganham consciência limitada: você conversa com elas, descobre o que passou por ali no último dia e pode fazer a vegetação abrir passagem (terreno difícil vira normal, ou o contrário).",
    "ft": "Plantas a até 30 pés ganham consciência limitada: você conversa com elas, descobre o que passou por ali no último dia e pode fazer a vegetação abrir passagem (terreno difícil vira normal, ou o contrário)."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (9 m)",
    "ft": "Pessoal (30 pés)"
   },
   "alvos": {
    "m": "Plantas a até 9 m",
    "ft": "Plantas a até 30 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Raízes antigas, contem o que viram.",
   "duracao": "10 minutos (100 rodadas)",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Simular Morte",
   "circulo": "3º",
   "efeito": "Uma criatura voluntária parece morta: fica Cega e Incapacitada, com deslocamento 0, e tem resistência a todo dano, exceto psíquico. Doenças e venenos ficam suspensos enquanto dura.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária",
   "v": "V",
   "s": "S",
   "m": "Pitada de terra de cemitério",
   "palavras": "Dorme como os mortos, sem ser um deles.",
   "duracao": "1 hora (600 rodadas)",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Necromancia"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Convocar Feérico",
   "circulo": "3º",
   "efeito": "Um Espírito Feérico (Furioso, Alegre ou Ardiloso) surge e luta ao seu lado, podendo se teletransportar pequenas distâncias. As estatísticas estão no Livro do Jogador; fica mais forte com círculo maior.",
   "tempo": "Ação",
   "alcance": {
    "m": "27 m",
    "ft": "90 pés"
   },
   "alvos": "1 espírito invocado",
   "v": "V",
   "s": "S",
   "m": "Flor dourada de 300 po (não é gasto: compra uma vez e reutiliza)",
   "palavras": "Povo da clareira, atende meu chamado.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Luz do Dia",
   "circulo": "3º",
   "efeito": {
    "m": "Esfera de 18 m de raio de luz plena, mais 18 m de luz fraca. É luz do sol. Dissipa escuridão mágica de 3º círculo ou menor que toque a área.",
    "ft": "Esfera de 60 pés de raio de luz plena, mais 60 pés de luz fraca. É luz do sol. Dissipa escuridão mágica de 3º círculo ou menor que toque a área."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": {
    "m": "Área (esfera de 18 m)",
    "ft": "Área (esfera de 60 pés)"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Aurora, rasga a sombra!",
   "duracao": "1 hora (600 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Mesclar-se às Rochas",
   "circulo": "3º",
   "efeito": "Você entra numa pedra grande o bastante para caber e fica dentro dela, ouvindo o que se passa fora (desvantagem em Percepção). Se a pedra for destruída, você é expulso e sofre 6d6 contundente.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Pedra mãe, abre-te para mim.",
   "duracao": "8 horas",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Muralha de Vento",
   "circulo": "3º",
   "efeito": {
    "m": "Muralha de vento de 15 m × 4,5 m. Ao surgir, quem estiver nela faz Força (CD 15): 4d8 contundente, metade no sucesso. Flechas e projéteis comuns não passam; gases, névoa e criaturas Miúdas voadoras são barrados.",
    "ft": "Muralha de vento de 50 pés × 15 pés. Ao surgir, quem estiver nela faz Força (CD 15): 4d8 contundente, metade no sucesso. Flechas e projéteis comuns não passam; gases, névoa e criaturas Miúdas voadoras são barrados."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "36 m",
    "ft": "120 pés"
   },
   "alvos": "Quem estiver na muralha",
   "v": "V",
   "s": "S",
   "m": "Leque e pena",
   "palavras": "Ventos, ergam-se em muralha!",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Nevasca",
   "circulo": "3º",
   "efeito": {
    "m": "Cilindro de 12 m de raio e 6 m de altura: Muito Obscurecido, terreno difícil, chamas expostas se apagam. Quem entra ou começa o turno nele faz Destreza (CD 15) ou fica Caído. Quem se concentra numa magia lá dentro faz Constituição (CD 15) ou perde a concentração.",
    "ft": "Cilindro de 40 pés de raio e 20 pés de altura: Muito Obscurecido, terreno difícil, chamas expostas se apagam. Quem entra ou começa o turno nele faz Destreza (CD 15) ou fica Caído. Quem se concentra numa magia lá dentro faz Constituição (CD 15) ou perde a concentração."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "45 m",
    "ft": "150 pés"
   },
   "alvos": {
    "m": "Toda criatura no cilindro de 12 m",
    "ft": "Toda criatura no cilindro de 40 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Poeira e gotas de água",
   "palavras": "Inverno, cai sobre eles!",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Sempre preparada (terreno Polar)",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Proteção contra Energia",
   "circulo": "3º",
   "efeito": "Resistência a um tipo à escolha: ácido, frio, fogo, relâmpago ou trovão. Todo dano desse tipo é reduzido à metade.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "O elemento passa e não fere.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Respirar na Água",
   "circulo": "3º",
   "efeito": "Até 10 criaturas respiram debaixo d'água, e continuam respirando ar normalmente.",
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "Até 10 criaturas voluntárias",
   "v": "V",
   "s": "S",
   "m": "Junco curto",
   "palavras": "Que o rio nos receba como peixes.",
   "duracao": "24 horas",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": true,
   "vezes": 2,
   "nome": "Revivificar",
   "circulo": "3º",
   "efeito": "Uma criatura morta há até 1 minuto volta à vida com 1 PV. Não funciona em quem morreu de velhice e não recupera partes do corpo perdidas.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura morta",
   "v": "V",
   "s": "S",
   "m": "Diamante de 300 po, consumido",
   "palavras": "Volta, alma. O ciclo ainda não te chamou.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Necromancia"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Bola de Fogo",
   "circulo": "3º",
   "efeito": {
    "m": "Esfera de 6 m de raio: Destreza (CD 15), 8d6 de fogo, metade no sucesso. O fogo contorna esquinas e incendeia objetos soltos. Círculo maior: +1d6.",
    "ft": "Esfera de 20 pés de raio: Destreza (CD 15), 8d6 de fogo, metade no sucesso. O fogo contorna esquinas e incendeia objetos soltos. Círculo maior: +1d6."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "45 m",
    "ft": "150 pés"
   },
   "alvos": {
    "m": "Toda criatura na esfera de 6 m",
    "ft": "Toda criatura na esfera de 20 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Guano e enxofre",
   "palavras": "Sol caído, explode!",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Terreno Árido",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Relâmpago",
   "circulo": "3º",
   "efeito": {
    "m": "Linha de 30 m × 1,5 m saindo de você: Destreza (CD 15), 8d6 de relâmpago, metade no sucesso. Círculo maior: +1d6.",
    "ft": "Linha de 100 pés × 5 pés saindo de você: Destreza (CD 15), 8d6 de relâmpago, metade no sucesso. Círculo maior: +1d6."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (linha 30 m)",
    "ft": "Pessoal (linha 100 pés)"
   },
   "alvos": {
    "m": "Toda criatura na linha de 30 m",
    "ft": "Toda criatura na linha de 100 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Pelo e vareta de âmbar",
   "palavras": "Que o céu fale por mim!",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Terreno Temperado",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Nuvem Fétida",
   "circulo": "3º",
   "efeito": {
    "m": "Esfera de gás de 6 m de raio, Muito Obscurecida. Quem começa o turno nela faz Constituição (CD 15) ou fica Envenenado e não pode usar ação nem ação bônus naquele turno. Um vento moderado dispersa o gás.",
    "ft": "Esfera de gás de 20 pés de raio, Muito Obscurecida. Quem começa o turno nela faz Constituição (CD 15) ou fica Envenenado e não pode usar ação nem ação bônus naquele turno. Um vento moderado dispersa o gás."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "27 m",
    "ft": "90 pés"
   },
   "alvos": {
    "m": "Toda criatura na esfera de 6 m",
    "ft": "Toda criatura na esfera de 20 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Ovo podre",
   "palavras": "Pântano, sopra teu hálito.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Terreno Tropical",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Presságio",
   "circulo": "4º",
   "efeito": "Faça uma pergunta sobre um objetivo, evento ou atividade dos próximos 7 dias. O mestre dá uma resposta verdadeira, que pode vir como frase curta, rima enigmática ou presságio. Repetir antes de um descanso longo pode falhar.",
   "tempo": "Ação",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "Incenso de 25+ po, consumido",
   "palavras": "Espíritos da terra, mostrem o caminho dos próximos dias.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": true,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Confusão",
   "circulo": "4º",
   "efeito": {
    "m": "Esfera de 3 m de raio: Sabedoria (CD 15). Falha: no início de cada turno a criatura rola 1d10 (1: anda em direção aleatória; 2–6: não faz nada; 7–8: ataca alguém aleatório perto; 9–10: age normalmente). Repete a salvaguarda no fim de cada turno. Círculo maior: +1,5 m de raio.",
    "ft": "Esfera de 10 pés de raio: Sabedoria (CD 15). Falha: no início de cada turno a criatura rola 1d10 (1: anda em direção aleatória; 2–6: não faz nada; 7–8: ataca alguém aleatório perto; 9–10: age normalmente). Repete a salvaguarda no fim de cada turno. Círculo maior: +5 pés de raio."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "27 m",
    "ft": "90 pés"
   },
   "alvos": {
    "m": "Toda criatura na esfera de 3 m",
    "ft": "Toda criatura na esfera de 10 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Três cascas de noz",
   "palavras": "Que a mente se perca como na mata fechada.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Encantamento"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Invocar Elementais Menores",
   "circulo": "4º",
   "efeito": {
    "m": "Emanação de 4,5 m em volta de você: seus ataques contra criaturas nela causam +2d8 de dano (ácido, frio, fogo ou relâmpago, à escolha), e o chão nela é terreno difícil para os inimigos. Círculo maior: +1d8.",
    "ft": "Emanação de 15 pés em volta de você: seus ataques contra criaturas nela causam +2d8 de dano (ácido, frio, fogo ou relâmpago, à escolha), e o chão nela é terreno difícil para os inimigos. Círculo maior: +1d8."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (emanação 4,5 m)",
    "ft": "Pessoal (emanação 15 pés)"
   },
   "alvos": {
    "m": "Criaturas que você ataca na emanação de 4,5 m",
    "ft": "Criaturas que você ataca na emanação de 15 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Pequenos espíritos, cerquem-me.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Invocar Seres da Floresta",
   "circulo": "4º",
   "efeito": {
    "m": "Emanação de 3 m em volta de você: quem entra nela ou termina o turno lá faz Sabedoria (CD 15): 5d8 de força, metade no sucesso, uma vez por turno. Você pode Desengajar como ação bônus. Círculo maior: +1d8.",
    "ft": "Emanação de 10 pés em volta de você: quem entra nela ou termina o turno lá faz Sabedoria (CD 15): 5d8 de força, metade no sucesso, uma vez por turno. Você pode Desengajar como ação bônus. Círculo maior: +1d8."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "Pessoal (emanação 3 m)",
    "ft": "Pessoal (emanação 10 pés)"
   },
   "alvos": {
    "m": "Quem entrar ou ficar na emanação de 3 m",
    "ft": "Quem entrar ou ficar na emanação de 10 pés"
   },
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Guardiões da floresta, dancem à minha volta.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Controlar Água",
   "circulo": "4º",
   "efeito": {
    "m": "Controla a água num cubo de 30 m: Inundar (o nível sobe até 6 m), Separar (abre um caminho seco), Redirecionar a correnteza ou Redemoinho (quem está nele faz Força ou sofre dano e fica preso). Ação Mágica para trocar o efeito.",
    "ft": "Controla a água num cubo de 100 pés: Inundar (o nível sobe até 20 pés), Separar (abre um caminho seco), Redirecionar a correnteza ou Redemoinho (quem está nele faz Força ou sofre dano e fica preso). Ação Mágica para trocar o efeito."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "90 m",
    "ft": "300 pés"
   },
   "alvos": {
    "m": "Área (cubo de 30 m)",
    "ft": "Área (cubo de 100 pés)"
   },
   "v": "V",
   "s": "S",
   "m": "Gota de água e pitada de poeira",
   "palavras": "Águas, obedeçam à lua!",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Dominar Fera",
   "circulo": "4º",
   "efeito": "Uma Fera faz Sabedoria (CD 15), com vantagem se estiver lutando com você. Falha: Enfeitiçada e obedece aos seus comandos. Cada vez que sofre dano, repete a salvaguarda. Círculo maior: dura mais.",
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": "1 Fera",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Fera, curva-te à voz do círculo.",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Encantamento"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Enfeitiçar Monstro",
   "circulo": "4º",
   "efeito": "Uma criatura faz Sabedoria (CD 15), com vantagem se estiver lutando com você. Falha: Enfeitiçada por 1 hora ou até você ou um aliado a ferir. Círculo maior: +1 alvo por círculo.",
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 criatura (+1 por círculo acima do 4º)",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Criatura, ouve e acalma-te.",
   "duracao": "1 hora (600 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Encantamento"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Escudo Ardente",
   "circulo": "4º",
   "efeito": {
    "m": "Você fica envolto em chamas (luz 3 m). Escolha quente (resistência a frio) ou frio (resistência a fogo). Quem acerta você com ataque corpo a corpo a até 1,5 m sofre 2d8 de fogo (quente) ou de frio (frio).",
    "ft": "Você fica envolto em chamas (luz 10 pés). Escolha quente (resistência a frio) ou frio (resistência a fogo). Quem acerta você com ataque corpo a corpo a até 5 pés sofre 2d8 de fogo (quente) ou de frio (frio)."
   },
   "tempo": "Ação",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "Fósforo ou vaga-lume",
   "palavras": "Chama, sê minha pele.",
   "duracao": "10 minutos (100 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Fonte do Luar",
   "circulo": "4º",
   "efeito": {
    "m": "Você emite luz plena de 6 m. Tem resistência a radiante, e seus ataques corpo a corpo causam +2d6 radiante. Reação ao sofrer dano de uma criatura a até 18 m: ela faz Constituição (CD 15) ou fica Cega até o fim do seu próximo turno.",
    "ft": "Você emite luz plena de 20 pés. Tem resistência a radiante, e seus ataques corpo a corpo causam +2d6 radiante. Reação ao sofrer dano de uma criatura a até 60 pés: ela faz Constituição (CD 15) ou fica Cega até o fim do seu próximo turno."
   },
   "tempo": "Ação",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Luar, escorre pelas minhas garras.",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Inseto Gigante",
   "circulo": "4º",
   "efeito": "Um Espírito de Inseto Grande (Centopeia, Aranha ou Vespa) surge e luta ao seu lado: a Centopeia envenena, a Aranha prende com teia, a Vespa voa. As estatísticas estão no Livro do Jogador.",
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 espírito invocado",
   "v": "V",
   "s": "—",
   "m": "—",
   "palavras": "Rainha dos insetos, envia teu filho!",
   "duracao": "Até 10 minutos (100 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Convocar Elemental",
   "circulo": "4º",
   "efeito": "Um Espírito Elemental (Ar, Terra, Fogo ou Água) surge e luta ao seu lado. As estatísticas estão no Livro do Jogador; fica mais forte com círculo maior.",
   "tempo": "Ação",
   "alcance": {
    "m": "27 m",
    "ft": "90 pés"
   },
   "alvos": "1 espírito invocado",
   "v": "V",
   "s": "S",
   "m": "Ar, seixo, cinza e água num frasco com detalhes dourados de 400 po (não é gasto: compra uma vez e reutiliza)",
   "palavras": "Elemento antigo, toma forma!",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Movimentação Livre",
   "circulo": "4º",
   "efeito": {
    "m": "Terreno difícil não reduz o deslocamento do alvo; magias não podem deixá-lo Paralisado nem Contido, nem reduzir seu deslocamento; ele gasta só 1,5 m de movimento para escapar de um agarrão.",
    "ft": "Terreno difícil não reduz o deslocamento do alvo; magias não podem deixá-lo Paralisado nem Contido, nem reduzir seu deslocamento; ele gasta só 5 pés de movimento para escapar de um agarrão."
   },
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária",
   "v": "V",
   "s": "S",
   "m": "Tira de couro",
   "palavras": "Nenhum laço te prende.",
   "duracao": "1 hora (600 rodadas)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Abjuração"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Localizar Criatura",
   "circulo": "4º",
   "efeito": {
    "m": "Você sente a direção de uma criatura que conhece, ou da mais próxima de uma espécie, se estiver a até 300 m. Água corrente com 3 m ou mais de largura bloqueia.",
    "ft": "Você sente a direção de uma criatura que conhece, ou da mais próxima de uma espécie, se estiver a até 1000 pés. Água corrente com 10 pés ou mais de largura bloqueia."
   },
   "tempo": "Ação",
   "alcance": "Pessoal",
   "alvos": "Você",
   "v": "V",
   "s": "S",
   "m": "Pelo de cão de caça",
   "palavras": "Onde está quem procuro? Diz-me, terra.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Adivinhação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Moldar Rochas",
   "circulo": "4º",
   "efeito": {
    "m": "Molda um pedaço de pedra de até 1,5 m em qualquer formato: abrir uma passagem, fazer uma arma, selar uma porta. Partes móveis complexas não funcionam bem.",
    "ft": "Molda um pedaço de pedra de até 5 pés em qualquer formato: abrir uma passagem, fazer uma arma, selar uma porta. Partes móveis complexas não funcionam bem."
   },
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 objeto de pedra",
   "v": "V",
   "s": "S",
   "m": "Argila mole",
   "palavras": "Pedra, aceita minha forma.",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Muralha de Fogo",
   "circulo": "4º",
   "efeito": {
    "m": "Muralha de fogo de 18 m × 6 m (ou anel de 6 m de diâmetro). Ao surgir, quem estiver nela faz Destreza (CD 15): 5d8 de fogo, metade no sucesso. Um lado, à sua escolha, queima com 5d8 quem termina o turno a até 3 m dele ou entra na muralha. Círculo maior: +1d8.",
    "ft": "Muralha de fogo de 60 pés × 20 pés (ou anel de 20 pés de diâmetro). Ao surgir, quem estiver nela faz Destreza (CD 15): 5d8 de fogo, metade no sucesso. Um lado, à sua escolha, queima com 5d8 quem termina o turno a até 10 pés dele ou entra na muralha. Círculo maior: +1d8."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "36 m",
    "ft": "120 pés"
   },
   "alvos": "Quem estiver na muralha ou perto dela",
   "v": "V",
   "s": "S",
   "m": "Pedaço de carvão",
   "palavras": "Ergue-te, incêndio!",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Pele-Rocha",
   "circulo": "4º",
   "efeito": "Resistência a dano contundente, cortante e perfurante: todo dano desses tipos é reduzido à metade, arredondando para baixo, venha de arma, garra, mordida ou queda. Exemplo: um golpe de 18 vira 9.",
   "tempo": "Ação",
   "alcance": "Toque",
   "alvos": "1 criatura voluntária",
   "v": "V",
   "s": "S",
   "m": "Pó de diamante de 100+ po, consumido",
   "palavras": "Pele de montanha.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": true,
   "vezes": 1,
   "nome": "Polimorfia",
   "circulo": "4º",
   "efeito": "Uma criatura vira uma Fera de nível de desafio até o nível dela. Se não quiser, faz Sabedoria (CD 15). Ganha PV temporários iguais aos PV da Fera e usa as estatísticas dela, mas mantém a personalidade. Não fala nem conjura. Acaba quando os PV temporários zeram.",
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "Casulo de lagarta",
   "palavras": "Muda tua forma, como muda a estação.",
   "duracao": "Até 1 hora (600 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Transmutação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Malogro",
   "circulo": "4º",
   "efeito": "Uma criatura faz Constituição (CD 15): 8d8 de necrótico, metade no sucesso. Plantas fazem com desvantagem e sofrem o dano máximo. Não afeta mortos-vivos nem construtos. Círculo maior: +1d8.",
   "tempo": "Ação",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 criatura",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "A hora da colheita é chegada!",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Necromancia"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Tempestade Glacial",
   "circulo": "4º",
   "efeito": {
    "m": "Cilindro de 6 m de raio e 12 m de altura a até 90 m: Destreza (CD 15), 2d10 contundente + 4d6 de frio, metade no sucesso. A área vira terreno difícil até o fim do seu próximo turno. Círculo maior: +1d10 contundente.",
    "ft": "Cilindro de 20 pés de raio e 40 pés de altura a até 300 pés: Destreza (CD 15), 2d10 contundente + 4d6 de frio, metade no sucesso. A área vira terreno difícil até o fim do seu próximo turno. Círculo maior: +1d10 contundente."
   },
   "tempo": "Ação",
   "alcance": {
    "m": "90 m",
    "ft": "300 pés"
   },
   "alvos": {
    "m": "Toda criatura no cilindro de 6 m",
    "ft": "Toda criatura no cilindro de 20 pés"
   },
   "v": "V",
   "s": "S",
   "m": "Luva",
   "palavras": "Céu do norte, desaba!",
   "duracao": "Instantânea (na hora)",
   "conc": false,
   "ritual": false,
   "origem": "Sempre preparada (terreno Polar)",
   "escola": "Evocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Terreno Alucinatório",
   "circulo": "4º",
   "efeito": {
    "m": "Um cubo de 45 m de terreno natural parece, soa e cheira como outro tipo (um campo vira pântano, uma estrada vira ravina). Construções não mudam. Quem examina de perto pode perceber com Inteligência (Investigação) CD 15.",
    "ft": "Um cubo de 150 pés de terreno natural parece, soa e cheira como outro tipo (um campo vira pântano, uma estrada vira ravina). Construções não mudam. Quem examina de perto pode perceber com Inteligência (Investigação) CD 15."
   },
   "tempo": "10 minutos",
   "alcance": {
    "m": "90 m",
    "ft": "300 pés"
   },
   "alvos": {
    "m": "Área (cubo de 45 m)",
    "ft": "Área (cubo de 150 pés)"
   },
   "v": "V",
   "s": "S",
   "m": "Cogumelo",
   "palavras": "Terra, veste outra face.",
   "duracao": "24 horas",
   "conc": false,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Ilusão"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Vinha Agarradora",
   "circulo": "4º",
   "efeito": {
    "m": "Uma vinha surge a até 9 m. Ao conjurar e como ação bônus nos turnos seguintes, ela tenta agarrar uma criatura a até 9 m dela, que pode ficar Agarrada e ser puxada para perto. Confira o dano e o teste no Livro do Jogador.",
    "ft": "Uma vinha surge a até 30 pés. Ao conjurar e como ação bônus nos turnos seguintes, ela tenta agarrar uma criatura a até 30 pés dela, que pode ficar Agarrada e ser puxada para perto. Confira o dano e o teste no Livro do Jogador."
   },
   "tempo": "Ação bônus",
   "alcance": {
    "m": "9 m",
    "ft": "30 pés"
   },
   "alvos": "1 criatura por ataque da vinha",
   "v": "V",
   "s": "S",
   "m": "Talo de videira",
   "palavras": "Vinha, agarra e traz!",
   "duracao": "Até 1 minuto (10 rodadas)",
   "conc": true,
   "ritual": false,
   "origem": "Lista do druida",
   "escola": "Invocação"
  },
  {
   "hoje": false,
   "vezes": null,
   "nome": "Raio Nauseante",
   "circulo": "1º",
   "efeito": "Ataque de magia à distância (+7): 2d8 de dano Venenoso e o alvo fica Envenenado até o fim do seu próximo turno. Círculo maior: +1d8 por círculo.",
   "tempo": "Ação",
   "alcance": {
    "m": "18 m",
    "ft": "60 pés"
   },
   "alvos": "Uma criatura",
   "v": "V",
   "s": "S",
   "m": "—",
   "palavras": "Que o veneno volte a quem o trouxe.",
   "duracao": "Instantânea",
   "conc": false,
   "ritual": false,
   "origem": "Terreno Tropical",
   "escola": "Necromancia"
  }
 ]
};
