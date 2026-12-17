// Выбор услуги по кнопке из карточки и переход к форме
function chooseService(serviceName) {
  document.getElementById("service").value = serviceName;
  toggleGuests();
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

// Показ поля "Количество гостей" только для обеденного стола
function toggleGuests() {
  let service = document.getElementById("service").value;
  let guestsBlock = document.getElementById("guests-block");

  if (service === "Оформление обеденного стола") {
    guestsBlock.classList.remove("hidden");
  } else {
    guestsBlock.classList.add("hidden");
  }
}

// Сборка заметки, копирование и показ контактов
function createOrder() {
  let service = document.getElementById("service").value;
  let date = document.getElementById("date").value || "не указана";
  let place = document.getElementById("place").value || "не указан";
  let guests = document.getElementById("guests").value;
  let budget = document.getElementById("budget").value;

  let message = "Здравствуйте, Ксения! Хочу обсудить оформление в мастерской «Ветвь».\n";
  message += "• Услуга: " + service + "\n";
  message += "• Дата / период: " + date + "\n";
  message += "• Район / адрес: " + place + "\n";

  if (service === "Оформление обеденного стола" && guests !== "") {
    message += "• Количество гостей: " + guests + "\n";
  }

  if (budget !== "") {
    message += "• Примерный бюджет: " + budget + "\n";
  } else {
    message += "• Бюджет: пока не определён\n";
  }

  message += "Прикрепляю фото стола / комнаты:";

  document.getElementById("order-text").textContent = message;
  document.getElementById("result-box").classList.remove("hidden");

  navigator.clipboard.writeText(message);
}
