import { getSchedules } from "./showSchedule.js";
import { deleteSchedule } from "./deleteSchedules.js";

export async function renderSchedules() {
  const morning = document.querySelector(".morning .appointments");
  const afternoon = document.querySelector(".afternoon .appointments");
  const night = document.querySelector(".night .appointments");

  const schedules = await getSchedules();

  const getPeriod = (horario) => {
    const hour = Number(horario.split(":")[0]);
    if (hour < 12) return "morning";
    if (hour < 19) return "afternoon";
    return "night";
  };

  const periods = {
    morning: [],
    afternoon: [],
    night: []
  };

  schedules.forEach(schedule => {
    const period = getPeriod(schedule.horario);
    periods[period].push(schedule);
  });

  const renderList = (container, list) => {
    container.innerHTML = list.length
      ? list
          .map(s => `
            <li>
              <div class="details">
                <span class="hour">${s.horario}</span>
                <div class="client-info">
                  <strong class="pet-name">${s.pet}</strong>
                  <span class="owner">/ ${s.nome}</span>
                </div>
              </div>
              <span class="description">${s.info ?? ""}</span>
              <a href="#" class="delete-btn" data-id="${s.id}">Remover</a>
            </li>
          `)
          .join("")
      : "<li>Sem agendamentos</li>";
  };

  renderList(morning, periods.morning);
  renderList(afternoon, periods.afternoon);
  renderList(night, periods.night);
}

await renderSchedules();

document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("delete-btn")) {
    e.preventDefault();

    const id = e.target.dataset.id;

    const ok = await deleteSchedule(id);

    if (ok) {
      // recarrega a lista
      renderSchedules();
    }
  }
});
