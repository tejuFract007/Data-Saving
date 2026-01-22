import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { Record, initDb } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Database
initDb();

// API Routes

// GET all records
app.get('/api/records', async (req, res) => {
    try {
        const records = await Record.findAll({ order: [['createdAt', 'DESC']] });
        res.json(records);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST new record
app.post('/api/records', async (req, res) => {
    try {
        console.log('Received new record data:', req.body);
        const record = await Record.create(req.body);
        res.status(201).json(record);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE record
app.delete('/api/records/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Record.destroy({ where: { id } });
        res.json({ message: 'Record deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Serve static files in production
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Handle React routing, return all requests to React app
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
