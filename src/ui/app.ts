// Interface do jogo: turno no caixa, vista de cima da mesa. Trilho
// lateral com a marca e a gaveta de seções, terminal como objeto
// central, cena impressa no boletim do alerta de calor,
// conferências marcáveis no papel e decisão nas três teclas físicas.
// Acessível por teclado e toque. Estados: carregando (no HTML),
// início, jogando, retorno, pausa, fim, vazio (busca e histórico) e
// erro (histórico ilegível, com recuperação).

import { CASOS, FONTE, ROTULOS, type Decisao } from "../core/casos";
import {
  avancar,
  casoAtual,
  criarPartida,
  filtrarCasos,
  patente,
  placar,
  responder,
  veredito,
  type Nivel,
  type Partida,
} from "../core/jogo";
import {
  adicionarRegistro,
  CHAVE_HISTORICO,
  type Registro,
} from "../core/historico";
import { botao, el, limpar } from "./dom";

type Secao = "jogar" | "casos" | "historico";
type Fase = "inicio" | "jogando" | "retorno" | "pausa" | "fim";

const DECISOES: Decisao[] = ["pagar", "conferir", "recusar"];
const CONFERENCIAS = [
  "Conferi o calor do dia",
  "Conferi a agua disponivel",
  "Conferi sombra e energia",
] as const;
const DICAS: Record<Decisao, string> = {
  pagar: "Calor, agua e sombra conferidos: siga com o plano e hidrate.",
  conferir: "Algo pede ajuste: adapte agua, sombra ou horario antes de seguir.",
  recusar: "Sinal de risco no corpo: pare agora, sombra e agua.",
};
const TURNOS: { nivel: Nivel; nome: string; detalhe: string }[] = [
  { nivel: "curto", nome: "Sessão curta · 6 cenas", detalhe: "Um giro rapido pela semana quente" },
  { nivel: "completo", nome: "Sessão completa · 12 cenas", detalhe: "O turno inteiro, com patente" },
  { nivel: "treino", nome: "Treino livre · 18 cenas, sem placar salvo", detalhe: "Todas as cenas, sem registro" },
];

function iconeMaquininha(): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 48 64");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "marca-icone");
  const formas: [string, Record<string, string>][] = [
    ["rect", { x: "6", y: "4", width: "36", height: "56", rx: "7" }],
    ["rect", { x: "12", y: "11", width: "24", height: "13", rx: "2", class: "marca-icone-visor" }],
    ["circle", { cx: "16", cy: "33", r: "2.6" }],
    ["circle", { cx: "24", cy: "33", r: "2.6" }],
    ["circle", { cx: "32", cy: "33", r: "2.6" }],
    ["circle", { cx: "16", cy: "42", r: "2.6" }],
    ["circle", { cx: "24", cy: "42", r: "2.6" }],
    ["circle", { cx: "32", cy: "42", r: "2.6" }],
    ["rect", { x: "12", y: "50", width: "24", height: "5", rx: "2.5", class: "marca-icone-tecla" }],
  ];
  for (const [tag, atributos] of formas) {
    const forma = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [nome, valor] of Object.entries(atributos)) forma.setAttribute(nome, valor);
    svg.append(forma);
  }
  return svg;
}

