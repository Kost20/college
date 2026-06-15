// Оновлює статистику у верхніх картках.
function updateStats() {
  const total = requests.length;

  const newRequests = requests.filter(function (request) {
    return request.status === "Нова";
  }).length;

  const workRequests = requests.filter(function (request) {
    return request.status === "В роботі";
  }).length;

  const doneRequests = requests.filter(function (request) {
    return request.status === "Виконана";
  }).length;

  totalCount.textContent = total;
  newCount.textContent = newRequests;
  workCount.textContent = workRequests;
  doneCount.textContent = doneRequests;
}


// Відображає заявки у таблиці.
function renderRequests(requestsToRender = requests) {
  requestsTableBody.innerHTML = "";

  updateStats();

  if (requestsToRender.length === 0) {
    requestsTableBody.innerHTML = `
      <tr>
        <td colspan="9" class="empty-message">Заявки не знайдені</td>
      </tr>
    `;

    return;
  }

  requestsToRender.forEach(function (request) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${request.id}</td>
      <td>${request.date}</td>
      <td>${request.client}</td>
      <td>${request.address}</td>
      <td>${request.problemType}</td>
      <td>${request.master}</td>
      <td>
        <span class="badge ${getStatusClass(request.status)}">
          ${request.status}
        </span>
      </td>
      <td>
        <span class="badge ${getPriorityClass(request.priority)}">
          ${request.priority}
        </span>
      </td>
      <td>
        <button class="btn btn-details" data-id="${request.id}">Детальніше</button>
        <button class="btn btn-edit" data-id="${request.id}">Редагувати</button>
        <button class="btn btn-delete" data-id="${request.id}">Видалити</button>
      </td>
    `;

    requestsTableBody.appendChild(row);
  });
}