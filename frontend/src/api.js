const EXPENSES_URL = import.meta.env.VITE_EXPENSES_API_URL;
const TASKS_URL = import.meta.env.VITE_TASKS_API_URL;

export const api = {
  getTasks: async () =>
    fetch(`/api/${TASKS_URL}`).then(res => res.json()),

  createTask: async (data) =>
    fetch(`/api/${TASKS_URL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => {
      console.log("API URLs:", { expenses: EXPENSES_URL, tasks: TASKS_URL });
      return res.json();
    }),

  completeTask: async (id) =>
    fetch(`/api/${TASKS_URL}/${id}/complete`, {
      method: 'PATCH'
    }).then(res => res.json()),

  getExpenses: async () =>
    fetch(`/api/${EXPENSES_URL}`).then(res => res.json()),

  createExpense: async (data) =>
    fetch(`/api/${EXPENSES_URL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()),
};
