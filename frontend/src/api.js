const EXPENSES_URL = import.meta.env.VITE_EXPENSES_API_URL;
const TASKS_URL = import.meta.env.VITE_TASKS_API_URL;

export const api = {
  getTasks: () =>
    fetch(`/api/${TASKS_URL}`).then(res => res.json()),

  createTask: (data) =>
    fetch(`/api/${TASKS_URL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()),

  completeTask: (id) =>
    fetch(`/api/${TASKS_URL}/${id}/complete`, {
      method: 'PATCH'
    }).then(res => res.json()),

  getExpenses: () =>
    fetch(`/api/${EXPENSES_URL}`).then(res => res.json()),

  createExpense: (data) =>
    fetch(`/api/${EXPENSES_URL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()),
};
