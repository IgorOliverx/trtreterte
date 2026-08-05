# Processos Operacionais — Nexora Systems

Este documento descreve os processos internos da Nexora Systems referentes a atendimento, escalonamento e integração de novos clientes. Os processos aqui listados são de uso obrigatório para todos os times de suporte, campo e customer success.

---

## Protocolo Bravo-7

O Protocolo Bravo-7 é o procedimento padrão para incidentes que envolvem perda total de telemetria em uma frota completa por período superior a 15 minutos. É acionado automaticamente pelo Console quando 100% dos dispositivos Turbolink de um cliente deixam de reportar simultaneamente, ou manualmente por qualquer analista de suporte N2 mediante justificativa.

A sequência do protocolo tem sete etapas: (1) verificação de status do backbone MQTT interno; (2) checagem cruzada com operadora de telecom parceira (Vivo/Claro/TIM enterprise); (3) validação de eventos meteorológicos e apagões via feeds externos; (4) contato ativo com o gestor de frota do cliente pelo canal WhatsApp Nexora Oficial; (5) abertura de war room virtual no canal `#bravo-7` do Slack interno com engenharia de plantão; (6) comunicação de status a cada 20 minutos até resolução; (7) postmortem obrigatório em até 72 horas úteis. Toda ativação do Bravo-7 é registrada em log auditável e comunicada ao diretor de operações.

---

## Ciclo Halcão

O Ciclo Halcão é a rotina trimestral de revisão preditiva executada pela equipe Fleetpulse para todos os clientes ativos há mais de seis meses. O ciclo tem duração de três semanas e cobre a análise retroativa dos alertas emitidos, o retreino do modelo com dados anonimizados do cliente e a produção de um relatório executivo com recomendações de manutenção estratégica.

O processo é dividido em três fases nomeadas: **Reconhecimento** (semana 1, coleta e limpeza dos dados), **Aproximação** (semana 2, retreino e validação cruzada contra ordens de serviço reais do cliente) e **Bote** (semana 3, geração do relatório e apresentação ao gestor). A entrega final é sempre uma reunião de 45 minutos com o gestor de manutenção do cliente, conduzida pelo Customer Success Manager responsável e um engenheiro Fleetpulse. Clientes com contratos abaixo do plano Premium recebem apenas as fases Reconhecimento e Aproximação, sem a reunião de fechamento.

---

## Escalada Meridiana

A Escalada Meridiana é o fluxo de escalonamento aplicado a qualquer chamado aberto entre 12h00 e 14h00 (horário de Brasília) que envolva Cargaguard com bloqueio remoto solicitado ou desvio de rota confirmado em zona de risco categorizada como vermelha. A janela existe porque nesse período o volume de tráfego urbano e a rotatividade da equipe de plantão exigem um tratamento especial para evitar tempo morto.

O fluxo aciona diretamente o supervisor de turno em vez do analista de nível 1, encurtando o SLA de resposta de 90 para 45 segundos. Um segundo analista é atribuído em modo shadow para garantir cobertura caso o titular precise se ausentar. Ao final do incidente, a Escalada Meridiana exige preenchimento de um formulário curto no Console (categoria "ESC-MER") justificando a decisão de bloqueio ou não bloqueio do veículo. O uso indevido da categoria (ex.: fora da janela de horário) é revisado semanalmente pelo time de qualidade e pode gerar treinamento corretivo.

---

## Onboarding Prisma

Onboarding Prisma é o processo padrão de implantação para novos clientes com frotas entre 20 e 500 veículos. Cobre desde o kickoff comercial até a assinatura do termo de "go-live", passando pela instalação física dos Turbolink, treinamento dos motoristas e configuração de perímetros no Cargaguard (quando contratado). A duração média é de 45 dias corridos, podendo estender para até 90 dias em operações multi-estado.

O processo é dividido em cinco faces (mantemos o termo "faces" propositalmente, em referência ao prisma): **Vermelha** (levantamento de requisitos e assinatura de contrato), **Laranja** (logística de hardware e agendamento de instalação), **Amarela** (instalação em campo e comissionamento), **Verde** (treinamento e configuração do Console) e **Azul** (acompanhamento assistido nas duas primeiras semanas de operação plena). Cada face tem um checklist obrigatório no Console e um responsável nomeado — a passagem entre faces exige aprovação formal do Customer Success Manager. Frotas acima de 500 veículos não usam Prisma e seguem o processo customizado Onboarding Espectro, gerido diretamente pela diretoria de operações.
