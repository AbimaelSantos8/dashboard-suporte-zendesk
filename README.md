# 📊 Dashboard Gerencial de Atendimento (Zendesk)

Este projeto é um painel gerencial (Dashboard) desenvolvido para facilitar o acompanhamento de métricas críticas da operação de suporte, focado na resolução rápida de chamados e controle de SLA.

## 🎯 Objetivo do Projeto
Atuando na área de suporte a sistemas corporativos, identifiquei a necessidade de ter uma visão mais clara e imediata sobre a saúde da nossa fila de atendimento no Zendesk. 

O objetivo deste painel é fornecer à liderança e à equipe uma interface visual clara com os principais KPIs de operação, utilizando os padrões visuais e componentes do **PO UI**, o Design System oficial da TOTVS.

## 🚀 Tecnologias Utilizadas
* **Angular 21:** Framework principal (utilizando estrutura Standalone Components).
* **PO UI:** Biblioteca de componentes (Design System TOTVS).
* **TypeScript / HTML / CSS:** Estruturação lógica e visual.

## ⚙️ Funcionalidades
- **Indicadores Rápidos (Cards):** Visão imediata de SLAs comprometidos, tickets sem interação há mais de 48h e volume de entrada diária.
- **Gráficos Analíticos:** - Distribuição de assuntos mais frequentes (Dúvidas, Bugs, Acessos).
  - Acompanhamento do volume de tickets (Abertos x Resolvidos) dos últimos 7 dias.
- **Tabela de Ação:** Listagem detalhada dos tickets críticos que exigem atuação imediata da equipe, com status visuais para facilitar a identificação.

## 💻 Como rodar o projeto localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/AbimaelSantos8/dashboard-suporte-zendesk.git