// Повертає CSS-клас для статусу заявки.
function getStatusClass(status) {
  if (status === "Нова") {
    return "badge-new";
  }

  if (status === "В роботі") {
    return "badge-work";
  }

  if (status === "Очікує деталі") {
    return "badge-wait";
  }

  if (status === "Виконана") {
    return "badge-done";
  }

  if (status === "Скасована") {
    return "badge-cancel";
  }

  return "";
}

// Повертає CSS-клас для пріоритету заявки.
function getPriorityClass(priority) {
  if (priority === "Високий") {
    return "badge-high";
  }

  if (priority === "Середній") {
    return "badge-medium";
  }

  if (priority === "Низький") {
    return "badge-low";
  }

  return "";
}

// Повертає поточну дату у форматі дд.мм.рррр.
function getCurrentDate() {
  const date = new Date();

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
}

// Повертає наступний номер заявки.
function getNextRequestId() {
  if (requests.length === 0) {
    return 1;
  }

  const ids = requests.map(function (request) {
    return request.id;
  });

  return Math.max(...ids) + 1;
}


// Вручную задаем "значения" приорететов наших заявок, то есть где больше число там и больше приоритет 
function getPriorityValue(priority) {
  if (priority === "Високий") {
    return 3;
  }

  if (priority === "Середній") {
    return 2;
  }

  if (priority === "Низький") {
    return 1;
  }

  return 0;
}


// вызывание своих форм 

function showFormMessage(message, type) {
  formMessage.textContent = message;

  formMessage.classList.remove("hidden", "error", "success");
  formMessage.classList.add(type);
}

function hideFormMessage() {
  formMessage.textContent = "";
  formMessage.classList.add("hidden");
  formMessage.classList.remove("error", "success");
}


// function вызываниия своей красивой модалки 
let confirmCallback = null;

function openConfirmModal(title, text, confirmText, type, callback) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modalConfirmBtn.textContent = confirmText;

  modalConfirmBtn.className = "btn";

  if (type === "danger") {
    modalConfirmBtn.classList.add("btn-danger");
  } else {
    modalConfirmBtn.classList.add("btn-primary");
  }

  confirmCallback = callback;

  confirmModal.classList.remove("hidden");
}

function closeConfirmModal() {
  confirmModal.classList.add("hidden");
  confirmCallback = null;
}


// 

function clearValidationErrors() {
  const fields = [
    clientInput,
    phoneInput,
    addressInput,
    problemTypeInput,
    priorityInput,
    masterInput,
  ];

  fields.forEach(function (field) {
    field.classList.remove("input-error");

    const formGroup = field.closest(".form-group");
    const errorMessage = formGroup.querySelector(".field-error-message");

    if (errorMessage !== null) {
      errorMessage.remove();
    }
  });
}

function showFieldError(field, message) {
  field.classList.add("input-error");

  const formGroup = field.closest(".form-group");

  const oldErrorMessage = formGroup.querySelector(".field-error-message");

  if (oldErrorMessage !== null) {
    oldErrorMessage.remove();
  }

  const errorMessage = document.createElement("div");
  errorMessage.className = "field-error-message";
  errorMessage.textContent = message;

  formGroup.appendChild(errorMessage);
}

function validateRequestForm() {
  clearValidationErrors();

  let isValid = true;

  if (clientInput.value.trim() === "") {
    showFieldError(clientInput, "Вкажіть клієнта або назву організації.");
    isValid = false;
  }

  if (phoneInput.value.trim() === "") {
    showFieldError(phoneInput, "Вкажіть номер телефону.");
    isValid = false;
  }

  if (addressInput.value.trim() === "") {
    showFieldError(addressInput, "Вкажіть адресу об’єкта.");
    isValid = false;
  }

  if (problemTypeInput.value === "") {
    showFieldError(problemTypeInput, "Оберіть тип несправності.");
    isValid = false;
  }

  if (priorityInput.value === "") {
    showFieldError(priorityInput, "Оберіть пріоритет заявки.");
    isValid = false;
  }

  if (masterInput.value === "") {
    showFieldError(masterInput, "Оберіть відповідального майстра.");
    isValid = false;
  }


  if (isValid === false) {
    showFormMessage("Будь ласка, перевірте підсвічені поля.", "error");

    const firstErrorField = document.querySelector(".input-error");

    if (firstErrorField !== null) {
      firstErrorField.focus();
    }
  }

  return isValid;
}



//  Подробности модалка 

let selectedDetailsRequestId = null;

function openDetailsModal(request) {
  selectedDetailsRequestId = request.id;

  detailsTitle.textContent = `Деталі заявки №${request.id}`;

  detailsContent.innerHTML = `
    <div class="details-item">
      <span>Дата створення</span>
      <strong>${request.date}</strong>
    </div>

    <div class="details-item">
      <span>Статус</span>
      <strong>${request.status}</strong>
    </div>

    <div class="details-item">
      <span>Клієнт</span>
      <strong>${request.client}</strong>
    </div>

    <div class="details-item">
      <span>Телефон</span>
      <strong>${request.phone}</strong>
    </div>

    <div class="details-item full">
      <span>Адреса об’єкта</span>
      <strong>${request.address}</strong>
    </div>

    <div class="details-item">
      <span>Тип несправності</span>
      <strong>${request.problemType}</strong>
    </div>

    <div class="details-item">
      <span>Пріоритет</span>
      <strong>${request.priority}</strong>
    </div>

    <div class="details-item">
      <span>Відповідальний майстер</span>
      <strong>${request.master}</strong>
    </div>

    <div class="details-item">
      <span>Створив заявку</span>
      <strong>${request.createdBy || "Не вказано"}</strong>
    </div>

    <div class="details-item">
      <span>Останнє редагування</span>
      <strong>${request.updatedBy || "Не вказано"}</strong>
    </div>

    <div class="details-item full">
      <span>Опис проблеми</span>
      <p>${request.description || "Опис не вказано"}</p>
    </div>
  `;

  detailsModal.classList.remove("hidden");
}

function closeDetailsModal() {
  detailsModal.classList.add("hidden");
  selectedDetailsRequestId = null;
}
