# Fornalha de Janeiro

Jogo de decisoes de 7 dias de onda de calor: proteja idoso, agua e energia com escolhas diarias, placar de risco e explicacao com fonte em cada carta.

**Demo:** https://manoelvictord.github.io/fornalha-de-janeiro/

## A dor

Onda de calor ate 07/01/2027 com alerta vermelho em 2.387 municipios e familia sem treino para proteger idoso, agua e energia.

Fonte e data: Inmet, alerta vermelho de 30/12/2026 (2.387 municipios, 15 estados e DF, temperaturas 5 graus acima da media por mais de cinco dias); Climatempo, persistencia ate pelo menos 07/01/2027 em parte do pais.

## O que faz

Jogo web de cartas de decisao por dia da onda de calor: hidratar, ventilar, checar idoso, economizar energia e buscar atendimento, com medidores de saude, agua e energia, historico local e revisao final com fonte em cada regra.

## Como usar

Abra a demo, jogue os 7 dias escolhendo uma acao por carta e leia a revisao final com o que proteger primeiro.

## Limites honestos

Jogo educativo: nao substitui alerta do Inmet, Defesa Civil nem atendimento de saude. Sintoma grave e emergencia, ligue 192.

Ferramenta educativa e gratuita, sem vinculo com orgao publico ou empresa citada. Nao coleta dados, nao pede senha e nao substitui orientacao profissional do caso concreto. Fatos conferidos em 31/12/2026; frescor dos dados ate 31/01/2027, com gate que falha ao vencer.

## Seguranca

Baseline de seguranca do programa aplicada integralmente: CSP restritiva, sem innerHTML com dado externo, testes unitarios, de integracao, fuzz, mutacao quando aplicavel, gate visual com console silencioso e axe, CodeQL, Semgrep, gitleaks, trufflehog, Scorecard, SBOM e protecao da branch main com checks obrigatorios. Modelo de ameacas em `THREAT-MODEL.md`.

Tripwire de deteccao (A49): https://canarytokens.com/traffic/feedback/images/x6l76ts6g4d1tyrrfdm0cd3c9/contact.php

## Licenca

MIT. Autor: Manoel Victor Duarte.

Matriz de testes: docs/MATRIZ-TESTES.md