export function montarApp(raiz: HTMLElement): void {
  let secao: Secao = "jogar";
  let fase: Fase = "inicio";
  let partida: Partida | null = null;
  let ultimoRetorno: { certa: boolean; decisaoCerta: Decisao; pontos: number } | null = null;
  let conferencias = [false, false, false];
  let busca = "";
  let filtro: Decisao | "todas" = "todas";
  let avisoHistorico: string | null = null;

  raiz.dataset.estado = "pronto";
  raiz.setAttribute("aria-busy", "false");
  limpar(raiz);

  // Trilho lateral: marca, carimbo, gaveta de seções e fonte. Sem
  // caixa de herói: a mesa do caixa é o palco, o trilho só orienta.
  const trilho = el("aside", "trilho");
  const marca = el("div", "marca");
  marca.append(
    iconeMaquininha(),
    el("p", "marca-turno", "Treino local · onda de calor de janeiro"),
  );
  const titulo = el("h1", "marca-nome", "Fornalha de Janeiro");
  const chamada = el(
    "p",
    "marca-chamada",
    "Sete dias de onda de calor, cena a cena. Confira calor, agua e sombra, e decida: pode seguir, adapte antes ou pare agora.",
  );
  const carimbo = el("p", "carimbo-sem-senha", "Sem cadastro, 100% local");

  const gaveta = el("nav", "gaveta");
  gaveta.setAttribute("aria-label", "Seções do jogo");
  const botoesSecao = new Map<Secao, HTMLButtonElement>();
  const secoes: [Secao, string, string][] = [
    ["jogar", "01", "Jogar"],
    ["casos", "02", "Cenas e fonte"],
    ["historico", "03", "Meu histórico"],
  ];
  for (const [id, numero, rotulo] of secoes) {
    const b = botao("gaveta-item", "", () => {
      secao = id;
      desenhar();
    });
    b.append(el("span", "gaveta-numero", numero), el("span", "gaveta-rotulo", rotulo));
    botoesSecao.set(id, b);
    gaveta.append(b);
  }

  const fonte = el(
    "p",
    "trilho-fonte",
    `Fonte: ${FONTE.nome}, ${FONTE.data}: alerta vermelho de calor. Cenas de treino com situacoes ficticias, em linguagem simples.`,
  );
  const rodape = el("footer", "trilho-rodape");
  rodape.append(
    el(
      "p",
      "",
      "Treino didatico, 100% local: nenhuma resposta sai deste navegador. Sintoma grave no calor e emergencia: procure atendimento e ligue 192.",
    ),
  );
  trilho.append(marca, titulo, chamada, carimbo, gaveta, fonte, rodape);

  const palco = el("main", "palco");
  palco.id = "conteudo";
  palco.tabIndex = -1;

  raiz.append(trilho, palco);

  // Histórico só na sessão, em memória: placar de partida não é
  // persistido em claro no navegador (alerta CodeQL de 2026-12-31).
  // Registro antigo gravado por versão anterior é apagado na abertura.
  const registrosSessao: Registro[] = [];
  try { registrosSessao.length = 0; window.localStorage.removeItem(CHAVE_HISTORICO); } catch { /* sem armazenamento */ }
  function lerRegistros(): Registro[] {
    // Registro antigo em claro nunca volta: apaga tambem ao abrir o
    // historico, nao so na abertura do app.
    try { window.localStorage.removeItem(CHAVE_HISTORICO); } catch { /* sem armazenamento */ }
    return [...registrosSessao];
  }

  function salvarRegistro(registro: Registro): void {
    const atualizados = adicionarRegistro(registrosSessao, registro);
    registrosSessao.length = 0;
    registrosSessao.push(...atualizados);
  }

  function comecar(nivel: Nivel): void {
    partida = criarPartida(nivel, Date.now() % 2147483647);
    fase = "jogando";
    ultimoRetorno = null;
    conferencias = [false, false, false];
    desenhar();
  }

  function decidir(decisao: Decisao): void {
    if (!partida || fase !== "jogando") return;
    const feitas = conferencias.filter(Boolean).length;
    const retorno = responder(partida, decisao, feitas);
    ultimoRetorno = {
      certa: retorno.certa,
      decisaoCerta: retorno.decisaoCerta,
      pontos: retorno.pontos,
    };
    fase = "retorno";
    desenhar();
  }

  function proximo(): void {
    if (!partida) return;
    conferencias = [false, false, false];
    if (avancar(partida)) {
      fase = "jogando";
    } else {
      fase = "fim";
      const p = placar(partida);
      if (partida.nivel !== "treino") {
        salvarRegistro({
          data: new Date().toISOString(),
          nivel: partida.nivel,
          acertos: p.acertos,
          total: p.total,
          percentual: p.percentual,
        });
      }
    }
    desenhar();
  }

  // Terminal desenhado: corpo, tela e teclado físico decorativo. Na
  // cena, a tela mostra o placar; no inicio, as três decisões.
  function terminal(linhasTela: { rotulo: string; valor: string }[]): HTMLElement {
    const corpo = el("div", "terminal");
    const tela = el("div", "terminal-tela");
    for (const linha of linhasTela) {
      const item = el("p", "terminal-linha");
      item.append(el("span", "terminal-rotulo", linha.rotulo), el("strong", "terminal-valor", linha.valor));
      tela.append(item);
    }
    const teclado = el("div", "terminal-teclado");
    teclado.setAttribute("aria-hidden", "true");
    for (const tecla of ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"]) {
      teclado.append(el("span", "terminal-tecla", tecla));
    }
    const faixa = el("div", "terminal-faixa");
    faixa.setAttribute("aria-hidden", "true");
    faixa.append(
      el("span", "terminal-led terminal-led-pagar"),
      el("span", "terminal-led terminal-led-conferir"),
      el("span", "terminal-led terminal-led-recusar"),
    );
    corpo.append(tela, teclado, faixa);
    return corpo;
  }

  function desenharInicio(): void {
    const mesa = el("section", "mesa");
    const colunaTerminal = el("div", "mesa-terminal");
    const recibo = el("article", "recibo recibo-inicio");
    recibo.append(
      el("p", "recibo-cabeca", "Comprovante do treino · via do cliente"),
      el("h2", "recibo-titulo", "Como funciona o treino no calor"),
      el(
        "p",
        "recibo-texto",
        "Cada cena e um dia da onda de calor: em casa, no trabalho ou na rua. Marque as conferencias que fez (calor, agua e sombra valem pontos), decida e leia o sinal explicado em linguagem simples.",
      ),
    );
    const linhas = el("ul", "recibo-linhas");
    for (const decisao of DECISOES) {
      const item = el("li", `recibo-linha recibo-linha-${decisao}`);
      item.append(el("strong", "", ROTULOS[decisao]), el("span", "", DICAS[decisao]));
      linhas.append(item);
    }
    recibo.append(linhas, el("p", "recibo-pe", "Confira antes de digitar. Guarde este comprovante."));
    colunaTerminal.append(
      recibo,
      terminal(
        DECISOES.map((decisao, indice) => ({
          rotulo: `Tecla ${indice + 1}`,
          valor: ROTULOS[decisao],
        })),
      ),
    );

    const turnos = el("div", "turnos");
    turnos.append(
      el("h2", "turnos-titulo", "Escolha o turno"),
      el("p", "turnos-texto", "Escolha um cupom e comece. A cena aparece no recibo, a decisão sai nas teclas."),
    );
    for (const turno of TURNOS) {
      const cupom = botao(
        `cupom-turno${turno.nivel === "completo" ? " cupom-turno-destaque" : ""}`,
        "",
        () => comecar(turno.nivel),
      );
      cupom.append(
        el("span", "cupom-nome", turno.nome),
        el("span", "cupom-detalhe", turno.detalhe),
        el("span", "cupom-codigo", "||||| || ||||| | ||||"),
      );
      turnos.append(cupom);
    }
    turnos.append(
      el(
        "p",
        "turnos-teclado",
        "Teclado: 1 pode seguir, 2 adapte antes, 3 pare agora, P pausa, Enter avanca. Toque e leitor de tela funcionam em tudo.",
      ),
    );
    mesa.append(colunaTerminal, turnos);
    palco.append(mesa);
  }

  function desenharPlacar(): HTMLElement {
    const visor = el("div", "visor-placar");
    if (!partida) return visor;
    const p = placar(partida);
    const progresso = el("progress", "visor-progresso");
    progresso.max = partida.casos.length;
    progresso.value = partida.respostas.length;
    progresso.setAttribute(
      "aria-label",
      `Progresso: ${partida.respostas.length} de ${partida.casos.length} cenas`,
    );
    visor.append(
      el("span", "visor-item", `Cena ${Math.min(partida.indice + 1, partida.casos.length)} de ${partida.casos.length}`),
      el("span", "visor-item", `Acertos: ${p.acertos}`),
      el("span", "visor-item", `Sequência: ${partida.sequencia}`),
      el("span", "visor-item", `Pontos: ${p.pontos}`),
      progresso,
    );
    return visor;
  }

  function desenharJogo(): void {
    if (!partida) return desenharInicio();
    const caso = casoAtual(partida);
    if (!caso) return desenharFim();
    palco.append(desenharPlacar());

    const mesa = el("section", "mesa mesa-cena");
    const colunaTerminal = el("div", "mesa-terminal");
    const recibo = el("article", "recibo recibo-cena");
    recibo.append(
      el("p", "recibo-cabeca", `Cena · ${caso.local}`),
      el("h2", "recibo-titulo", caso.titulo),
      el("p", "recibo-texto", caso.cenario),
    );
    const dados = el("dl", "recibo-dados");
    for (const [termo, valor] of [
      ["Calor do dia", caso.combinado],
      ["Sombra e energia", caso.cartao],
    ] as const) {
      const linha = el("div", "recibo-dado");
      linha.append(el("dt", "", termo), el("dd", "", valor));
      dados.append(linha);
    }
    recibo.append(
      dados,
      el("p", "recibo-pergunta", `Pergunta-chave: ${caso.perguntaChave}`),
    );
    const aparelho = terminal([{ rotulo: "Agua disponivel", valor: caso.visor }]);
    aparelho.setAttribute("aria-label", "Resumo de agua nesta cena");
    colunaTerminal.append(recibo, aparelho);

    const lado = el("div", "mesa-lado");
    const caixaConferencias = el("fieldset", "confere-papel");
    caixaConferencias.append(el("legend", "", "Antes de decidir, confira (vale pontos)"));
    CONFERENCIAS.forEach((rotulo, indice) => {
      const item = el("label", "confere-item");
      const marca = el("input", "");
      marca.type = "checkbox";
      marca.checked = conferencias[indice] ?? false;
      marca.disabled = fase !== "jogando";
      marca.addEventListener("change", () => {
        conferencias[indice] = marca.checked;
      });
      item.append(marca, el("span", "", rotulo));
      caixaConferencias.append(item);
    });
    lado.append(caixaConferencias);
    const teclas = el("div", "teclas-decisao");
    DECISOES.forEach((decisao, indice) => {
      const b = botao(`tecla-decisao tecla-${decisao}`, "", () => decidir(decisao));
      b.append(
        el("span", "tecla-numero", String(indice + 1)),
        el("span", "tecla-nome", ROTULOS[decisao]),
      );
      b.disabled = fase !== "jogando";
      if (fase === "retorno" && ultimoRetorno?.decisaoCerta === decisao) {
        b.classList.add("tecla-certa");
      }
      teclas.append(b);
    });
    lado.append(
      botao("botao-pausa", fase === "pausa" ? "Retomar" : "Pausar (P)", () => {
        fase = fase === "pausa" ? "jogando" : "pausa";
        desenhar();
      }),
    );
    mesa.append(colunaTerminal, lado);
    palco.append(mesa, el("p", "teclas-rotulo", "Sua decisao nesta cena"), teclas);

    if (fase === "pausa") {
      const aviso = el("section", "bilhete bilhete-pausa");
      aviso.setAttribute("role", "status");
      aviso.append(
        el("h2", "", "Sessão pausada"),
        el("p", "", "A cena espera. Retome quando quiser, nada foi perdido."),
        botao("cupom-turno cupom-turno-destaque", "Retomar a sessão", () => {
          fase = "jogando";
          desenhar();
        }),
      );
      palco.append(aviso);
    }

    if (fase === "retorno" && ultimoRetorno) {
      const retorno = el(
        "section",
        `bilhete ${ultimoRetorno.certa ? "bilhete-certo" : "bilhete-errado"}`,
      );
      retorno.setAttribute("role", "status");
      retorno.append(
        el(
          "h2",
          "",
          ultimoRetorno.certa
            ? `Decisão certa. Você fez ${ultimoRetorno.pontos} pontos nesta cena.`
            : `Decisão trocada: era ${ROTULOS[ultimoRetorno.decisaoCerta]}.`,
        ),
        el("p", "", `O sinal: ${caso.sinal}`),
        el("p", "", `O que fazer: ${caso.oQueFazer}`),
        botao(
          "cupom-turno cupom-turno-destaque",
          partida.indice + 1 >= partida.casos.length ? "Fechar o treino" : "Próxima cena",
          proximo,
        ),
      );
      palco.append(retorno);
    }
  }

  function desenharFim(): void {
    if (!partida) return desenharInicio();
    const p = placar(partida);
    const recibo = el("section", "recibo recibo-fim");
    recibo.append(
      el("p", "recibo-cabeca", "Comprovante final · via do cliente"),
      el("h2", "recibo-titulo", "Treino fechado"),
      el("p", "fim-placar", `${p.acertos} de ${p.total} acertos (${p.percentual}%)`),
      el("p", "fim-patente", `Patente: ${patente(p)} · ${p.pontos} de ${p.pontosMaximos} pontos`),
      el("p", "", veredito(p)),
      el("p", "", `Melhor sequência: ${p.melhorSequencia} decisões certas seguidas.`),
    );
    const tabela = el("ul", "fim-decisoes");
    for (const decisao of DECISOES) {
      const linha = p.porDecisao[decisao];
      tabela.append(el("li", "", `${ROTULOS[decisao]}: ${linha.acertos} de ${linha.total}`));
    }
    recibo.append(tabela);
    const revisao = el("div", "revisao");
    revisao.append(el("h3", "", "Revisão cena a cena"));
    for (const resposta of partida.respostas) {
      const caso = partida.casos.find((c) => c.id === resposta.casoId);
      if (!caso) continue;
      const item = el("article", `revisao-item ${resposta.certa ? "ok" : "troca"}`);
      item.append(
        el("h4", "", `${caso.titulo} · ${ROTULOS[caso.decisao]}`),
        el("p", "", caso.sinal),
      );
      revisao.append(item);
    }
    recibo.append(
      revisao,
      botao("cupom-turno cupom-turno-destaque", "Nova sessão completa", () => comecar("completo")),
      botao("cupom-turno", "Voltar ao início", () => {
        fase = "inicio";
        partida = null;
        desenhar();
      }),
    );
    palco.append(recibo);
  }

  function desenharCasos(): void {
    const livro = el("section", "livro-caixa");
    livro.append(
      el("p", "recibo-cabeca", "Livro-caixa das cenas"),
      el("h2", "livro-titulo", "Cenas e fonte"),
      el("p", "", FONTE.resumo),
      el(
        "p",
        "",
        "As 18 cenas sao treino didatico montado a partir do alerta citado pela fonte, com situacoes ficticias. O treino e reconhecer o sinal do corpo, da agua e da sombra antes de decidir.",
      ),
    );
    const buscaInput = el("input", "livro-busca");
    buscaInput.type = "search";
    buscaInput.placeholder = "Buscar cena, por exemplo: agua";
    buscaInput.value = busca;
    buscaInput.setAttribute("aria-label", "Buscar cena");
    buscaInput.addEventListener("input", () => {
      busca = buscaInput.value;
      desenhar();
      const novo = palco.querySelector<HTMLInputElement>(".livro-busca");
      novo?.focus();
      novo?.setSelectionRange(novo.value.length, novo.value.length);
    });
    const seletor = el("select", "livro-filtro");
    seletor.setAttribute("aria-label", "Filtrar por decisão");
    for (const [valor, rotulo] of [
      ["todas", "Todas as decisões"],
      ["pagar", "Pode seguir"],
      ["conferir", "Adapte antes"],
      ["recusar", "Pare agora"],
    ] as [Decisao | "todas", string][]) {
      const opcao = el("option", "", rotulo);
      opcao.value = valor;
      opcao.selected = filtro === valor;
      seletor.append(opcao);
    }
    seletor.addEventListener("change", () => {
      filtro = seletor.value as Decisao | "todas";
      desenhar();
    });
    const ferramentas = el("div", "livro-ferramentas");
    ferramentas.append(buscaInput, seletor);
    livro.append(ferramentas);

    const achados = filtrarCasos(busca, filtro, CASOS);
    if (achados.length === 0) {
      const vazio = el("div", "livro-vazio");
      vazio.setAttribute("role", "status");
      vazio.append(
        el("p", "", "Nenhuma cena encontrada com essa busca."),
        botao("cupom-turno", "Limpar a busca", () => {
          busca = "";
          filtro = "todas";
          desenhar();
        }),
      );
      livro.append(vazio);
    } else {
      const lista = el("div", "livro-linhas");
      for (const caso of achados) {
        const linha = el("article", `linha-cena linha-${caso.decisao}`);
        const texto = el("div", "linha-texto");
        texto.append(
          el("p", "linha-local", caso.local),
          el("h3", "", caso.titulo),
          el("p", "", caso.cenario),
          el("p", "", caso.sinal),
        );
        linha.append(texto, el("p", `carimbo-decisao carimbo-${caso.decisao}`, ROTULOS[caso.decisao]));
        lista.append(linha);
      }
      livro.append(lista);
    }
    palco.append(livro);
  }

  function desenharHistorico(): void {
    const registros = lerRegistros();
    const livro = el("section", "livro-caixa");
    livro.append(
      el("p", "recibo-cabeca", "Livro-caixa do treino"),
      el("h2", "livro-titulo", "Meu histórico nesta sessão"),
    );
    if (avisoHistorico) {
      const erro = el("div", "livro-erro");
      erro.setAttribute("role", "alert");
      erro.append(
        el("p", "", avisoHistorico),
        botao("cupom-turno", "Apagar e recomeçar o histórico", () => {
          try {
            registrosSessao.length = 0; window.localStorage.removeItem(CHAVE_HISTORICO);
          } catch {
            // Sem acesso ao armazenamento, a tela segue utilizável.
          }
          avisoHistorico = null;
          desenhar();
        }),
      );
      livro.append(erro);
    }
    if (registros.length === 0) {
      const vazio = el("div", "livro-vazio");
      vazio.setAttribute("role", "status");
      vazio.append(
        el("p", "", "Nenhuma sessão registrada ainda. Jogue uma sessão curta ou completa e o resultado aparece aqui."),
        botao("cupom-turno cupom-turno-destaque", "Jogar agora", () => {
          secao = "jogar";
          desenhar();
        }),
      );
      livro.append(vazio);
    } else {
      const lista = el("ul", "livro-historico");
      for (const registro of registros) {
        const data = new Date(registro.data).toLocaleDateString("pt-BR");
        lista.append(
          el(
            "li",
            "",
            `${data} · sessão ${registro.nivel}: ${registro.acertos} de ${registro.total} (${registro.percentual}%)`,
          ),
        );
      }
      livro.append(
        lista,
        botao("botao-pausa", "Apagar o histórico", () => {
          try {
            registrosSessao.length = 0; window.localStorage.removeItem(CHAVE_HISTORICO);
          } catch {
            avisoHistorico = "O navegador bloqueou a limpeza do histórico.";
          }
          desenhar();
        }),
      );
    }
    palco.append(livro);
  }

  function desenhar(): void {
    for (const [id, b] of botoesSecao) {
      b.classList.toggle("gaveta-item-ativa", id === secao);
      b.setAttribute("aria-current", id === secao ? "page" : "false");
    }
    limpar(palco);
    if (secao === "casos") return desenharCasos();
    if (secao === "historico") return desenharHistorico();
    if (fase === "inicio") return desenharInicio();
    if (fase === "fim") return desenharFim();
    return desenharJogo();
  }

  document.addEventListener("keydown", (evento) => {
    if (secao !== "jogar") return;
    const alvo = evento.target as HTMLElement | null;
    if (alvo && (alvo.tagName === "INPUT" || alvo.tagName === "SELECT")) return;
    if (evento.key === "1") decidir("pagar");
    else if (evento.key === "2") decidir("conferir");
    else if (evento.key === "3") decidir("recusar");
    else if (evento.key.toLowerCase() === "p" && partida) {
      fase = fase === "pausa" ? "jogando" : "pausa";
      desenhar();
    } else if (evento.key === "Enter" && fase === "retorno") proximo();
  });

  desenhar();
}
