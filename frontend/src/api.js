const EXPENSES_URL = import.meta.env.VITE_EXPENSES_API_URL;
const TASKS_URL = import.meta.env.VITE_TASKS_API_URL;

async function fetchWithRetry(url, options = {}, retries = 5, delay = 500) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, options)
      if (!res.ok) throw new Error("Not ready")
      return res
    } catch (err) {
      await new Promise(r => setTimeout(r, delay))
    }
  }
  throw new Error("Backend unreachable")
}


export const api = {
  getTasks: async () =>
    fetchWithRetry(`/api/${TASKS_URL}`).then(res => res.json()),

  createTask: async (data) =>
    fetchWithRetry(`/api/${TASKS_URL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()),

  completeTask: async (id) =>
    fetchWithRetry(`/api/${TASKS_URL}/${id}/complete`, {
      method: 'PATCH'
    }).then(res => res.json()),

  getExpenses: async () =>
    fetchWithRetry(`/api/${EXPENSES_URL}`).then(res => res.json()),

  createExpense: async (data) =>
    fetchWithRetry(`/api/${EXPENSES_URL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()),
};
