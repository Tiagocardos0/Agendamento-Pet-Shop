import { createSchedule } from './schedule.js';

const form = document.querySelector("#appointment-form");

const petName = document.querySelector("#pet-name");
const owner = document.querySelector("#owner");
const phone = document.querySelector("#phone");
const schedulingDate = document.querySelector("#scheduling-date");
const schedulingTime = document.querySelector("#scheduling-hour");
const info = document.querySelector("#info");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
        const dados = {
            nome: owner.value.trim(),
            pet: petName.value.trim(),
            telefone: phone.value.trim(),
            info: info.value.trim(),
            data: schedulingDate.value,
            horario: schedulingTime.value
        };

        await createSchedule(dados);

        alert("Agendamento criado com sucesso!");

        form.reset();

    } catch (error) {
        alert("Erro ao enviar o formulário. Tente novamente.");
        console.error(error);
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
