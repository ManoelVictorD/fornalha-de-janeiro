// Cenas do jogo Fornalha de Janeiro.
// Fonte: Inmet, alerta vermelho de 30/12/2026, grande perigo, 2.387
// municipios em 15 estados e no DF, temperaturas pelo menos 5 graus
// acima da media por mais de cinco dias; Climatempo indica
// persistencia ate pelo menos 07/01/2027 em varias regioes.
// Cenas didaticas de decisao no calor: seguir com o plano, adaptar
// antes de seguir ou parar agora. Nao substitui orientacao medica.
export type Decisao = "pagar" | "conferir" | "recusar";
export interface Caso { id: string; local: string; titulo: string; cenario: string; combinado: string; visor: string; cartao: string; decisao: Decisao; sinal: string; oQueFazer: string; perguntaChave: string; }
export const FONTE = {
  nome: "Inmet e Climatempo",
  data: "30/12/2026",
  atualizadoEm: "2026-12-31",
  validoAte: "2027-01-31",
  resumo: "Alerta vermelho do Inmet de 30/12/2026: grande perigo, 2.387 municipios em 15 estados e no DF, pelo menos 5 graus acima da media por mais de cinco dias. O jogo treina decisoes de sete dias de onda de calor.",
} as const;
export const ROTULOS: Record<Decisao, string> = {
  pagar: "Pode seguir",
  conferir: "Adapte antes",
  recusar: "Pare agora",
};
function cena(id: string, local: string, titulo: string, cenario: string, combinado: string, visor: string, cartao: string, decisao: Decisao, sinal: string, oQueFazer: string, perguntaChave: string): Caso {
  return { id, local, titulo, cenario, combinado, visor, cartao, decisao, sinal, oQueFazer, perguntaChave };
}
export const CASOS: readonly Caso[] = [
  cena("dia1-agua-perto", "Dia 1, casa", "Garrafao cheio e sombra fresca", "O alerta vermelho segue valendo e a tarde passa de 35 graus. A garrafa esta cheia, a casa tem sombra e ninguem sente tontura.", "Calor forte, corpo bem", "Agua cheia", "Energia normal", "pagar", "Calor forte com agua, sombra e corpo sem sintoma: seguir a rotina com pausas e agua e a decisao certa.", "Siga, beba agua em intervalos e confira os mais velhos no fim da tarde.", "Agua, sombra e corpo estao bem?"),
  cena("dia1-trabalho-sol", "Dia 1, trabalho na rua", "Entrega ao meio-dia sem chapeu", "O servico pede rua ao meio-dia, sem chapeu e com a garrafa vazia desde cedo. A cabeca comeca a pesar.", "Sol a pino", "Sem agua", "Sem sombra", "recusar", "Sol forte, sem agua e sintoma comecando: parar, sair do sol e hidratar antes de qualquer entrega.", "Pare, va para a sombra, beba agua e so volte com protecao e garrafa cheia.", "Seu corpo ja deu sinal de parar?"),
  cena("dia2-ventilador", "Dia 2, quarto", "Ventilador ligado e janela fechada", "A noite segue quente. O ventilador gira, mas a janela ficou fechada e o quarto virou estufa.", "Noite quente", "Agua na cabeceira", "Ventilador ligado", "conferir", "Ventilador em quarto fechado so move ar quente: abrir janela quando o ar de fora esfriar muda a noite.", "Abra a janela no horario mais fresco, molhe o lencol e deixe a agua ao alcance.", "O ar do quarto esta renovando?"),
  cena("dia2-idoso", "Dia 2, casa da mae", "Mae diz que esta bem, mas nao bebeu agua", "Sua mae de 78 anos diz que esta bem, mas a garrafa segue cheia desde manha e ela esta quieta demais.", "Calor persistente", "Garrafa intocada", "Casa quente", "conferir", "Idoso sente menos sede: garrafa cheia e quietude sao sinais para agir, nao para esperar.", "Ofereca agua em copos pequenos, refresque o ambiente e volte a conferir em uma hora.", "Quem e mais velho bebeu agua hoje?"),
  cena("dia3-ar-condicionado", "Dia 3, escritorio", "Ar em 24 graus com ventilador junto", "O ar condicionado fica em 24 graus, o ventilador ajuda a circular e as cortinas fecham no sol da tarde.", "Conforto estavel", "Agua ok", "Conta sob controle", "pagar", "Temperatura moderada com ventilador mantem conforto sem gastar energia a toa: seguir e a decisao certa.", "Siga, mantenha agua perto e feche cortinas no sol da tarde.", "O conforto esta equilibrado com a conta?"),
  cena("dia3-crianca-parque", "Dia 3, parque", "Crianca correndo no sol das 14h", "A crianca quer continuar no parque as 14h, vermelha e suando, sem beber agua ha uma hora.", "Sol forte", "Sem agua recente", "Sombra longe", "recusar", "Crianca vermelha, sem agua e no sol forte: parar a brincadeira e hidratar na sombra e a decisao segura.", "Pare, va para a sombra, agua em goles e so volte no fim da tarde.", "A brincadeira pode esperar o sol baixar?"),
  cena("dia4-apagao", "Dia 4, bairro", "Faltou luz no meio da tarde quente", "A energia cai as 15h com a casa cheia e o calor subindo. Ha agua gelada na geladeira e vizinho idoso sozinho.", "Calor subindo", "Agua gelada guardada", "Sem energia", "conferir", "Sem ventilador, a casa esquenta rapido: fechar cortinas, economizar a geladeira e conferir o vizinho idoso.", "Feche cortinas do sol, abra o lado da sombra, nao abra a geladeira a toa e confira o vizinho.", "Quem fica sozinho no calor sem luz?"),
  cena("dia4-exercicio", "Dia 4, corrida", "Treino forte as 17h com alerta vermelho", "O treino de corrida forte esta marcado para as 17h, quinto dia de onda de calor, e o corpo ja dormiu mal.", "Alerta vermelho", "Hidratacao ok", "Calor acumulado", "recusar", "Calor acumulado de varios dias mais treino forte e receita de mal-estar: trocar por treino leve na sombra.", "Troque por caminhada leve cedo ou a noite, com agua antes, durante e depois.", "O treino de hoje cabe no calor de hoje?"),
  cena("dia5-remedio", "Dia 5, farmacia", "Remedio guardado no carro quente", "O remedio de uso continuo ficou no porta-luvas do carro estacionado no sol a tarde inteira.", "Carro quente", "Agua ok", "Remedio exposto", "conferir", "Calor excessivo pode alterar remedio: conferir a bula e falar com a farmacia antes de usar.", "Leve o remedio para dentro, confira a bula e pergunte na farmacia se ele segue valido.", "Onde o remedio passou a tarde?"),
  cena("dia5-obra", "Dia 5, obra", "Equipe com pausa e agua fresca na laje", "A equipe trabalha na laje com pausas programadas na sombra, galao de agua fresca e chapeu para todos.", "Sol na laje", "Agua fresca", "Pausa programada", "pagar", "Trabalho no sol com pausa, sombra e agua fresca e o plano certo: seguir o ritmo combinado protege a equipe.", "Siga o plano de pausas e confira quem ainda nao bebeu agua.", "A pausa e a agua estao garantidas?"),
  cena("dia6-noite-boa", "Dia 6, casa", "Noite com janela aberta e lencol umido", "Depois de dias quentes, a noite refresca um pouco. Janela aberta, lencol umido e agua na cabeceira.", "Noite mais fresca", "Agua perto", "Sem ar ligado", "pagar", "Ar renovado e corpo hidratado: dormir bem na onda de calor e vitoria de planejamento.", "Durma, mantenha a agua perto e repita a receita amanha.", "A noite esta preparada para o corpo descansar?"),
  cena("dia6-pet", "Dia 6, quintal", "Cachorro ofegante no quintal de cimento", "O cachorro esta ofegante no quintal de cimento quente, com a vasilha de agua vazia e quente.", "Cimento quente", "Vasilha vazia", "Sem sombra", "recusar", "Animal ofegante sem agua e sem sombra sofre rapido: agua fresca e sombra agora.", "Troque a agua, leve para a sombra e nunca passeie no asfalto quente.", "O chao esta quente para a pata dele?"),
  cena("dia7-rotina", "Dia 7, casa", "Rotina montada para a semana quente", "A semana segue quente, mas a casa tem agua gelada, cortinas fechadas no sol e conferencia diaria dos mais velhos.", "Calor continua", "Agua gelada pronta", "Energia sob controle", "pagar", "Plano simples cumprido todo dia vence a onda de calor sem improviso.", "Siga o plano e confira a previsao e os alertas oficiais todo dia.", "O plano de hoje ja esta montado?"),
  cena("dia7-alcool", "Dia 7, churrasco", "Cerveja no lugar da agua no sol", "No churrasco de meio-dia, so cerveja gelada circula e ninguem bebeu agua desde que chegou.", "Sol e calor", "So alcool", "Sombra parcial", "conferir", "Alcool desidrata e mascara o sintoma: intercalar agua e comida muda o fim do dia.", "Alterne cada cerveja com um copo de agua, coma e fique na sombra.", "Quantas aguas acompanharam a cerveja?"),
  cena("extra-tontura", "Qualquer dia, rua", "Tontura e nausea no ponto de onibus", "Esperando onibus no sol, vem tontura, nausea e a pele fica quente e seca.", "Sintoma presente", "Sem agua", "Sol direto", "recusar", "Tontura com nausea e pele seca no calor e emergencia: sombra, agua em goles e ajuda medica se nao passar.", "Sente na sombra, afrouxe a roupa, agua em goles e procure atendimento se piorar.", "O sintoma pede ajuda agora?"),
  cena("extra-cortina", "Qualquer dia, apartamento", "Sol da tarde entrando pela janela", "O sol da tarde bate direto na sala e o ventilador nao da conta, com a conta de luz subindo.", "Sol na sala", "Agua ok", "Ventilador no maximo", "conferir", "Cortina fechada antes do sol chegar segura o calor fora e poupa energia.", "Feche cortinas e persianas antes do sol bater e abra tudo quando refrescar.", "A cortina fecha antes ou depois do calor entrar?"),
  cena("extra-mochila", "Qualquer dia, escola", "Mochila com garrafa para a escola", "A crianca sai para a escola com garrafa cheia, chapeu e lanche leve, em dia de alerta de calor.", "Calor previsto", "Garrafa cheia", "Escola com sombra", "pagar", "Preparo simples antes de sair protege a crianca o dia todo.", "Siga e combine de reabastecer a garrafa na escola.", "A garrafa saiu cheia de casa?"),
  cena("extra-carro-crianca", "Qualquer dia, estacionamento", "Cinco minutos no carro fechado", "Alguem sugere deixar a crianca cinco minutos no carro fechado enquanto resolve uma compra rapida.", "Carro no sol", "Sem ventilacao", "Calor interno subindo", "recusar", "Carro fechado no sol vira forno em minutos: nunca, nem por cinco minutos.", "Leve a crianca junto, sempre, sem excecao.", "Existe minuto seguro em carro fechado no sol?"),
];
export function validarCasos(casos: readonly Caso[]): string[] {
  const erros: string[] = [];
  const ids = new Set<string>();
  for (const caso of casos) {
    if (ids.has(caso.id)) erros.push(`id repetido: ${caso.id}`);
    ids.add(caso.id);
    if (caso.local.trim().length < 3) erros.push(`${caso.id}: local curto demais`);
    for (const campo of ["titulo", "cenario", "sinal", "oQueFazer", "perguntaChave"] as const) {
      if (caso[campo].trim().length < 10) erros.push(`${caso.id}: campo ${campo} curto demais`);
    }
    for (const campo of ["combinado", "visor", "cartao"] as const) {
      if (caso[campo].trim().length < 3) erros.push(`${caso.id}: campo ${campo} curto demais`);
    }
    if (!(caso.decisao in ROTULOS)) erros.push(`${caso.id}: decisao desconhecida`);
  }
  for (const decisao of Object.keys(ROTULOS) as Decisao[]) {
    const total = casos.filter((c) => c.decisao === decisao).length;
    if (total < 3) erros.push(`decisao ${decisao} com so ${total} casos`);
  }
  return erros;
}
export function frescorVencido(hoje: Date): boolean {
  const validade = new Date(`${FONTE.validoAte}T23:59:59-03:00`);
  return hoje.getTime() > validade.getTime();
}
