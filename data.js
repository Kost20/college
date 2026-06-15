// Початкові тестові заявки.
// Вони використовуються тільки тоді, коли в localStorage ще немає збережених даних.
const defaultRequests = [
  {
    id: 1,
    date: "24.05.2026",
    client: 'ОСББ "Сонячний"',
    phone: "+38 (050) 123-45-67",
    address: "вул. Сонячна, 8, під'їзд 2",
    problemType: "Не працює трубка",
    master: "Іваненко С.",
    status: "Нова",
    priority: "Високий",
    description: "Клієнт повідомив, що не працює домофонна трубка.",
  },
  {
    id: 2,
    date: "25.05.2026",
    client: "Петренко О. В.",
    phone: "+38 (067) 222-11-33",
    address: "вул. Грушевського, 21, кв. 12",
    problemType: "Відсутній звук",
    master: "Коваленко Д.",
    status: "В роботі",
    priority: "Середній",
    description: "Під час виклику відсутній звук на моніторі.",
  },
  {
    id: 3,
    date: "26.05.2026",
    client: 'ТОВ "Комфорт Плюс"',
    phone: "+38 (063) 555-88-99",
    address: "вул. Незалежності, 32, офіс 5",
    problemType: "Не відкривається замок",
    master: "Сидоренко М.",
    status: "Виконана",
    priority: "Низький",
    description: "Проблема з електромагнітним замком.",
  },
];

const currentUser = "Адміністратор";



// Завантажує заявки з localStorage.
function loadRequests() {
  const savedRequests = localStorage.getItem("domofonRequests");

  if (savedRequests === null) {
    return defaultRequests;
  }

  return JSON.parse(savedRequests);
}

// Зберігає заявки в localStorage.
function saveRequests() {
  localStorage.setItem("domofonRequests", JSON.stringify(requests));
}

// Основний масив заявок, з яким працює програма.
let requests = loadRequests();