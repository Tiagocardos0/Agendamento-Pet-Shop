const modal = document.querySelector('.modal-overlay');
const btnNewSchedule = document.querySelector('.new-schedule');

function openModal() {
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

if (btnNewSchedule) {
    btnNewSchedule.addEventListener('click', () => openModal());
}