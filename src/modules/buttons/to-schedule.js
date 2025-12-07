const modal = document.querySelector('.modal-overlay');
const btnClose = modal?.querySelector('.modal-close');
const btnToSchedule = modal?.querySelector('.to-schedule');

function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

if (btnClose) {
    btnClose.addEventListener('click', closeModal);
}

if (btnToSchedule) {
    btnToSchedule.addEventListener('click', () => {
        alert('Agendamento realizado com sucesso!');
        closeModal();
    });
}

if (modal) {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal?.classList.contains('hidden')) {
        closeModal();
    }
});
