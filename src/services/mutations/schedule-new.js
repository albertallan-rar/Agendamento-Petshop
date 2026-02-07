import { apiConfig } from "../api-config.js";

export async function scheduleNew({
  id,
  name,
  pet,
  phone,
  service,
  date,
  time,
}) {
  try {
    await fetch(`${apiConfig.baseURL}/clients`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, name, pet, phone, service, date, time }),
    });

    alert("Agendamento realizado com sucesso!");
  } catch (error) {
    console.error(error);
    alert("Não foi possível agendar.");
  }
}
