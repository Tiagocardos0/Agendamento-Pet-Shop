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

-------------------------------------------------------------------------------------

🐾 Pet Shop Scheduling System

A web-based pet shop appointment scheduling system, designed to organize services efficiently, prevent time conflicts, and provide a smooth user experience.

The application allows users to create, view, and delete appointments, automatically organizing them by time period (morning, afternoon, and night).

📌 Features
📅 Schedule

View appointments by selected date

Appointments grouped by sections:

🌅 Morning

🌇 Afternoon

🌙 Night

Each section displays:

Period icon

Period name

Time range

🧾 Appointments

Each appointment shows:

Appointment time

Pet name

Owner (tutor) name

Service description

Option to delete the appointment

➕ “Schedule an Appointment” Modal

“New appointment” button opens the scheduling modal

Modal behavior:

Blocks background interaction

Automatically focuses on the first input field

Scheduling form fields:

Owner name

Pet name

Phone number

Service description

Date

Time

Button to submit the appointment

Modal closes only after successful submission

⚙️ Behavior and Business Rules
📌 Automatic organization

When an appointment is created:

It is placed in the correct section (Morning / Afternoon / Night)

Appointments are sorted by time

📌 Date filtering

Changing the date at the top of the schedule:

Updates the agenda view

Displays only appointments for the selected date

📌 Deletion

Deleting an appointment:

Removes it immediately from the UI

Deletes the data from the backend

🔒 Validations and Rules

❌ Conflict prevention
Two appointments cannot be scheduled at the same time on the same date

❌ Required fields

Owner name

Pet name

Phone number

Service description

Date

Time

❌ Invalid dates

Appointments cannot be scheduled in the past

⏰ Valid time ranges

Only times within allowed business hours are available

Times outside the valid ranges are blocked

🚫 Invalid submission

Prevents submission with empty or invalid fields

Displays clear validation messages per field

🧠 User Experience (UX)

Submit button is disabled during submission

Prevents duplicate submissions

Clear success and error messages

Real-time UI updates

🛠️ Technologies Used

HTML5

CSS3

JavaScript (ES Modules)

JSON Server (mock backend)

Fetch API

🚀 Project Goal

This project was developed to:

Apply real-world business rules

Simulate a professional scheduling system

Practice clean code, validations, and UX

Serve as a foundation for future migration to a real backend (Node.js + Express)

📂 Notes

json-server is used only for development and learning purposes

For production use, migrating to a real backend is recommended
