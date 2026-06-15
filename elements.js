// Елементи таблиці
const requestsTableBody = document.getElementById("requestsTableBody");

// Елементи статистики
const totalCount = document.getElementById("totalCount");
const newCount = document.getElementById("newCount");
const workCount = document.getElementById("workCount");
const doneCount = document.getElementById("doneCount");

// Елементи форми
const requestForm = document.getElementById("requestForm");
const editId = document.getElementById("editId");

const clientInput = document.getElementById("client");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");
const problemTypeInput = document.getElementById("problemType");
const priorityInput = document.getElementById("priority");
const masterInput = document.getElementById("master");
const statusInput = document.getElementById("status");
const descriptionInput = document.getElementById("description");

const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");



// елементы для фильтрации и поиска 
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const typeFilter = document.getElementById("typeFilter");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const priorityFilter = document.getElementById("priorityFilter");
const sortSelect = document.getElementById("sortSelect");


// свои форма алерта (замена alert)
const formMessage = document.getElementById("formMessage");

// Елементи модального вікна (zamena confrim)
const confirmModal = document.getElementById("confirmModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalCancelBtn = document.getElementById("modalCancelBtn");
const modalConfirmBtn = document.getElementById("modalConfirmBtn");


// элементы модального окна "Подроьности"
const detailsModal = document.getElementById("detailsModal");
const detailsTitle = document.getElementById("detailsTitle");
const detailsContent = document.getElementById("detailsContent");
const detailsCloseBtn = document.getElementById("detailsCloseBtn");
const detailsEditBtn = document.getElementById("detailsEditBtn");
