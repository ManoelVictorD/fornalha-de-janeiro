# Produto: Fornalha de Janeiro

Jogo web de cartas de decisao por dia da onda de calor: hidratar, ventilar, checar idoso, economizar energia e buscar atendimento, com medidores de saude, agua e energia, historico local e revisao final com fonte em cada regra.

Dor: Onda de calor ate 07/01/2027 com alerta vermelho em 2.387 municipios e familia sem treino para proteger idoso, agua e energia.

Fonte e data: Inmet, alerta vermelho de 30/12/2026 (2.387 municipios, 15 estados e DF, temperaturas 5 graus acima da media por mais de cinco dias); Climatempo, persistencia ate pelo menos 07/01/2027 em parte do pais.

Limites: Jogo educativo: nao substitui alerta do Inmet, Defesa Civil nem atendimento de saude. Sintoma grave e emergencia, ligue 192.

## Árvore de oportunidade
Classes de Kano: Obrigatória, Unidimensional, Atrativa, Indiferente e Reversa. CD3 e Pré-mortem registrados. Hipótese registrada sem amostra, sem inventar numero de usuarios.

## ESP-01 Produto: análise conjunta, MoSCoW, RICE, OKR e mapeamento de histórias (passada de 02/01/2027)

### Análise conjunta de escolha

Desenho de análise conjunta (conjoint analysis) deste produto, com atributos e níveis para a escolha de quem monta o plano de calor da família: horizonte do plano (só hoje, onda inteira até o alerta cair, onda e semana seguinte), medidores acompanhados (saúde, saúde e água, saúde, água e energia), aviso para checar o idoso (nenhum, lembrete no aparelho, lembrete com registro de quem checou), fonte citada em cada regra (ausente, órgão e data, órgão, data e trecho do alerta). Tarefas de escolha com três planos completos e a opção de seguir sem plano, que é o comportamento real de quem só olha a previsão. O desenho mede a troca entre horizonte longo e medidor a mais, e se a fonte citada sustenta confiança a ponto de valer aviso. Nenhuma coleta feita: desenho registrado para não perguntar atributo isolado depois, quando a onda já tiver passado. Fonte do método: Green e Srinivasan, Conjoint Analysis in Consumer Research. Nenhum número de preferência é afirmado antes da coleta: atributo, nível e tarefa ficam declarados para a utilidade parcial nascer da escolha, e não de opinião sobre item solto.

### Priorização MoSCoW por prazo fixo

Prazo fixo que manda nesta priorização: onda de calor com alerta vermelho do Inmet de 30/12/2026 persistindo até pelo menos 07/01/2027 em parte do país. Fonte do método: Clegg e Barker, MoSCoW prioritisation do método DSDM. Com data que não anda, a pergunta deixa de ser o que é bom e passa a ser o que precisa existir quando o prazo chegar.

Must have, sem o que o prazo chega e o produto falha: cartas de decisão do dia cobrindo hidratar, ventilar, checar idoso, economizar energia e buscar atendimento, com medidores de saúde, água e energia e fonte em cada regra.
Should have, importante e esperado, mas o prazo não quebra sem ele: histórico local dos dias jogados e revisão final mostrando a regra por trás de cada decisão tomada.
Could have, entra se sobrar fôlego depois do Must e do Should provados: carta de falta de água na rua e carta de remédio que exige refrigeração, para a onda seguinte.
Won't have neste ciclo, fora por decisão registrada e não por esquecimento: previsão do tempo própria, diagnóstico de sintoma e qualquer dado de saúde fora do aparelho, porque jogo educativo não substitui Inmet, Defesa Civil nem o 192.

### Pontuação RICE

Pontuação RICE das iniciativas reais deste produto, na fórmula Reach vezes Impact vezes Confidence dividido por Effort. Reach é alcance estimado por trimestre, Impact segue a escala de 0,25 a 3, Confidence é percentual de confiança na estimativa e Effort é semanas-pessoa. Todos os números são estimativa de planejamento declarada para ordenar o trabalho, nunca métrica de usuário coletada, porque nenhuma telemetria de uso existe hoje neste produto. Fonte do método: Intercom, RICE scoring model.

