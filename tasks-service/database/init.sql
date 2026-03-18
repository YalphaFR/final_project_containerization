CREATE TABLE tasks_db (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    assigned_to TEXT,
    due_date TIMESTAMP,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);