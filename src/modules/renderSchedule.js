import { getSchedules } from "./showSchedule.js";
import { deleteSchedule } from "./deleteSchedules.js";
const dateInput = document.querySelector("#filter-date");

export async function renderSchedules(filterDate = null) {
  const morning = document.querySelector(".morning .appointments");
  const afternoon = document.querySelector(".afternoon .appointments");
  const night = document.querySelector(".night .appointments");

  const schedules = await getSchedules();

  const filtered = filterDate
    ? schedules.filter(s => s.data === filterDate)
    : schedules;

    filtered.sort((a, b) => a.horario.localeCompare(b.horario));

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

  filtered.forEach(schedule => {
    const period = getPeriod(schedule.horario);
    periods[period].push(schedule);
  });

  const renderList = (container, list) => {
    container.innerHTML = list.length
      ? list.map(s => `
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
          `).join("")
      : "<li>Sem agendamentos</li>";
  };

  renderList(morning, periods.morning);
  renderList(afternoon, periods.afternoon);
  renderList(night, periods.night);
}

let today = null;
if (dateInput) {
  today = new Date().toISOString().split("T")[0];
  dateInput.value = today;

  dateInput.addEventListener("change", () => {
    renderSchedules(dateInput.value);
  });
}

await renderSchedules(today);

document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("delete-btn")) {
    e.preventDefault();

    const id = e.target.dataset.id;
    const ok = await deleteSchedule(id);

    if (ok) {
      const selectedDate = dateInput?.value ?? null;
      renderSchedules(selectedDate);
    }
  }
});
