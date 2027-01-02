// Dados de Snaga (D&D 3.5) para a ficha. Campanha Gliese.
// Números da ficha do app + regras transcritas do dd.dll (HSM e cálculos).
window.SNAGA = {
 "id": "snaga",
 "nome": "Snaga",
 "pvMax": 270,
 "hsm": [
  {
   "id": "luz-cegante",
   "nome": "Luz Cegante",
   "org": "modelo",
   "dia": "∞",
   "nc": 14,
   "desc": "Concentrando o poder divino como um raio de sol, o conjurador projeta um raio de luz da palma de sua mão aberta. É preciso obter sucesso em um ataque de toque à distância para atingir o alvo. A criatura atingida pelo raio sofre 1d8 pontos de dano para cada dois níveis do conjurador (máximo 5d8). Um morto-vivo sofre 1d6 pontos de dano por nível do conjurador (máximo 10d6) e um morto-vivo particularmente vulnerável à luz do sol, como um vampiro, sofre 1d8 pontos de dano por nível do conjurador (máximo 10d8). Um constructo ou um objeto inanimado sofre 1d6 para cada dois níveis de conjurador (máximo 5d6). \n\n* Cenário Ravenloft *\n\nOs Domínios do Medo dão certas vantagens às criaturas mortas-vivas. Em Ravenloft, criaturas mortas-vivas podem fazer um teste de resistência de Vontade para receber metade do dano.",
   "meta": "Execução: 1 Ação Padrão · Alcance: Médio · Duração: Inst · RM: Sim"
  },
  {
   "id": "ataque-certeiro",
   "nome": "Ataque Certeiro",
   "org": "item: Escudo",
   "dia": 4,
   "nc": 1,
   "desc": "O personagem adquire uma intuição temporária do futuro imediato durante seu próximo ataque. Sua próxima jogada de ataque (se acontecer antes do final da próxima rodada) recebe +20 de bônus de intuição. Além disso, ele não será afetado pela chance de falha aplicada a ataques contra alvos camuflados. \n\nFoco: Uma pequena réplica de um alvo para arqueiros.",
   "meta": "Execução: 1 Ação Padrão · Alcance: Pessoal · Duração: Veja texto · RM: Não"
  },
  {
   "id": "sacrificio-divino",
   "nome": "Sacrifício Divino",
   "org": "item: Escudo",
   "dia": 4,
   "nc": 4,
   "desc": "O conjurador é capaz de sacrificar sua força vital para aumentar o dano infligido. Uma vez por rodada, como uma ação livre, ele consegue abrir mão de até 10 Pontos de Vida (essa ação não provoca um ataque de oportunidade). Para cada 2 Pontos de Vida sacrificados, ele infligirá +1d6 pontos de dano em seu próximo ataque, até o máximo de +5d6 por ataque. A capacidade de infligir esse dano adicional termina ao alcançar o dano máximo ou quando a duração da magia expirar. E possível fazer tantos sacrifícios quanto a duração permitir. Os Pontos de Vida perdidos dessa forma contam como dano normal. Por exemplo, um paladino de 8º nível pode conjurar essa magia com duração de 4 rodadas. Se ele sacrificar 10 Pontos de Vida por rodada, poderá gastar até 40 Pontos de Vida e infligir até +5d6 pontos de dano adicional nas 4 rodadas.",
   "meta": "Execução: 1 Ação Padrão · Alcance: Pessoal · Duração: 1 rodada/nível · RM: Não"
  },
  {
   "id": "protecao-mal",
   "nome": "Proteção Contra o Mal",
   "org": "modelo",
   "dia": 3,
   "nc": 14,
   "desc": "Essa magia protege uma criatura dos ataques de criaturas malignas, do controle mental e de criaturas malignas invocadas. Ela cria uma barreira mágica em volta do alvo a uma distância de 30 cm. A barreira se move junto com o alvo e possui três efeitos principais: \n\nPrimeiro, o alvo recebe +2 de bônus de deflexão na CA e +2 de bônus de resistência para testes de resistência. Ambos se aplicam aos ataques feitos ou efeitos criados por criaturas malignas.\n\nSegundo, a barreira bloqueia qualquer tentativa de possuir a criatura protegida (como por exemplo um ataque com a magia recipiente arcano) ou de exercer controle mental sobre ela, incluindo efeitos de encantamento (feitiço) e de encantamento (compulsão) que concedem ao conjurador controle sobre o alvo, como a magia dominar pessoa. A proteção não impede que tal efeito acerte a criatura protegida, mas o contém pela duração do efeito de proteção contra o mal. Se a magia proteção contra o mal terminar antes do efeito de controle mental, a criatura será agora capaz de ser comandada mentalmente. Do mesmo modo, a magia isola uma nova força vital que tente possuir o alvo, mas não expulsa qualquer uma já presente antes de ser conjurada. Esse segundo efeito ocorre independente da tendência.\n\nTerceiro, a magia impede contato corporal com criaturas malignas invocadas. Isso faz os ataques das armas naturais dessas criaturas sempre fracassarem e o atacante recuar caso seu ataque tenha que tocar a criatura protegida. As criaturas invocadas bondosas são imunes a esse efeito. A proteção contra o contato de criaturas invocadas termina se a criatura protegida atacar ou tentar forçar a barreira contra uma criatura bloqueada. A resistência à magia pode ignorar esse efeito e permitir que a criatura protegida seja tocada.\n\nComponente Material: Um pouco de pó de prata para traçar um circulo de 90 cm de diâmetro no chão em torno da criatura a ser protegida.\n\n* Cenário Ravenloft *\n\nEsta magia funciona normalmente, mas o Mestre deve aplicar os bônus de deflexão aplicáveis secretamente, de modo a não revelar a tendência moral dos atacantes de tendência maligna.",
   "meta": "Execução: 1 Ação Padrão · Alcance: Toque · Duração: 1 minuto/nível · Resistência: Von · RM: Sim"
  },
  {
   "id": "aura-sagrada",
   "nome": "Aura Sagrada",
   "org": "modelo",
   "dia": 3,
   "nc": 14,
   "desc": "Uma aura brilhante de energia divina envolve o alvo, protegendo-o de ataques, concedendo-lhe resistência às magias conjuradas por criaturas malignas e cegando as criaturas malignas que o atacarem. Essa abjuração gera quatro efeitos.\n\nPrimeiro, cada criatura protegida recebe +4 de bônus de deflexão na CA e +4 de bônus de resistência para os testes de resistência. Diferente de proteção contra o mal, esse benefício se aplica a todos os ataques e não apenas aos golpes desferidos por criaturas Más.\n\nSegundo, cada criatura protegida recebe Resistência à Magia 25 contra magias com o descritor [Mal] ou conjuradas por criaturas Más.\n\nTerceiro, a abjuração bloqueia a possessão e influências mentais, da mesma forma que proteção contra o mal.\n\nFinalmente, caso a criatura maligna atinja uma criatura protegida em combate corpo a corpo, o atacante ficará cego (um teste de resistência de Fortitude anula o efeito, como cegueira/surdez, mas contra a CD da aura sagrada).\n\nFoco: Um pequeno relicário contendo alguma relíquia sagrada, como um pedaço do manto de um santo ou um pergaminho com textos sagrados. O relicário custa no mínimo 500 PO.",
   "meta": "Execução: 1 Ação Padrão · Alcance: 6 m · Duração: 1 rodada/nível · RM: Sim"
  },
  {
   "id": "maldicao-brutos",
   "nome": "Maldição dos Brutos",
   "org": "bônus de Bahamut",
   "dia": 3,
   "nc": 14,
   "desc": "Você concede +1 de bônus de aprimoramento por nível do conjurador para uma habilidade física da criatura tocada (Força, Constituição ou Despesa). Entretanto, isso reduz temporariamente a Inteligência e o Carisma do alvo (ambos) na mesma quantidade de pomos fornecida pela magia. Caso isso reduza qualquer habilidade para 3, a magia será anulada. Portanto, um clérigo de 5º nível poderia conjurar maldição dos brotos sobre um bárbaro para aumentar a sua Força em 4 pontos, mas reduziria sua Inteligência e o seu Carisma em 4 pomos. Se a Inteligência ou o Carisma original do bárbaro for 6, a magia não surtirá efeito.",
   "meta": "Execução: 1 Ação Padrão · Alcance: Toque · Duração: 1 rodada/nível · Resistência: Fort · RM: Sim"
  },
  {
   "id": "bencao",
   "nome": "Benção",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "Eles recebem +1 de bônus de moral em suas jogadas de ataque e nos testes de resistência contra efeitos de medo. A benção serve de contramágica e dissipa maldição menor.\n\n* Atenção no App +1 nos testes contra o medo não está sendo somado, para que o bônus do ataque esteja sendo contado continuamente.",
   "meta": "Execução: 1 Ação Padrão · Alcance: 15 m · Duração: 1 minuto/nível · RM: Sim"
  },
  {
   "id": "ajuda",
   "nome": "Ajuda",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "Essa magia concede ao alvo +1 de bônus de moral para jogadas de ataque e testes de resistência contra efeitos de medo, além de 1d8 + nível do conjurador (máximo de +10) pontos de vida temporários.\n\n### Atenção os Bônus de +1 nos testes de Resistência não serão calculados automaticamente no App para que os Bônus de Acerto e PV esteja ativos em tempo integral ####",
   "meta": "Execução: 1 Ação Padrão · Alcance: Toque · Duração: 1 minuto/nível · RM: Sim"
  },
  {
   "id": "detectar-mal",
   "nome": "Detectar o Mal",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "A quantidade de informação revelada depende do tempo gasto para analisar uma área ou personagem em particular.\n\n1ª rodada: Presença ou ausência de maldade.\n\n2ª rodada: Quantidade de auras malignas (criaturas, objetos ou magias) na área e a intensidade da aura maligna mais poderosa. Se o conjurador for Bom, a intensidade da aura maligna for mais poderosa que avassaladora (veja abaixo) e tiver o dobro ou mais que o nível do personagem, ele ficará atordoado durante 1 rodada e a magia será dissipada.\n\n3ª rodada: A intensidade e a localização de cada aura. Se uma aura estiver fora da linha de visão do conjurador, ele descobre sua direção geral, mas não a localização exata.\n\nIntensidade da Aura: O poder maligno e a intensidade de uma aura dependem do tipo da criatura ou do objeto sendo analisado e dos DV, nível de conjurador ou (no caso de um clérigo) nível de classe do personagem; consulte a tabela. Se uma aura se enquadra em mais de uma categoria de intensidade, a magia indica a mais poderosa.\n\nPor exemplo: segundo a tabela, uma criatura planar maligna com 12 DV possui uma aura maligna avassaladora. Um clérigo bondoso que conjurar essa magia sobre a área ocupada pela criatura, e analisá-la durante mais de 1 rodada, perderá a magia e estará atordoado durante 1 rodada caso seja um personagem de 6° nível ou inferior.\n\nTempo de Existência da Aura: Quanto tempo uma aura permanece ativa depende de sua intensidade original (para magias) ou de quando foi destruída (para criaturas ou itens mágicos). Se essa magia for direcionada sobre estes locais, ela indicará uma intensidade de aura fraca (a mais suave); o quanto esta aura perdura depende de sua intensidade original: Intensidade Original Duração Fraca 1d6 rodadas Moderada 1d6 minutos Poderosa 1d6 x 10 minutos Avassalador 1d6 dias Os animais, armadilhas, venenos e outros perigos potenciais não são malignos e esta magia não é capaz de detectá-los.\n\nA cada rodada, é possível tentar analisar uma nova área. A magia atravessa barreiras com até 30 cm de pedra, 2, 5 cm de metal comum, uma folha fina de chumbo ou 90 cm de madeira ou terra.\n\n* Cenário Ravenloft *\n\nConsulte Detectando Tendência.",
   "meta": "Execução: 1 Ação Padrão · Alcance: 18 m · Duração: Conc, até $ Min · RM: Não"
  },
  {
   "id": "curar-graves",
   "nome": "Curar Ferimentos Graves",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "Como curar ferimentos leves, mas curar ferimentos graves recupera 3d8 pontos de vida +1 por nível de conjurador (máximo +15)",
   "meta": "Execução: 1 Ação Padrão · Alcance: Toque · Duração: Inst · Resistência: Von · RM: Sim"
  },
  {
   "id": "neutralizar-venenos",
   "nome": "Neutralizar Venenos",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "O personagem desintoxica uma criatura tocada de qualquer tipo de veneno. A criatura envenenada não sofre nenhum efeito adicional do veneno e qualquer efeito temporário acaba, porém a magia não reverte efeitos Instantâneos, como perda de pontos de vida, dano temporário de habilidade ou efeitos que não permanentes. Por exemplo, se o veneno causou 3 pontos de dano na Constituição da criatura e ameaça causar mais dano posteriormente, essa magia impede o dano futuro, mas não repara o dano já causado. A criatura fica imune a qualquer veneno ao qual é exposta pela duração da magia. Diferente de retardar envenenamento, tal efeito não prolonga para depois a duração do veneno – a criatura não precisa fazer nenhum teste de resistência contra os efeitos do veneno ao longo da duração da magia. Essa magia também neutraliza venenos em uma criatura ou objeto venenosos pela duração da magia, a escolha do conjurador.\n\nComponente Material: Um pedaço de carvão.\n\n* Cenário Ravenloft *",
   "meta": "Execução: 1 Ação Padrão · Alcance: Toque · Duração: 1 minuto/nível · Resistência: Von · RM: Sim"
  },
  {
   "id": "destruicao-sagrada",
   "nome": "Destruição Sagrada",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "O personagem invoca poderes sagrados para destruir seus inimigos. Somente as criaturas Más ou Neutras são afetadas pela magia; criaturas Boas são imunes.\n\nA magia causa 1d8 pontos de dano a cada 2 níveis de conjurador (máximo 5d8) contra cada criatura maligna na área afetada (ou 1d6 pontos de dano por nível de conjurador, máximo 10d6, em extra-planares malignos) cegando-as durante 1 rodada. Um sucesso em um teste de resistência de Vontade reduz o dano I metade e anula o efeito de cegar.\n\nA magia inflige apenas a metade do dano em criaturas que não sejam Boas, nem Más e elas não ficam cegas. Elas podem reduzir o dano a metade novamente (para um quarto do resultado) com um sucesso no teste de resistência de Vontade.",
   "meta": "Execução: 1 Ação Padrão · Alcance: Médio · Duração: Inst (1 Rod); veja texto · Resistência: Von · RM: Sim"
  },
  {
   "id": "remover-doencas",
   "nome": "Remover Doenças",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "magia também mata parasitas, inclusive a gosma verde e outros. Algumas doenças especiais não podem ser anuladas ou só podem ser neutralizadas por personagens que tenham um determinado nível do conjurador ou superior.\n\nObservação: Como a duração da magia é instantânea, ela não previne novas infecções se o alvo for exposto a mesma doença em outra ocasião.",
   "meta": "Execução: 1 Ação Padrão · Alcance: Toque · Duração: Inst · Resistência: Fort · RM: Sim"
  },
  {
   "id": "dissipar-mal",
   "nome": "Dissipar o Mal",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "sobre um objeto ou criatura tocada Uma energia sagrada, clara e brilhante envolve o conjurador. Este poder gera três efeitos: \n\n1. O alvo recebe +4 de bônus de deflexão na CA contra ataques de criaturas malignas.\n\n2. Ao realizar um ataque de toque corporal contra uma criatura maligna de outro plano, ele poderá tentar enviá-la de volta para seu plano de origem.\n\nA criatura consegue evitar esse efeito com um teste de resistência de Vontade (a RM se aplica). Esse uso descarrega e dissipar a magia.\n\n3. Com um toque, o personagem é capaz de dissipar automaticamente um encantamento conjurado por uma criatura maligna ou uma magia maligna. Exceção: As magias que não são afetadas por dissipar magia também não podem ser afetadas por dissipar o mal. Os testes de resistência e a RM não se aplicam a esse efeito. Esse uso descarrega e dissipa a magia.\n\nDissipar a Ordem Abjuração [Caos] Como dissipar o mal, mas o personagem estará cercado por uma energia caótica e amarelada, e a magia afeta criaturas e magias Leais em vez de Más.\n\n* Cenário Ravenloft *\n\nConsulte Abjuração. A magia dissipa encantamentos conjurados por criaturas e magias malignos. No entanto, geralmente é ineficaz contra maldições de vingança (veja “Maldições”).",
   "meta": "Execução: 1 Ação Padrão · Alcance: Toque · Duração: 1 rodada/nível · RM: Texto"
  },
  {
   "id": "palavra-sagrada",
   "nome": "Palavra Sagrada",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "Qualquer criatura não bondosa dentro da área que ouça a palavra sagrada sofre os seguintes efeitos: DV Efeito Igual ao nível do conjurador Surdez Até o nível do conjurador -1 Cegueira, surdez Até o nível do conjurador -5 Paralisia, cegueira, surdez Até o nível do conjurador -10 Morte, paralisia, cegueira, surdez. Os efeitos são acumulativos e coexistentes. Não é permitido teste de resistência contra esses efeitos. Surdez: A criatura fica surda por 1d4 rodadas. Cegueira: A criatura fica cega por 1d4 rodadas. Paralisia: A criatura fica paralisada e indefesa por 1d10 minutos. Morte: Criaturas vivas morrem. Os mortos-vivos são destruídos. Além disso, se o personagem estiver em se plano natal, as criaturas extra-planares malignas ou neutras na área são instantaneamente banidas para seu plano de origem. As criaturas banidas não podem retornar pelo menos até 24 horas. Esse efeito funciona independente se da criatura ter ouvido a palavra sagrada. O efeito de banimento permite um teste de resistência de Vontade (com -4 de penalidade) para anulá-lo. As criaturas que tenham mais PV que o nível de conjurador do personagem não são afetadas pela palavra sagrada.\n\n* Cenário Ravenloft *\n\nConsulte Abjuração, Extra Planar.",
   "meta": "Execução: 1 Ação Padrão · Alcance: 12 m · Duração: Inst · Resistência: Von · RM: Sim"
  },
  {
   "id": "santificar",
   "nome": "Santificar",
   "org": "modelo",
   "dia": 1,
   "nc": 14,
   "desc": "Santificar torna um local, construção ou estrutura um lugar santificado, gerando quatro efeitos principais.\n\nPrimeiro, o local ou estrutura adquire o efeito de um círculo mágico contra o mal.\n\nSegundo, todos os testes de Carisma feitos para expulsar mortos-vivos recebem +4 de bônus sagrado e os testes de Carisma feitos paia comandar Mortos-Vivos sofrem -4 de penalidade Resistência a magia não se aplica a efeito. (Isso não se aplica a versão druida da magia).\n\nTerceiro, nenhum corpo enterrado no local santificado pode ser transformado em um morto-vivo.\n\nFinalmente, o personagem pode colocar um único efeito mágico no local santificado. A magia permanece durante 1 ano e funciona dentro de todo o local, independente de sua duração e área de efeito. O personagem pode escolher se a magia é ativada para todas as criaturas, todas da sua fé ou tendência ou todas de outra fé ou tendência. Por exemplo, o personagem pode criar um efeito de benção que afeta todas as criaturas de sua tendência e fé na área ou o efeito de maldição menor que atrapalha as criaturas de tendência oposta ou inimigo da fé na área. Ao término de um ano, o efeito escolhido se dissipa, mas pode ser renovado ou substituído conjurando santificar novamente.\n\nEfeitos de magia que podem ser aplicados em um local santificado: ajuda, maldição menor, causar medo, escuridão, luz do dia, proteção contra a morte, escuridão profunda, detectar o mal, detectar magia, âncora dimensional, discernir mentiras, dissipar magia, suportar elementos, movimentação livre, purgar invisibilidade, proteção contra elementos, remover medo, resistência a energia, silêncio, idiomas e zona da verdade. Os testes de resistência e resistência à magia se aplicam normalmente a esses efeitos. (Veja a descrição individual de cada magia para detalhes). Uma área pode receber apenas uma magia santificar (e seu efeito de magia associado) por vez. Santificar serve como contra mágica mas não dissipa conspurcar.\n\nComponente Material: Ervas, óleos e incenso com valor mínimo de 1.000 PO mais 1.000 PO por nível da magia a ser aplicada na área santificada.\n\n* Cenário Ravenloft *\n\nEsta magia funciona normalmente, exceto que sua duração é indefinida ao invés de instantânea.\n\nEmbora os efeitos concedidos por esta magia não possam ser dissipados, eles se dissipam gradualmente se o local não for mantido por meio do uso e adoração regulares. Se o local for abandonado por qualquer motivo, os efeitos de santificar desaparecerão após um número de anos igual ao seu nível de conjurador.\n\nSe o conjurador deseja atribuir um efeito de magia para o local santificado, consulte Detectando a Tendência.",
   "meta": "Execução: 24 Hrs · Alcance: Toque · Duração: Inst · RM: Texto"
  }
 ],
 "talentos": [
  [
   "Ataque Poderoso",
   "Antes de atacar, troca parte do ataque por dano (até o valor do BBA). Com arma de duas mãos, cada −1 no ataque vira +2 no dano."
  ],
  [
   "Ataque Poderoso Aprimorado",
   "Com arma de duas mãos, o dano do Ataque Poderoso é 1,5×: +3 de dano para cada −1 no ataque."
  ],
  [
   "Investida Poderosa",
   "Uma investida bem-sucedida causa o dano normal mais o dobro do modificador de Força."
  ],
  [
   "Saltar e Golpear",
   "Investida combinada com um salto dobra (ou triplica, com arma de duas mãos) o bônus do Ataque Poderoso."
  ],
  [
   "Empunhadura Primata",
   "Empunha armas de uma categoria de tamanho acima da sua (−2 no ataque). É o que deixa Snaga usar um Machado Grande."
  ],
  [
   "Trespassar",
   "Ao derrubar um inimigo em corpo a corpo, faz de graça um ataque extra contra outro alvo ao alcance."
  ],
  [
   "Trespassar Supremo",
   "Permite um passo de 1,5 m entre os ataques concedidos pelo Trespassar."
  ],
  [
   "Fúria (+2/dia)",
   "Entra em fúria: +4 Força e Constituição, +2 em Vontade, −2 na CA, por 3 + mod. Con rodadas. Somada aos outros usos diários."
  ],
  [
   "Fúria Destrutiva",
   "Na fúria, +8 em testes de Força para arrombar portas e quebrar objetos."
  ],
  [
   "Fúria Assustadora",
   "Na fúria, desmoraliza um inimigo a até 9 m como ação livre (fica abalado)."
  ],
  [
   "Frenesi (+4/dia)",
   "Entra em frenesi: +6 Força e um ataque extra na ação total; −4 CA e 2 de dano por rodada. Deve atacar o alvo mais próximo."
  ],
  [
   "Frenesi Imortal",
   "No frenesi, continua lutando mesmo com 0 PV ou menos, até o frenesi acabar."
  ],
  [
   "Inspirar Frenesi (+1/dia)",
   "Na fúria/frenesi, concede o frenesi aos aliados voluntários a até 3 m."
  ],
  [
   "Duro de Matar",
   "Estabiliza sozinho quando está com PV negativos."
  ],
  [
   "Esquiva Sobrenatural",
   "Mantém o bônus de Destreza na CA mesmo quando surpreso ou contra invisíveis."
  ],
  [
   "Esquiva Sobrenatural Aprimorada",
   "Não pode ser flanqueado (nem sofre ataque furtivo por flanqueamento de ladinos de nível próximo)."
  ],
  [
   "Sentir Armadilhas +2",
   "+2 em Reflexos para evitar armadilhas e +2 de esquiva na CA contra elas."
  ],
  [
   "Movimento Rápido (+3 m)",
   "Deslocamento 3 m maior sem armadura pesada nem carga pesada."
  ],
  [
   "Liderança",
   "Atrai um parceiro leal e um grupo de seguidores."
  ],
  [
   "Analfabetismo",
   "Bárbaro não sabe ler nem escrever sem gastar pontos de perícia para isso."
  ]
 ],
 "pericias": [
  [
   "Intimidar",
   19
  ],
  [
   "Concentração",
   10
  ],
  [
   "Cavalgar",
   9
  ],
  [
   "Ouvir",
   9
  ],
  [
   "Sobrevivência",
   8
  ],
  [
   "Adestrar Animais",
   7
  ],
  [
   "Observar",
   3
  ],
  [
   "Atuação",
   2
  ],
  [
   "Avaliação",
   2
  ],
  [
   "Blefar",
   2
  ],
  [
   "Conhecimento",
   2
  ],
  [
   "Conhecimento (Arcano)",
   2
  ],
  [
   "Conhecimento (Arquitetura e Engenharia)",
   2
  ],
  [
   "Conhecimento (Geografia)",
   2
  ],
  [
   "Conhecimento (História)",
   2
  ],
  [
   "Conhecimento (Local)",
   2
  ],
  [
   "Conhecimento (Masmorras)",
   2
  ],
  [
   "Conhecimento (Natureza)",
   4
  ],
  [
   "Conhecimento (Nobreza e Realeza)",
   2
  ],
  [
   "Conhecimento (Planos)",
   4
  ],
  [
   "Conhecimento (Religião)",
   2
  ],
  [
   "Cura",
   2
  ],
  [
   "Diplomacia",
   2
  ],
  [
   "Disfarce",
   2
  ],
  [
   "Falsificação",
   2
  ],
  [
   "Obter Informação",
   2
  ],
  [
   "Ofícios",
   2
  ],
  [
   "Procurar",
   2
  ],
  [
   "Sentir Motivação",
   2
  ],
  [
   "Usar Cordas",
   2
  ],
  [
   "Saltar",
   -29
  ],
  [
   "Escalar",
   -41
  ],
  [
   "Furtividade",
   -45
  ],
  [
   "Acrobacia",
   -46
  ],
  [
   "Arte da Fuga",
   -48
  ],
  [
   "Esconder-se",
   -48
  ],
  [
   "Equilíbrio",
   -48
  ],
  [
   "Prestidigitação",
   -48
  ],
  [
   "Natação",
   -97
  ]
 ],
 "itens": {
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
 },
 "calc": {
  "bba": 14,
  "bbaIter": [
   14,
   9,
   4
  ],
  "abil": {
   "for": {
    "base": 18,
    "enh": 0
   },
   "des": {
    "base": 14,
    "enh": 0
   },
   "con": {
    "base": 24,
    "enh": 6
   },
   "int": {
    "base": 12,
    "enh": 3
   },
   "sab": {
    "base": 15,
    "enh": 0
   },
   "car": {
    "base": 14,
    "enh": 1
   }
  },
  "ca": {
   "base": 10,
   "armor": 4,
   "shield": 5,
   "natural": 1
  },
  "saves": {
   "fortNonCon": 13,
   "refNonDex": 4,
   "vonNonWis": 5
  },
  "atkMisc": 1,
  "weapon": {
   "nome": "Ira de Bahamut",
   "dice": "3d6",
   "enh": 1,
   "enhRage": 2,
   "crit": "20/×3",
   "twoH": true
  },
  "unarmed": {
   "nome": "Ataque desarmado",
   "dice": "1d3",
   "crit": "20/×2"
  },
  "paRatio": 3,
  "rage": {
   "str": 6,
   "con": 6,
   "will": 3,
   "ac": -2
  },
  "frenzy": {
   "str": 6,
   "ac": -4,
   "dmgPerRound": 2
  },
  "charge": {
   "atk": 2,
   "ac": -2
  },
  "maldicaoNC": 14,
  "uncannyDodge": true,
  "hd": 14,
  "nivel": 18
 }
};
