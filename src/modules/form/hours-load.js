import dayjs from "../../libs/dayjs.js";
import { openingHours } from "../../utils/opening-hours";

const timeList = document.querySelector("#time");

export function hoursLoad({ date, dailySchedules }) {
  timeList.innerHTML = "";

  const unavailableHours = dailySchedules.map((schedule) => schedule.time);

  const opening = openingHours.map((hour) => {
    const [scheduleHour] = hour.split(":");

    const isHourPast = dayjs(date).add(scheduleHour, "hour").isBefore(dayjs());
    const available = !unavailableHours.includes(hour) && !isHourPast;

    return {
      hour,
      available,
    };
  });

  opening.forEach(({ hour, available }) => {
    const optionElement = document.createElement("option");
    optionElement.value = hour;
    optionElement.textContent = hour;
    optionElement.disabled = !available;
    timeList.append(optionElement);
  });
}

console.log(timeList);
