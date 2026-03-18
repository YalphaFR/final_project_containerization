import { useState, useEffect } from 'react';

function App() {
  const [tab, setTab] = useState('dashboard'); // 'dashboard', 'expenses' ou 'tasks'
  const [expenses, setExpenses] = useState([]);
  const [tasks, setTasks] = useState([]);

  // Calculs pour le Dashboard (Ticket #17)
  const totalExpenses = expenses.reduce((acc, curr) => acc + parseFloat(curr.amount || 0), 0);
  const pendingTasks = tasks.filter(t => !t.done).length;

  // Handlers pour les tests
  const handleAddExpense = (e) => {
    e.preventDefault();
    setExpenses([...expenses, { title: e.target.titre.value, amount: e.target.montant.value }]);
    e.target.reset();
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    setTasks([...tasks, { id: Date.now(), title: e.target.titre.value, done: false }]);
    e.target.reset();
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#1a1a1a', color: 'white', minHeight: '100vh' }}>
      <header style={{ borderBottom: '1px solid #444', marginBottom: '20px', paddingBottom: '10px' }}>
        <h1>🏠 Roommate Hub</h1>
        <nav>
          <button onClick={() => setTab('dashboard')} style={navStyle(tab === 'dashboard')}>Tableau de bord</button>
          <button onClick={() => setTab('expenses')} style={navStyle(tab === 'expenses')}>Dépenses</button>
          <button onClick={() => setTab('tasks')} style={navStyle(tab === 'tasks')}>Tâches</button>
        </nav>
      </header>

      {/* --- VUE DASHBOARD (Ticket #17) --- */}
      {tab === 'dashboard' && (
        <section style={gridStyle}>
          <div style={cardStyle}>
            <h3>💰 Total Dépenses</h3>
            <p style={{ fontSize: '2rem', color: '#4caf50' }}>{totalExpenses} €</p>
          </div>
          <div style={cardStyle}>
            <h3>📋 Tâches en attente</h3>
            <p style={{ fontSize: '2rem', color: '#ff9800' }}>{pendingTasks}</p>
          </div>
          <div style={cardStyle}>
            <h3>👥 Colocataires</h3>
            <p>Actifs : 2 (Vince, Clément)</p>
          </div>
        </section>
      )}

      {/* --- VUE DÉPENSES (Ticket #15) --- */}
      {tab === 'expenses' && (
        <section>
          <h2>Ajouter une dépense</h2>
          <form onSubmit={handleAddExpense} style={formStyle}>
            <input name="titre" placeholder="Quoi ?" required />
            <input name="montant" type="number" placeholder="Prix" required />
            <button type="submit">OK</button>
          </form>
          <ul>{expenses.map((exp, i) => <li key={i}>{exp.title} : {exp.amount}€</li>)}</ul>
        </section>
      )}

      {/* --- VUE TÂCHES (Ticket #16) --- */}
      {tab === 'tasks' && (
        <section>
          <h2>Liste des corvées</h2>
          <form onSubmit={handleAddTask} style={formStyle}>
            <input name="titre" placeholder="Nouvelle tâche..." required />
            <button type="submit">Créer</button>
          </form>
          <ul>
            {tasks.map(t => (
              <li key={t.id} style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

// Styles simples pour le Dashboard
const navStyle = (active) => ({
  padding: '10px 20px', marginRight: '10px', cursor: 'pointer',
  backgroundColor: active ? '#646cff' : '#333', color: 'white', border: 'none', borderRadius: '5px'
});
const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' };
const cardStyle = { background: '#2a2a2a', padding: '20px', borderRadius: '12px', textAlign: 'center', border: '1px solid #444' };
const formStyle = { background: '#333', padding: '15px', borderRadius: '8px', marginBottom: '20px' };

export default App;