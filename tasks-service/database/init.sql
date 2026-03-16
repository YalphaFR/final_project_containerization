CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    assigned_to TEXT,
    due_date DATE,
    completed BOOLEAN DEFAULT FALSE
);