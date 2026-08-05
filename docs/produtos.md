# Catálogo de Produtos — Nexora Systems

Este documento descreve a linha atual de produtos da Nexora Systems, empresa especializada em soluções de telemetria e gestão para frotas de transporte pesado e logística urbana. Todos os produtos operam integrados ao painel unificado Nexora Console.

---

## Turbolink

Turbolink é o gateway de conectividade veicular da Nexora, responsável por transmitir telemetria em tempo real entre a unidade embarcada e o Console. Opera em bandas duais (4G LTE Cat-M1 e Sub-GHz mesh) com fallback automático para satélite via módulo Turbolink SAT (vendido separadamente). O hardware é homologado para operação entre -30°C e +75°C, com carcaça IP67 e alimentação nominal de 9V a 36V DC, adequada para caminhões, ônibus e equipamentos off-road. Cada unidade tem 2 MB de buffer local, garantindo até 96 horas de armazenamento de eventos em áreas sem cobertura.

Os casos de uso mais comuns são monitoramento de frotas interestaduais, mineração, agronegócio e cadeias frias. O Turbolink é o único produto Nexora que expõe uma API MQTT direta (porta 8883, TLS 1.3) para integrações customizadas — todos os demais produtos consomem seus dados via Console. A instalação padrão leva cerca de 40 minutos por veículo e requer o kit de chicote NXR-CHK-02. Firmware é atualizado remotamente via OTA em janelas noturnas configuráveis pelo cliente.

---

## Rotasync

Rotasync é o módulo de roteirização dinâmica multi-parada, voltado a operações de distribuição urbana e last-mile. O motor de otimização considera janelas de entrega, capacidade volumétrica, restrições de circulação municipais (rodízios, ZMRC, baixa emissão) e histórico de tempo real do trecho nos últimos 30 dias. As rotas são recalculadas automaticamente a cada 15 minutos ou sob demanda quando um evento crítico é registrado (atraso superior a 20 minutos, recusa de entrega, avaria).

Casos de uso incluem e-commerce, distribuição farmacêutica, food service e coleta seletiva. O Rotasync integra nativamente com Turbolink para receber posição em tempo real, e com Cargaguard para respeitar restrições de temperatura ao definir a ordem das paradas. A cobrança é por parada roteirizada (não por veículo), com pacotes a partir de 5.000 paradas/mês. Suporta exportação de rotas para navegadores GPS via link curto e para o app Nexora Driver (Android 10+ e iOS 15+).

---

## Fleetpulse

Fleetpulse é a plataforma de saúde mecânica preditiva. Consome sinais do barramento CAN via Turbolink e cruza padrões de vibração, consumo, temperatura de óleo e comportamento do motorista para gerar alertas de manutenção com até 21 dias de antecedência sobre falhas críticas. O modelo é treinado por família de veículo (leves, médios, pesados, tratores agrícolas) e refinado com dados anonimizados do próprio cliente após 60 dias de operação.

Os principais casos de uso são frotas próprias com mais de 50 veículos, transportadoras que operam em SLA rígido e locadoras. Fleetpulse não substitui a manutenção preventiva regular, mas costuma reduzir paradas não planejadas entre 35% e 60% após seis meses de uso. Os alertas são classificados em quatro níveis (Observação, Atenção, Crítico, Imediato) e podem ser roteados para o CMMS do cliente via webhook. Requer contrato mínimo de 12 meses e implantação assistida pela equipe de engenharia da Nexora.

---

## Cargaguard

Cargaguard é o produto de proteção e monitoramento de carga, focado em transportes de alto valor agregado e itens sensíveis a temperatura. Combina sensores embarcados (abertura de porta, choque, inclinação, temperatura de baú, umidade) com um sistema de perímetro geográfico multi-zona que permite disparar bloqueio remoto do veículo em caso de desvio significativo da rota planejada. O bloqueio só é executado com o veículo abaixo de 20 km/h, por segurança operacional.

Os casos de uso mais recorrentes são transporte de eletrônicos, farmacêutico refrigerado, cargas químicas e valores. Cargaguard trabalha em conjunto com Turbolink (obrigatório) e opcionalmente com Rotasync, que ajusta a rota em tempo real quando uma zona é violada. A central de resposta 24/7 da Nexora é oferecida como serviço adicional e pode acionar diretamente forças policiais em SP, RJ, MG, PR e RS mediante convênio. O tempo médio de resposta contratual é de 90 segundos entre o disparo do alerta e o primeiro contato com o cliente.
