🐾 Sistema de Agendamento para Petshop

Sistema web de agendamento de atendimentos para petshop, desenvolvido com foco em organização de horários, prevenção de conflitos e boa experiência do usuário.

O projeto permite criar, visualizar e remover agendamentos, organizando-os automaticamente por período do dia (manhã, tarde e noite).

📌 Funcionalidades
📅 Agenda

Visualização dos agendamentos por data selecionada

Agendamentos agrupados por seção:

🌅 Manhã

🌇 Tarde

🌙 Noite

Cada seção exibe:

Ícone do período

Nome do período

Faixa de horário correspondente

🧾 Agendamentos

Cada agendamento exibe:

Horário do atendimento

Nome do pet

Nome do tutor

Descrição do serviço

Botão para remover agendamento

➕ Modal “Agende um atendimento”

Botão “Novo agendamento” abre um modal

Modal:

Bloqueia o fundo da tela

Recebe foco automático no primeiro campo

Formulário de agendamento com os campos:

Nome do tutor

Nome do pet

Telefone

Descrição do serviço

Data

Hora

Botão para finalizar o agendamento

Modal é fechado apenas após sucesso

⚙️ Comportamentos e Regras de Negócio
📌 Organização automática

Ao criar um agendamento:

Ele é inserido automaticamente na seção correta (Manhã / Tarde / Noite)

Os agendamentos são ordenados por horário

📌 Filtro por data

Alterar a data no topo da agenda:

Atualiza a lista

Exibe apenas os agendamentos daquela data

📌 Remoção

Ao remover um agendamento:

Ele é excluído imediatamente da interface

Os dados são removidos do backend

🔒 Validações e Regras

❌ Prevenção de conflitos
Não é permitido criar dois agendamentos com a mesma data e o mesmo horário

❌ Campos obrigatórios

Tutor

Pet

Telefone

Serviço

Data

Hora

❌ Datas inválidas

Não permite agendamentos em datas passadas

⏰ Horários válidos

Apenas horários dentro das faixas permitidas

Horários fora das janelas são bloqueados

🚫 Envio inválido

Impede envio com campos vazios ou inválidos

Exibe mensagens claras para o usuário

🧠 Experiência do Usuário (UX)

Botão de submit é desabilitado durante o envio

Prevenção de cliques duplicados

Mensagens claras de erro e sucesso

Interface atualizada em tempo real

🛠️ Tecnologias Utilizadas

HTML5

CSS3

JavaScript (ES Modules)

JSON Server (simulação de backend)

Fetch API

🚀 Objetivo do Projeto

Este projeto foi desenvolvido com foco em:

Aplicar regras reais de negócio

Simular um sistema profissional de agendamento

Praticar organização de código, validações e UX

Servir como base para migração futura para um backend real (Node.js + Express)

📂 Observações

O json-server é utilizado apenas para fins de estudo e prototipação

Em produção, recomenda-se migrar as regras para o backend
