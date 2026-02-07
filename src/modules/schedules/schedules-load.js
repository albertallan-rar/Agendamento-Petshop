import dayjs from "../../libs/dayjs.js";
import { scheduleFetchByDay } from "../../services/querys/schedule.js";
import { hoursLoad } from "../form/hours-load.js";
import { schedulesShow } from "./schedules-show.js";

const selectedDate = document.getElementById("schedule-date");

const currentDate = dayjs().format("YYYY-MM-DD");

selectedDate.value = currentDate;

selectedDate.min = currentDate;

export async function scheduleDay() {
  const dailySchedules = await scheduleFetchByDay({ date: selectedDate.value });

  // Render the schedules in the list
  schedulesShow({ dailySchedules });

  // Update the available hours in the form
  hoursLoad({ date: selectedDate.value, dailySchedules });
}
