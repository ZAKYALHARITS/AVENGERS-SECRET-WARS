// Ubah tanggal target di sini sesuai kebutuhan (Format: YYYY-MM-DDTHH:MM:SS)
const TARGET_DATE = new Date("2027-12-17T00:00:00");

const monthsEl = document.getElementById("months");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const secondsBox = document.getElementById("secondsBox");
const countdownEl = document.getElementById("countdown");
const finishedMessageEl = document.getElementById("finishedMessage");

let timerInterval = null;

function pad(value) {
  return String(value).padStart(2, "0");
}

function addMonthsClamped(baseDate, monthsToAdd) {
  const totalMonths = baseDate.getMonth() + monthsToAdd;
  const targetYear = baseDate.getFullYear() + Math.floor(totalMonths / 12);
  const targetMonth = ((totalMonths % 12) + 12) % 12;
  const lastDayOfMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
  const clampedDay = Math.min(baseDate.getDate(), lastDayOfMonth);

  return new Date(targetYear, targetMonth, clampedDay, baseDate.getHours(), baseDate.getMinutes(), baseDate.getSeconds(), baseDate.getMilliseconds());
}

function getCalendarDiff(now, target) {
  let months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth());

  let anchor = addMonthsClamped(now, months);
  if (anchor > target) {
    months -= 1;
    anchor = addMonthsClamped(now, months);
  }

  const remainingMs = Math.max(0, target.getTime() - anchor.getTime());
  const days = Math.floor(remainingMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remainingMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remainingMs % (1000 * 60)) / 1000);

  return { months, days, hours, minutes, seconds };
}

function triggerPulse() {
  secondsBox.classList.remove("tick-pulse");
  void secondsBox.offsetWidth;
  secondsBox.classList.add("tick-pulse");
  setTimeout(() => {
    secondsBox.classList.remove("tick-pulse");
  }, 220);
}

function updateCountdown() {
  const now = new Date();

  if (now >= TARGET_DATE) {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }

    countdownEl.hidden = true;
    finishedMessageEl.hidden = false;
    return true;
  }

  const { months, days, hours, minutes, seconds } = getCalendarDiff(now, TARGET_DATE);

  monthsEl.textContent = pad(months);
  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);

  triggerPulse();
  return false;
}

const isFinished = updateCountdown();
if (!isFinished) {
  timerInterval = setInterval(updateCountdown, 1000);
}
