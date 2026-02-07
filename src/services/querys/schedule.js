import dayjs from "dayjs";
import { apiConfig } from "../api-config";

export async function scheduleFetchByDay({ date }) {
  try {
    const response = await fetch(`${apiConfig.baseURL}/clients`);
    const data = await response.json();
    const dailySchedules = data.filter((schedule) =>
      dayjs(date).isSame(schedule.date, "day"),
    );
    return dailySchedules;
  } catch (error) {
    console.error("Erro ao buscar agendamentos:", error);
  }
}
