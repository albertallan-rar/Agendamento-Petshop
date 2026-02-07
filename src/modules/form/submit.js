import dayjs from "../../libs/dayjs.js";
import { scheduleNew } from "../../services/mutations/schedule-new.js";
import { scheduleDay } from "../schedules/schedules-load.js";

export function formInit() {
  const form = document.querySelector("form");
  const tutorName = document.getElementById("pet-name");
  const petName = document.getElementById("owner-name");
  const phone = document.getElementById("phone");
  const description = document.getElementById("description");
  const selectedDate = document.getElementById("date");
  const selectedTime = document.getElementById("time");

  const currentDate = dayjs().format("YYYY-MM-DD");

  selectedDate.value = currentDate;

  selectedDate.min = currentDate;

  if (!form) return;

  form.onsubmit = async (event) => {
    event.preventDefault();

    try {
      const name = tutorName.value.trim();
      const pet = petName.value.trim();
      const phoneValue = phone.value.trim();
      const desc = description.value.trim();
      const date = selectedDate.value;
      const hour = selectedTime.value;

      if (!name || !pet || !phoneValue || !desc || !date || !hour) {
        return alert("Por favor, preencha todos os campos!");
      }

      const id = new Date().getTime().toString();

      await scheduleNew({
        id,
        name,
        pet,
        phone: phoneValue,
        service: desc,
        date,
        time: hour,
      });

      // Refresh the schedule list
      await scheduleDay();

      // Clear form and close modal
      form.reset();
      const modal = document.querySelector(".modal");
      modal.style.display = "none";
    } catch (error) {
      alert("Não foi possível realizar o agendamento.");
      console.error(error);
    }
  };
}
