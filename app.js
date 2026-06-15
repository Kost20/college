// Початковий запуск додатку.
renderRequests();


// Обробник відправки форми.
requestForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const client = clientInput.value.trim();
  const phone = phoneInput.value.trim();
  const address = addressInput.value.trim();
  const problemType = problemTypeInput.value;
  const priority = priorityInput.value;
  const master = masterInput.value;
  const status = statusInput.value;
  const description = descriptionInput.value.trim();

  if (validateRequestForm() === false) {
    return;
  }

  const editingId = editId.value;

  if (editingId !== "") {
  const requestId = Number(editingId);

  openConfirmModal(
    "Збереження змін",
    `Ви дійсно хочете зберегти зміни у заявці №${requestId}?`,
    "Зберегти зміни",
    "primary",
    function () {
      requests = requests.map(function (request) {
        if (request.id === requestId) {
          return {
            ...request,
            client: client,
            phone: phone,
            address: address,
            problemType: problemType,
            master: master,
            status: status,
            priority: priority,
            description: description,
            description: description,
            updatedBy: currentUser,
          };
        }

        return request;
      });

      saveRequests();

      requestForm.reset();
      editId.value = "";
      statusInput.value = "Нова";
      submitBtn.textContent = "+ Додати заявку";
      hideFormMessage();
      clearValidationErrors();

      renderRequests();

      showFormMessage("Зміни успішно збережено.", "success");

      setTimeout(function () {
        hideFormMessage();
        clearValidationErrors();
      }, 2500);
    }
  );

  return;
} else {
    const newRequest = {
      id: getNextRequestId(),
      date: getCurrentDate(),
      client: client,
      phone: phone,
      address: address,
      problemType: problemType,
      master: master,
      status: status,
      priority: priority,
      description: description,
      createdBy: currentUser,
      updatedBy: currentUser,
    };

    requests.push(newRequest);
  }

  saveRequests();

  requestForm.reset();
  statusInput.value = "Нова";
  hideFormMessage();
  clearValidationErrors();

  renderRequests();

  showFormMessage("Заявку успішно збережено.", "success");

  setTimeout(function () {
    hideFormMessage();
    clearValidationErrors();
  }, 2500);


});


// Заповнює форму даними заявки для редагування.
function fillFormForEdit(request) {
  editId.value = request.id;

  clientInput.value = request.client;
  phoneInput.value = request.phone;
  addressInput.value = request.address;
  problemTypeInput.value = request.problemType;
  priorityInput.value = request.priority;
  masterInput.value = request.master;
  statusInput.value = request.status;
  descriptionInput.value = request.description;

  submitBtn.textContent = "Зберегти зміни";
}

/// Обробник натискання на кнопки в таблиці заявок.

requestsTableBody.addEventListener("click", function (event) {

    // определяем по айдишнику в каком конктретно заявке нажали кнопку 
  const requestId = Number(event.target.dataset.id);

//   проверочка какую именно нажали
  if (event.target.classList.contains("btn-delete")) {
  openConfirmModal(
    "Видалення заявки",
    `Ви дійсно хочете видалити заявку №${requestId}? Цю дію неможливо скасувати.`,
    "Видалити",
    "danger",
    function () {
      requests = requests.filter(function (request) {
        return request.id !== requestId;
      });

      saveRequests();
      renderRequests();

      showFormMessage("Заявку успішно видалено.", "success");

      setTimeout(function () {
        hideFormMessage();
        
      }, 2500);
    }
  );
}

if (event.target.classList.contains("btn-details")) {
  const requestToShow = requests.find(function (request) {
    return request.id === requestId;
  });

  if (requestToShow === undefined) {
    return;
  }

  openDetailsModal(requestToShow);
}


// если редактирование то редачим
  if (event.target.classList.contains("btn-edit")) {
    const requestToEdit = requests.find(function (request) {
      return request.id === requestId;
    });

    if (requestToEdit === undefined) {
      return;
    }

    fillFormForEdit(requestToEdit);
  }
});





// обработчик поиска и фильтра
function applyFilters() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedStatus = statusFilter.value;
  const selectedType = typeFilter.value;
  const selectedPriority = priorityFilter.value;
  const selectedSort = sortSelect.value;

  let filteredRequests = requests.filter(function (request) {
    const requestText = `
      ${request.client}
      ${request.phone}
      ${request.address}
      ${request.problemType}
      ${request.master}
      ${request.status}
      ${request.priority}
      ${request.description}
    `.toLowerCase();

    const matchesSearch = requestText.includes(searchText);

    const matchesStatus =
      selectedStatus === "all" || request.status === selectedStatus;

    const matchesType =
      selectedType === "all" || request.problemType === selectedType;

    const matchesPriority =
      selectedPriority === "all" || request.priority === selectedPriority;

    return matchesSearch && matchesStatus && matchesType && matchesPriority;
  });


// сортування 
  if (selectedSort === "date-new") {
    filteredRequests.sort(function (a, b) {
      return b.id - a.id;
    });
  }

  if (selectedSort === "date-old") {
    filteredRequests.sort(function (a, b) {
      return a.id - b.id;
    });
  }

  if (selectedSort === "priority-high") {
    filteredRequests.sort(function (a, b) {
      return getPriorityValue(b.priority) - getPriorityValue(a.priority);
    });
  }

  if (selectedSort === "priority-low") {
    filteredRequests.sort(function (a, b) {
      return getPriorityValue(a.priority) - getPriorityValue(b.priority);
    });
  }

  renderRequests(filteredRequests);
}


// Події для пошуку та фільтрів
searchInput.addEventListener("input", applyFilters);
statusFilter.addEventListener("change", applyFilters);
typeFilter.addEventListener("change", applyFilters);

priorityFilter.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);

resetFiltersBtn.addEventListener("click", function () {
  searchInput.value = "";
  statusFilter.value = "all";
  typeFilter.value = "all";
  priorityFilter.value = 'all';
  sortSelect.value = 'default';



  renderRequests();
});


// кнопка очищения формы 

clearBtn.addEventListener("click", function () {
  requestForm.reset();
  editId.value = "";
  statusInput.value = "Нова";
  submitBtn.textContent = "+ Додати заявку";
  hideFormMessage();
  clearValidationErrors();
});


// оживление кнопок своих стилизованых модалках 
modalCancelBtn.addEventListener("click", function () {
  closeConfirmModal();
});

modalConfirmBtn.addEventListener("click", function () {
  if (confirmCallback !== null) {
    confirmCallback();
  }

  closeConfirmModal();
});

confirmModal.addEventListener("click", function (event) {
  if (event.target === confirmModal) {
    closeConfirmModal();
  }
});

detailsCloseBtn.addEventListener("click", function () {
  closeDetailsModal();
});

detailsModal.addEventListener("click", function (event) {
  if (event.target === detailsModal) {
    closeDetailsModal();
  }
});

detailsEditBtn.addEventListener("click", function () {
  const requestToEdit = requests.find(function (request) {
    return request.id === selectedDetailsRequestId;
  });

  if (requestToEdit === undefined) {
    return;
  }

  closeDetailsModal();
  fillFormForEdit(requestToEdit);
});
