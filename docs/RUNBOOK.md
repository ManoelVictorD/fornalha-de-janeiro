# Operação da Fornalha de Janeiro

Jogo de sete dias de onda de calor: cada carta pede uma decisão para
proteger idoso, água e energia, com placar de risco e explicação com
fonte. Operar aqui é manter a página, as cartas e o histórico local
de partidas, que fica só no navegador de quem joga.

## Subir cartas e página

A página é construída com Vite e publicada no Pages. Carta nova ou
placar ajustado só sobe com `npm test`, cobertura e gate visual
verdes, e a fonte do alerta de calor citada na carta com data. Build
quebrado não se força: a versão anterior continua no ar até a nova
passar inteira.

## Saúde durante a onda

Monitoramento horário confere a página e o security.txt. Em semana
de alerta vermelho, saúde também é a fonte dentro da validade: o
gate de frescor reprova recorte vencido, porque conselho de calor
com dado velho pode mandar a pessoa errada para a rua no pior
horário. Sintoma grave continua sendo emergência, e a página diz
para ligar 192 sem rodeio.

## Histórico que some ou quebra

O histórico de partidas é guardado localmente e lido com validação:
registro adulterado ou antigo vira lista vazia com aviso, nunca tela
quebrada. Se o relato for histórico sumindo, o diagnóstico confere
se o navegador bloqueou armazenamento e se a chave do histórico
mudou de versão sem migração. Nenhum histórico é enviado para
depuração; pede-se só o navegador e o passo que apagou.

## Reverter sem apagar partida

Rollback da página republica o commit anterior e não toca no
histórico guardado no navegador. Se a versão nova gravou registro
em formato que a anterior não lê, a leitura validada descarta o
registro e avisa, em vez de travar o jogo. Carta com conselho errado
sai do ar na hora e volta corrigida com teste.

## Escalação e registro

Conselho de saúde errado é relato urgente pelo canal privado, com a
carta e o dia do jogo nomeados. O mantenedor registra fonte
conferida, correção aplicada e validade renovada; relato comum de
jogabilidade vai por issue, sem dado de saúde de ninguém anexado.
