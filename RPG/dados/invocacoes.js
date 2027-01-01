// Magias de invocação do Druida (até o 4º círculo) e familiares, conforme o
// Livro do Jogador 2024 em português (cap. 7 e apêndice B). Gera a ficha de
// cada criatura para o círculo escolhido. Usado por js/ferramentas.js.
// Duas correções em relação à impressão em português, conferidas com o livro em
// inglês: o Espírito Bestial tem For 18, Des 11, Con 16, Int 4, Sab 14, Car 5
// (a página em português repete os atributos do Espírito Ínfero), e o Inseto
// Gigante tem Sab 14 e Car 3 (a impressão troca os dois; a Percepção Passiva 12
// do próprio bloco confirma Sab 14).
window.INVOCACOES = function (P) {
  "use strict";
  const atk = P.ataqueTxt || "+7", cd = P.cdTxt || "15";
  const md = v => { const n = Math.floor((v - 10) / 2); return (n >= 0 ? "+" : "−") + Math.abs(n); };
  const atr = a => ["For", "Des", "Con", "Int", "Sab", "Car"].map((n, i) => [n, a[i], md(a[i])]);
  const nAt = c => Math.floor(c / 2);
  const ataques = (c, nome) => nAt(c) > 1 ? `O espírito faz ${nAt(c)} ataques de ${nome}.` : `O espírito faz 1 ataque de ${nome}.`;
  const regra = "Aliado seu e do grupo. Age logo depois de você, na sua Iniciativa, e obedece a comandos falados (sem gastar ação). Sem comando, usa Esquivar e se afasta do perigo. Some com 0 PV ou quando a magia termina.";

  return [
    {
      id: "fera", magia: "Invocar Fera", circ: 2, dur: { h: 1 }, conc: true,
      cabe: "Ação · 27 m · Concentração, até 1 hora · M: pluma, tufo de pelo e rabo de peixe numa bolota dourada (200 PO); não é gasto: compra uma vez e reutiliza sempre",
      formas: [["terra", "Terra (lobo)"], ["ar", "Ar (falcão)"], ["agua", "Água (tubarão)"]],
      gerar(c, f) {
        const pv = (f === "ar" ? 20 : 30) + 5 * (c - 2);
        const desl = { terra: "9 m, Escalada 9 m", ar: "9 m, Voo 18 m", agua: "9 m, Natação 9 m" }[f];
        const tr = f === "ar"
          ? [["Sobrevoo", "Não provoca Ataques de Oportunidade quando voa para fora do alcance de um inimigo."]]
          : [["Táticas de Grupo", "Vantagem numa jogada de ataque contra uma criatura se um aliado do espírito, sem a condição Incapacitado, estiver a até 1,5 m dela."]];
        if (f === "agua") tr.unshift(["Respirar na Água", "Só respira debaixo d’água."]);
        return {
          nome: `Espírito Bestial de ${{ terra: "Terra", ar: "Ar", agua: "Água" }[f]} (${c}º)`, img: `bestial-${f}`,
          tipo: "Fera Pequena, Neutra", ca: 11 + c, pv, desl,
          atr: atr([18, 11, 16, 4, 14, 5]),
          sentidos: "Visão no Escuro 18 m, Percepção Passiva 12", idiomas: "Compreende os idiomas que você fala",
          tracos: tr,
          acoes: [["Ataques Múltiplos", ataques(c, "Dilacerar")],
                  ["Dilacerar", `Ataque corpo a corpo ${atk}, alcance 1,5 m. Dano: 1d8 + ${4 + c} Perfurante.`]],
          regra
        };
      }
    },
    {
      id: "feerico", magia: "Convocar Feérico", circ: 3, dur: { h: 1 }, conc: true,
      cabe: "Ação · 27 m · Concentração, até 1 hora · M: flor dourada (300 PO); não é gasto: compra uma vez e reutiliza sempre",
      formas: [["alegre", "Alegre"], ["enfurecido", "Enfurecido"], ["malandro", "Malandro"]],
      gerar(c, f) {
        const humor = {
          alegre: ["Alegre", `Uma criatura que o espírito vê a até 3 m faz salvaguarda de Sabedoria CD ${cd}. Falha: Enfeitiçada por você e pelo espírito por 1 minuto ou até sofrer dano.`],
          enfurecido: ["Enfurecido", "O espírito tem Vantagem no próximo ataque que fizer antes do fim deste turno."],
          malandro: ["Malandro", "O espírito enche um cubo de 3 m a até 1,5 m dele com Escuridão mágica, até o fim do próximo turno dele."]
        }[f];
        return {
          nome: `Espírito Feérico ${humor[0]} (${c}º)`, img: `feerico-${f}`,
          tipo: "Feérico Pequeno, Neutro", ca: 12 + c, pv: 30 + 10 * (c - 3), desl: "9 m, Voo 9 m",
          atr: atr([13, 16, 14, 14, 11, 16]),
          imun: "Enfeitiçado", sentidos: "Visão no Escuro 18 m, Percepção Passiva 10", idiomas: "Silvestre; compreende os idiomas que você fala",
          acoes: [["Ataques Múltiplos", ataques(c, "Lâmina Feérica")],
                  ["Lâmina Feérica", `Ataque corpo a corpo ${atk}, alcance 1,5 m. Dano: 2d6 + ${3 + c} Energético.`]],
          bonus: [["Passo Feérico", `Teleporta-se até 9 m para um espaço desocupado que vê. Depois, efeito do humor ${humor[0]}: ${humor[1]}`]],
          regra
        };
      }
    },
    {
      id: "elemental", magia: "Convocar Elemental", circ: 4, dur: { h: 1 }, conc: true,
      cabe: "Ação · 27 m · Concentração, até 1 hora · M: ar, pedra, cinzas e água num frasco com ouro (400 PO); não é gasto: compra uma vez e reutiliza sempre",
      formas: [["terra", "Terra"], ["ar", "Ar"], ["agua", "Água"], ["fogo", "Fogo"]],
      gerar(c, f) {
        const N = { terra: "Terra", ar: "Ar", agua: "Água", fogo: "Fogo" }[f];
        const desl = { terra: "12 m, Escavação 12 m", ar: "12 m, Voo 12 m (pairar)", agua: "12 m, Natação 12 m", fogo: "12 m" }[f];
        const res = { terra: "Cortante e Perfurante", ar: "Elétrico e Trovejante", agua: "Ácido", fogo: "" }[f];
        const dano = { terra: "Contundente", ar: "Elétrico", agua: "Gélido", fogo: "Ígneo" }[f];
        return {
          nome: `Espírito Elemental de ${N} (${c}º)`, img: `elemental-${f}`,
          tipo: "Elemental Médio, Neutro", ca: 11 + c, pv: 50 + 10 * (c - 4), desl,
          atr: atr([18, 15, 17, 4, 10, 16]),
          resist: res, imun: (f === "fogo" ? "Ígneo, " : "") + "Venenoso; Envenenado, Exaustão, Paralisado, Petrificado",
          sentidos: "Visão no Escuro 18 m, Percepção Passiva 10", idiomas: "Primordial; compreende os idiomas que você fala",
          tracos: f === "terra" ? [] : [["Estado Amorfo", "Passa por um espaço de apenas 2,5 cm de largura sem contar como Terreno Difícil."]],
          acoes: [["Ataques Múltiplos", ataques(c, "Pancada")],
                  ["Pancada", `Ataque corpo a corpo ${atk}, alcance 1,5 m. Dano: 1d10 + ${4 + c} ${dano}.`]],
          regra
        };
      }
    },
    {
      id: "inseto", magia: "Inseto Gigante", circ: 4, dur: { min: 10 }, conc: true,
      cabe: "Ação · 18 m · Concentração, até 10 minutos · sem material",
      formas: [["aranha", "Aranha"], ["centopeia", "Centopeia"], ["vespa", "Vespa"]],
      gerar(c, f) {
        const N = { aranha: "Aranha", centopeia: "Centopeia", vespa: "Vespa" }[f];
        const acoes = [["Ataques Múltiplos", `O inseto faz ${nAt(c)} ${nAt(c) > 1 ? "ataques" : "ataque"}.`],
                       ["Punição Venenosa", `Ataque corpo a corpo ${atk}, alcance 3 m. Dano: 1d6 + ${3 + c} Perfurante mais 1d4 Venenoso.`]];
        if (f === "aranha") acoes.push(["Raio de Teia", `Ataque à distância ${atk}, alcance 18 m. Dano: 1d10 + ${3 + c} Contundente, e o Deslocamento do alvo cai a 0 até o início do próximo turno do inseto.`]);
        return {
          nome: `${N} Gigante (${c}º)`, img: `inseto-${f}`,
          tipo: "Fera Grande, Sem Alinhamento", ca: 11 + c, pv: 30 + 10 * (c - 4),
          desl: "12 m, Escalada 12 m" + (f === "vespa" ? ", Voo 12 m" : ""),
          atr: atr([17, 13, 15, 4, 14, 3]),
          sentidos: "Visão no Escuro 18 m, Percepção Passiva 12", idiomas: "Compreende os idiomas que você conhece",
          tracos: [["Escalada de Aranha", "Escala superfícies difíceis, inclusive de cabeça para baixo no teto, sem teste."]],
          acoes,
          bonus: f === "centopeia" ? [["Cuspe Venenoso", `Uma criatura que o inseto vê a até 3 m faz salvaguarda de Constituição CD ${cd}. Falha: Envenenada até o início do próximo turno do inseto.`]] : [],
          regra
        };
      }
    },
    // ----- Magias de área: não criam criaturas com PV, mas ficam na lista enquanto duram -----
    {
      id: "animais", magia: "Invocar Animais", circ: 3, dur: { min: 10 }, conc: true, area: true,
      cabe: "Ação · 18 m · Concentração, até 10 minutos",
      gerar(c) {
        return {
          nome: `Bando espectral (${c}º)`, img: "bando-animais", tipo: "Bando Grande de animais espectrais e intangíveis (lobos, serpentes ou pássaros, à sua escolha)",
          area: [
            ["Mover o bando", "Quando você se move no seu turno, pode mover o bando até 9 m para um espaço desocupado que você vê."],
            ["Dano", `Quando o bando chega a até 3 m de uma criatura que você vê, ou ela entra ou termina o turno a até 3 m dele, você pode forçar uma salvaguarda de Destreza CD ${cd}. Falha: ${3 + (c - 3)}d10 Cortante. Uma vez por turno por criatura.`],
            ["Proteção", "Você tem Vantagem em salvaguardas de Força enquanto estiver a até 1,5 m do bando."]
          ]
        };
      }
    },
    {
      id: "menores", magia: "Invocar Elementais Menores", circ: 4, dur: { min: 10 }, conc: true, area: true,
      cabe: "Ação · Pessoal · Concentração, até 10 minutos",
      gerar(c) {
        return {
          nome: `Elementais menores (${c}º)`, img: "elementais-menores", tipo: "Espíritos elementais voando à sua volta, numa Emanação de 4,5 m",
          area: [
            ["Dano extra", `Seus ataques que atingem uma criatura dentro da Emanação causam mais ${2 + (c - 4)}d8 de dano Ácido, Elétrico, Gélido ou Ígneo (você escolhe a cada ataque).`],
            ["Terreno", "O terreno da Emanação é Terreno Difícil para seus inimigos."]
          ]
        };
      }
    },
    {
      id: "floresta", magia: "Invocar Seres da Floresta", circ: 4, dur: { min: 10 }, conc: true, area: true,
      cabe: "Ação · Pessoal · Concentração, até 10 minutos",
      gerar(c) {
        return {
          nome: `Seres da floresta (${c}º)`, img: "seres-floresta", tipo: "Espíritos da natureza voando à sua volta, numa Emanação de 3 m",
          area: [
            ["Dano", `Quando a Emanação alcança uma criatura que você vê, ou ela entra ou termina o turno na Emanação, você pode forçar uma salvaguarda de Sabedoria CD ${cd}: ${5 + (c - 4)}d8 Energético, metade se passar. Uma vez por turno por criatura.`],
            ["Fuga", "Enquanto durar, você pode usar Desengajar como ação bônus."]
          ]
        };
      }
    }
  ];
};

