const form = document.querySelector(".calc-container");
const calcAge = document.querySelector(".render-age");
const input = document.querySelector(".birth-input");

flatpickr(".birth-input", {
  dateFormat: "Y-m-d",
  maxDate: "today",
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const ageValue = input.value;

  if (!ageValue) {
    calcAge.textContent = `Put a valid date of birth`;
    return;
  }

  const today = new Date();
  const date = new Date(ageValue);

  if (date > today) {
    calcAge.textContent = `Age cant be in future`;
    return;
  }

  let year = today.getFullYear() - date.getFullYear();
  let month = today.getMonth() - date.getMonth();
  let day = today.getDate() - date.getDate();

  if (day < 0) {
    month--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    day += prevMonth.getDate();
  }

  if (month < 0) {
    year--;
    month += 12;
  }

  calcAge.textContent = `You are ${year} years, ${month} months and ${day} days old`;
});
