export async function createSchedule(dados) {
  try {
    const response = await fetch("http://localhost:3000/schedules", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(dados)
    });

    if (!response.ok) throw new Error("Erro ao salvar agendamento");

    return await response.json();
  } catch (err) {
    console.error(err);
  }
}
