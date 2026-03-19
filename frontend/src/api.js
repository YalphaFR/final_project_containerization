const EXPENSES_URL = import.meta.env.VITE_EXPENSES_API_URL;
const TASKS_URL = import.meta.env.VITE_TASKS_API_URL;

export const api = {
  // Section Tasks (Ticket #16)
  getTasks: () => fetch(`api/${TASKS_URL}/tasks`).then(res => res.json()),
  createTask: (data) => fetch(`api/${TASKS_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),
  completeTask: (id) => fetch(`api/${TASKS_URL}/tasks/${id}/complete`, { method: 'PATCH' }).then(res => res.json()),

  // Section Expenses (Ticket #15)
  getExpenses: () => fetch(`api/${EXPENSES_URL}/expenses`).then(res => res.json()),
};