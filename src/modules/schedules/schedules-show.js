import dayjs from "dayjs";

import { scheduleCancel } from "../../services/mutations/schedule-cancel.js";
import { scheduleDay } from "./schedules-load.js";

const periodMorning = document.getElementById("period-morning");
const periodAfternoon = document.getElementById("period-afternoon");
const periodNight = document.getElementById("period-night");

export function schedulesShow({ dailySchedules }) {
  try {
    // Clear lists
    periodMorning.innerHTML = "";
    periodAfternoon.innerHTML = "";
    periodNight.innerHTML = "";

    dailySchedules.forEach((schedule) => {
      const item = document.createElement("div");
      item.classList.add("appointment-card");
      item.setAttribute("data-id", schedule.id);

      const time = document.createElement("span");
      time.classList.add("time");
      time.textContent = schedule.time;

      const info = document.createElement("div");
      info.classList.add("client-info");

      const pet = document.createElement("strong");
      pet.classList.add("pet-name");
      pet.textContent = schedule.pet;

      const owner = document.createElement("span");
      owner.classList.add("owner-name");
      owner.textContent = ` / ${schedule.name}`;

      info.append(pet, owner);

      const service = document.createElement("span");
      service.classList.add("service");
      service.textContent = schedule.service;

      const cancel = document.createElement("button");
      cancel.classList.add("remove-btn");
      cancel.textContent = "Remover agendamento";

      cancel.onclick = async () => {
        const isConfirm = confirm(
          "Tem certeza que deseja cancelar este agendamento?",
        );
        if (isConfirm) {
          await scheduleCancel({ id: schedule.id });
          await scheduleDay();
        }
      };

      item.append(time, info, service, cancel);

      // Add to correct period
      const hour = parseInt(schedule.time.split(":")[0]);
      if (hour < 13) {
        periodMorning.append(item);
      } else if (hour < 19) {
        periodAfternoon.append(item);
      } else {
        periodNight.append(item);
      }
    });
  } catch (error) {
    console.error(error);
    alert("Não foi possível exibir os agendamentos.");
  }
}
