export async function getSchedules() {
  try {
    const response = await fetch("http://localhost:3000/schedules");

    if (!response.ok) throw new Error("Erro ao buscar agendamentos");

    return await response.json();

  } catch (error) {
    console.error("ERRO NO GET:", error);
    return [];
  }
}
