// Dados de Snaga (D&D 3.5) para a ficha. Campanha Gliese.
// Números vindos da ficha do app do irmão do Jairo (página de detalhe) e dos itens.
window.SNAGA = {
  id: "snaga",
  nome: "Snaga",
  pvMax: 270,

  // Habilidades similares à magia. dia: número de usos ou "∞".
  hsm: [
    { id: "luz-cegante", nome: "Luz Cegante", org: "modelo", dia: "∞", nc: 14 },
    { id: "ataque-certeiro", nome: "Ataque Certeiro", org: "item: Escudo", dia: 4, nc: 1 },
    { id: "sacrificio-divino", nome: "Sacrifício Divino", org: "item: Escudo", dia: 4, nc: 4 },
    { id: "protecao-mal", nome: "Proteção Contra o Mal", org: "modelo", dia: 3, nc: 14 },
    { id: "aura-sagrada", nome: "Aura Sagrada", org: "modelo", dia: 3, nc: 14 },
    { id: "maldicao-brutos", nome: "Maldição dos Brutos", org: "bônus de Bahamut", dia: 3, nc: 14 },
    { id: "bencao", nome: "Benção", org: "modelo", dia: 1, nc: 14 },
    { id: "ajuda", nome: "Ajuda", org: "modelo", dia: 1, nc: 14 },
    { id: "detectar-mal", nome: "Detectar o Mal", org: "modelo", dia: 1, nc: 14 },
    { id: "curar-graves", nome: "Curar Ferimentos Graves", org: "modelo", dia: 1, nc: 14 },
    { id: "neutralizar-venenos", nome: "Neutralizar Venenos", org: "modelo", dia: 1, nc: 14 },
    { id: "destruicao-sagrada", nome: "Destruição Sagrada", org: "modelo", dia: 1, nc: 14 },
    { id: "remover-doencas", nome: "Remover Doenças", org: "modelo", dia: 1, nc: 14 },
    { id: "dissipar-mal", nome: "Dissipar o Mal", org: "modelo", dia: 1, nc: 14 },
    { id: "palavra-sagrada", nome: "Palavra Sagrada", org: "modelo", dia: 1, nc: 14 },
    { id: "santificar", nome: "Santificar", org: "modelo", dia: 1, nc: 14 }
  ],

  talentos: [
    ["Ataque Poderoso", "Antes de atacar, troca parte do ataque por dano (até o valor do BBA). Com arma de duas mãos, cada −1 no ataque vira +2 no dano."],
    ["Ataque Poderoso Aprimorado", "Com arma de duas mãos, o dano do Ataque Poderoso é 1,5×: +3 de dano para cada −1 no ataque."],
    ["Investida Poderosa", "Uma investida bem-sucedida causa o dano normal mais o dobro do modificador de Força."],
    ["Saltar e Golpear", "Investida combinada com um salto dobra (ou triplica, com arma de duas mãos) o bônus do Ataque Poderoso."],
    ["Empunhadura Primata", "Empunha armas de uma categoria de tamanho acima da sua (−2 no ataque). É o que deixa Snaga usar um Machado Grande."],
    ["Trespassar", "Ao derrubar um inimigo em corpo a corpo, faz de graça um ataque extra contra outro alvo ao alcance."],
    ["Trespassar Supremo", "Permite um passo de 1,5 m entre os ataques concedidos pelo Trespassar."],
    ["Fúria (+2/dia)", "Entra em fúria: +4 Força e Constituição, +2 em Vontade, −2 na CA, por 3 + mod. Con rodadas. Somada aos outros usos diários."],
    ["Fúria Destrutiva", "Na fúria, +8 em testes de Força para arrombar portas e quebrar objetos."],
    ["Fúria Assustadora", "Na fúria, desmoraliza um inimigo a até 9 m como ação livre (fica abalado)."],
    ["Frenesi (+4/dia)", "Entra em frenesi: +6 Força e um ataque extra na ação total; −4 CA e 2 de dano por rodada. Deve atacar o alvo mais próximo."],
    ["Frenesi Imortal", "No frenesi, continua lutando mesmo com 0 PV ou menos, até o frenesi acabar."],
    ["Inspirar Frenesi (+1/dia)", "Na fúria/frenesi, concede o frenesi aos aliados voluntários a até 3 m."],
    ["Duro de Matar", "Estabiliza sozinho quando está com PV negativos."],
    ["Esquiva Sobrenatural", "Mantém o bônus de Destreza na CA mesmo quando surpreso ou contra invisíveis."],
    ["Esquiva Sobrenatural Aprimorada", "Não pode ser flanqueado (nem sofre ataque furtivo por flanqueamento de ladinos de nível próximo)."],
    ["Sentir Armadilhas +2", "+2 em Reflexos para evitar armadilhas e +2 de esquiva na CA contra elas."],
    ["Movimento Rápido (+3 m)", "Deslocamento 3 m maior sem armadura pesada nem carga pesada."],
    ["Liderança", "Atrai um parceiro leal e um grupo de seguidores."],
    ["Analfabetismo", "Bárbaro não sabe ler nem escrever sem gastar pontos de perícia para isso."]
  ],

  pericias: [
    ["Intimidar", 19], ["Concentração", 10], ["Cavalgar", 9], ["Ouvir", 9], ["Sobrevivência", 8],
    ["Adestrar Animais", 7], ["Observar", 3], ["Atuação", 2], ["Avaliação", 2], ["Blefar", 2],
    ["Conhecimento", 2], ["Conhecimento (Arcano)", 2], ["Conhecimento (Arquitetura e Engenharia)", 2],
    ["Conhecimento (Geografia)", 2], ["Conhecimento (História)", 2], ["Conhecimento (Local)", 2],
    ["Conhecimento (Masmorras)", 2], ["Conhecimento (Natureza)", 4], ["Conhecimento (Nobreza e Realeza)", 2],
    ["Conhecimento (Planos)", 4], ["Conhecimento (Religião)", 2], ["Cura", 2], ["Diplomacia", 2],
    ["Disfarce", 2], ["Falsificação", 2], ["Obter Informação", 2], ["Ofícios", 2], ["Procurar", 2],
    ["Sentir Motivação", 2], ["Usar Cordas", 2], ["Saltar", -29], ["Escalar", -41], ["Furtividade", -45],
    ["Acrobacia", -46], ["Arte da Fuga", -48], ["Esconder-se", -48], ["Equilíbrio", -48], ["Prestidigitação", -48],
    ["Natação", -97]
  ],

  itens: {
    "magicos": [
      {
        "id": "ira",
        "n": "Ira de Bahamut",
        "k": "Arma",
        "d": "Machado Grande de tamanho Grande, de Ferro Frio, +1 de melhoria (acerto e dano). Na versão Grande, o dado de dano é 3d6, crítico 20/×3. Empunhado com as duas mãos (peso 11 kg, 57.780 PO).\n\n• Furiosa (+2): na fúria empunhando esta arma, os bônus sobem para Força +6, Constituição +6 e Vontade +3; com Fúria Aprimorada, +8/+8/+4.\n• Berserker (+1): enquanto Snaga está em fúria, o bônus de melhoria da arma aumenta em +2.\n• Valorosa (+1): numa investida, dobra o dano (junto com a Investida Poderosa, o dano empilha)."
      },
      {
        "id": "escudo",
        "n": "Escudo do Sacrifício Certeiro",
        "k": "Escudo",
        "d": "Escudo de Corpo (torre) +1 de escudo melhoria. Bônus de escudo na CA +5 (já com o +1), Máx. Des +2, penalidade de armadura −10, falha arcana 50% (não atrapalha Snaga). Peso 22,5 kg, 15.180 PO.\n\n• Animado: sob uma ordem, o escudo flutua a até 60 cm e protege sozinho, liberando as duas mãos (Snaga segura o machado e mantém o escudo). Ainda aplica as penalidades de escudo.\n• Ataque Certeiro: 4/dia (NC 1) — +20 na próxima jogada de ataque.\n• Sacrifício Divino: 4/dia (NC 4) — dano sagrado extra contra o mal."
      },
      {
        "id": "cinto",
        "n": "Cinto da Saúde +6 (épico)",
        "k": "Item mágico",
        "d": "+6 de Constituição. É o que leva a Con a 30 e sustenta os 270 PV e o Fortitude +23 (36.000 PO). Espaço: cintura."
      },
      {
        "id": "brinco",
        "n": "Brinco do Intelecto e do Carisma",
        "k": "Item mágico",
        "d": "+3 de Inteligência e +1 de Carisma (efeito contínuo, de melhoria). Ocupa o espaço da cabeça, como uma tiara (10.000 PO)."
      },
      {
        "id": "bracadeiras",
        "n": "Braçadeiras do Poder",
        "k": "Item mágico",
        "d": "Braçadeiras de bronze: +2 em testes de Força e em perícias de Força (Escalar, Natação, Saltar). Com Ataque Poderoso (penalidade de pelo menos −2), dão +2 de dano corpo a corpo. Ocupam o espaço dos braços (peso 0,5 kg, 4.100 PO)."
      },
      {
        "id": "corselete",
        "n": "Corselete de Couro de Rinoceronte +1",
        "k": "Armadura",
        "d": "Armadura leve (couro batido de rinoceronte), +1 de melhoria. Bônus de armadura +4 (já com o +1), Máx. Des +5, penalidade −1, falha arcana 15%. Peso 10 kg, 2.175 PO. Espaço: torso."
      }
    ],
    "equip": [
      {
        "id": "bolsa-couro",
        "n": "Bolsa de couro"
      },
      {
        "id": "cantil",
        "n": "Cantil"
      },
      {
        "id": "corda",
        "n": "Corda de seda (15 m)"
      },
      {
        "id": "cavalo",
        "n": "Cavalo leve"
      },
      {
        "id": "alforje",
        "n": "Alforje para montaria"
      },
      {
        "id": "sela",
        "n": "Sela militar"
      },
      {
        "id": "freio",
        "n": "Freio e rédeas"
      }
    ]
  }
};
