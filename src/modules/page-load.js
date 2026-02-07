import dayjs from "../libs/dayjs.js";
import { scheduleDay } from "./schedules/schedules-load.js";
import { modalInit } from "../scripts/modal.js";
import { formInit } from "./form/submit.js";

const selectedDate = document.getElementById("schedule-date");

document.addEventListener("DOMContentLoaded", () => {
  if (!selectedDate.value) {
    selectedDate.value = dayjs().format("YYYY-MM-DD");
  }

  // Initialize modules
  modalInit();
  formInit();

  // Load schedules
  scheduleDay();
});

selectedDate.onchange = () => {
  scheduleDay();
};
