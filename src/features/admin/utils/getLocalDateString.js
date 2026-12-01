function getLocalDateString(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

const today = new Date();

const tomorrow = new Date(today); // cópia
tomorrow.setDate(tomorrow.getDate() + 1);

const todayString = getLocalDateString(today);
const tomorrowString = getLocalDateString(tomorrow);

export { todayString, tomorrowString, today, tomorrow };
