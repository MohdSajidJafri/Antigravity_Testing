import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('ZenTask API is running');
});

app.get('/api/tasks', (req, res) => {
    const stmt = db.prepare('SELECT * FROM tasks ORDER BY created_at DESC');
    const tasks = stmt.all();
    res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
    const { title, priority, category } = req.body;
    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    const stmt = db.prepare('INSERT INTO tasks (title, priority, category) VALUES (?, ?, ?)');
    const info = stmt.run(title, priority || 'medium', category || 'general');
    res.json({ id: info.lastInsertRowid, title, completed: 0, priority: priority || 'medium', category: category || 'general' });
});

app.put('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    const stmt = db.prepare('UPDATE tasks SET completed = ? WHERE id = ?');
    stmt.run(completed ? 1 : 0, id);
    res.json({ success: true });
});

app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
    stmt.run(id);
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