// Familiares (Companheiro Selvagem), com a ficha completa do apêndice B.
window.FAMILIARES = {
  coruja: {
    nome: "Coruja (familiar)", img: "../../img/personagens/coruja-token.png", tipo: "Feérico Minúsculo (forma de Coruja)", ca: 11, pv: 1, desl: "1,5 m, Voo 18 m",
    atr: [["For", 3, "−4"], ["Des", 13, "+1"], ["Con", 8, "−1"], ["Int", 2, "−4"], ["Sab", 12, "+1"], ["Car", 7, "−2"]],
    pericias: "Furtividade +5, Percepção +5", sentidos: "Visão no Escuro 36 m, Percepção Passiva 15", idiomas: "—",
    tracos: [["Sobrevoo", "Não provoca Ataques de Oportunidade ao voar para fora do alcance de um inimigo."]],
    acoes: [["Sem ataques", "Como familiar, não pode atacar; usa as outras ações normalmente (Ajudar, Esconder, Disparada…)."]],
    regra: "Telepatia com você a até 30 m. Ação bônus: você vê e ouve pelos sentidos dele até o início do seu próximo turno. Entrega suas magias de toque a até 30 m usando a reação dele. Age na própria Iniciativa. Convocado com Forma Selvagem ou espaço de magia; some no Descanso Longo.",
    someNoLongo: true
  },
  aranha: {
    nome: "Aranha (familiar)", img: "../../img/personagens/caelen-aranha.png", tipo: "Ínfero Minúsculo (forma de Aranha)", ca: 12, pv: 1, desl: "6 m, escalada 6 m",
    atr: [["For", 2, "−4"], ["Des", 14, "+2"], ["Con", 8, "−1"], ["Int", 1, "−5"], ["Sab", 10, "+0"], ["Car", 2, "−4"]],
    pericias: "Furtividade +4", sentidos: "Visão no Escuro 9 m, Percepção Passiva 10", idiomas: "—",
    tracos: [["Escalada de Aranha", "Escala superfícies difíceis, inclusive tetos, sem teste."], ["Andar na Teia", "Ignora as restrições de movimento de teias e sabe onde está qualquer criatura que toque a mesma teia."]],
    acoes: [["Sem ataques", "Como familiar, não pode atacar (a Mordida do Livro dos Monstros não vale); usa as outras ações normalmente (Ajudar, Esconder, Disparada…)."]],
    regra: "Convocar Familiar (ritual do livro: 1 hora + 10 min, incenso de 10 PO consumido). Telepatia com você a até 30 m. Ação Bônus: você vê e ouve pelos sentidos dela até o início do seu próximo turno. Entrega suas magias de toque (Toque Vampírico, Toque Necrótico) a até 30 m usando a Reação dela. Age na própria Iniciativa. A 0 PV some até ser convocada de novo. Ação Usar Magia: guarda na minidimensão ou chama de volta a até 9 m.",
    someNoLongo: false
  },
  corvo: {
    nome: "Corvo (familiar)", img: "../../img/itens/sunniva/corvo.jpg", tipo: "Feérico Minúsculo (forma de Corvo)", ca: 12, pv: 2, desl: "3 m, Voo 15 m",
    atr: [["For", 2, "−4"], ["Des", 14, "+2"], ["Con", 10, "+0"], ["Int", 5, "−3"], ["Sab", 13, "+1"], ["Car", 6, "−2"]],
    pericias: "Percepção +3", sentidos: "Percepção Passiva 13", idiomas: "—",
    tracos: [["Mimetismo", "Imita sons simples que ouviu, como um sussurro ou um piado. Quem ouve percebe a imitação com Sabedoria (Intuição) CD 10."]],
    acoes: [["Sem ataques", "Como familiar, não pode atacar; usa as outras ações normalmente (Ajudar, Esconder, Disparada…)."]],
    regra: "Telepatia com você a até 30 m. Ação bônus: você vê e ouve pelos sentidos dele até o início do seu próximo turno. Entrega suas magias de toque a até 30 m usando a reação dele. Age na própria Iniciativa. Convocado com Forma Selvagem ou espaço de magia; some no Descanso Longo.",
    someNoLongo: true
  }
};
