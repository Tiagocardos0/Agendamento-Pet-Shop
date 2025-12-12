export async function deleteSchedule(id) {
  try {
    const resposta = confirm("Tem certeza que deseja remover este agendamento?");

    if (!resposta) {
      return false;
    }

    const response = await fetch(`http://localhost:3000/schedules/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Erro ao deletar agendamento");
    }

    alert("Agendamento removido com sucesso!");
    return true;

  } catch (error) {
    console.error("DELETE error:", error);
    return false;
  }
}