| Iniciativa | Reach | Impact | Confidence | Effort | RICE | Leitura |
|---|---|---|---|---|---|---|
| carta de idoso sozinho em casa com checagem em dois horários | 900 | 3 | 80% | 2 | 1080 | checar idoso é a decisão que a onda cobra todo dia, não uma vez só |
| carta de energia cara no horário de pico com ventilador e ar disputando | 700 | 1 | 90% | 1 | 630 | conta de luz de janeiro é o custo que a família sente depois do calor |
| modo onda inteira com o medidor de água apertando no terceiro dia | 650 | 2 | 70% | 2 | 455 | água acaba no meio da onda, e o plano de um dia só não enxerga isso |
| revisão final com a fonte de cada regra lado a lado | 400 | 1 | 90% | 1 | 360 | fonte visível separa conselho de jogo de orientação de órgão |
| carta de trabalho ao ar livre com pausa e sombra programadas | 500 | 2 | 60% | 3 | 200 | quem trabalha no sol decide diferente de quem fica em casa |

Ordenação resultante: 1º carta de idoso sozinho em casa com checagem em dois horários (1080); 2º carta de energia cara no horário de pico com ventilador e ar disputando (630); 3º modo onda inteira com o medidor de água apertando no terceiro dia (455); 4º revisão final com a fonte de cada regra lado a lado (360); 5º carta de trabalho ao ar livre com pausa e sombra programadas (200). Limiar de corte deste ciclo: RICE de pelo menos 408; acima dele a iniciativa entra na fila do ciclo, abaixo espera a próxima rodada de pontuação, sem entrar por entusiasmo informal. Recalcular qualquer número pede registro nesta seção com motivo, para a ordenação não mudar em silêncio.

### OKR do ciclo

Objetivo: Família atravessando a onda de calor com decisão treinada para idoso, água e energia, sabendo onde o jogo termina e a emergência começa.
Resultados-chave: (1) linha de base hoje, cartas do dia e medidores entregues sem carta de checagem de idoso em dois horários; meta, carta entregue com fonte citada e teste cobrindo os dois horários. (2) linha de base hoje, nenhuma contagem publicada de regras com fonte e data; meta, contagem publicada e 100% das regras do jogo com órgão e data ao lado. (3) linha de base hoje, zero iniciativas acima do corte RICE entregues; meta, as três primeiras da ordenação entregues com CI verde enquanto o alerta estiver de pé ou registradas para a próxima onda com a razão escrita.
Nenhum KR promete família protegida ou atendimento evitado: sem coleta, mede-se carta entregue e fonte citada. Fonte do método: Doerr, Measure What Matters, sobre objetivos e resultados-chave.

### Mapeamento de histórias do usuário

Mapa de histórias (story mapping) deste produto, lido da esquerda para a direita na ordem em que a pessoa vive a tarefa. Espinha dorsal, as atividades em sequência: acordar com o alerta do dia, montar o plano de água e energia, decidir carta a carta conforme o calor aperta, checar quem é frágil na casa, e fechar o dia revisando o que a regra mandava. Fonte do método: Patton, User Story Mapping.

Esqueleto andante, a primeira fatia horizontal que atravessa a espinha inteira e já entrega valor de ponta a ponta: um dia completo de onda com as cinco decisões centrais e os três medidores, jogável de ponta a ponta sem conta.
Fatias seguintes, em ordem de liberação e sempre cortando a espinha inteira em vez de aprofundar um ponto só: a fatia seguinte encadeia os dias da onda com água e energia carregando de um dia para o outro; depois entram as cartas de falta de água, remédio refrigerado e trabalho ao ar livre, que aprofundam sem mudar a espinha. História nova entra no mapa na atividade certa antes de entrar na fila, para nenhuma funcionalidade nascer fora da jornada de quem usa.
