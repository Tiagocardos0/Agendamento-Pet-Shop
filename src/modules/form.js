import { createSchedule } from './schedule.js';

const form = document.querySelector("#appointment-form");

const petName = document.querySelector("#pet-name");
const owner = document.querySelector("#owner");
const phone = document.querySelector("#phone");
const schedulingDate = document.querySelector("#scheduling-date");
const schedulingTime = document.querySelector("#scheduling-hour");
const info = document.querySelector("#info");
const modal = document.querySelector(".modal-overlay");
const submitBtn = form.querySelector("button[type='submit']");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    submitBtn.disabled = true;

    try {
        const dados = {
            nome: owner.value.trim(),
            pet: petName.value.trim(),
            telefone: phone.value.trim(),
            info: info.value.trim(),
            data: schedulingDate.value,
            horario: schedulingTime.value
        };

        if (!dados.nome || !dados.pet || !dados.telefone || !dados.data || !dados.horario) {
            alert("Por favor, preencha todos os campos obrigatórios.");
            submitBtn.disabled = false;
            return;
        }

        if (dados.data < new Date().toISOString().split("T")[0]) {
            alert("A data do agendamento não pode ser no passado.");
            submitBtn.disabled = false;
            return;
        }

        const disponivel = await availableSchedule(dados.data, dados.horario);

        if (!disponivel) {
            alert("Este horário já está agendado. Escolha outro.");
            submitBtn.disabled = false;
            return;
        }

        await createSchedule(dados);

        alert("Agendamento criado com sucesso!");
        form.reset();
        modal.classList.add("modal-overlay-hidden");

    } catch (error) {
        alert("Erro ao enviar o formulário. Tente novamente.");
        console.error(error);
    } finally {
        submitBtn.disabled = false;
    }
});

owner.addEventListener("input", () => {
    owner.value = owner.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s]/g, "");
})

petName.addEventListener("input", () => {
    petName.value = petName.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s]/g, "");
});

phone.addEventListener("input", () => {
    phone.value = phone.value.replace(/\D/g, "");
})

async function availableSchedule(data, horario) {
    const response = await fetch(
        `http://localhost:3000/schedules?data=${data}&horario=${horario}`
    );

    const agendamentos = await response.json();
    return agendamentos.length === 0;
}
