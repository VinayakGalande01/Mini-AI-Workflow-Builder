const express = require('express');
const cors = require('cors'); // Optional usage, but good practice
const FlowExecutor = require('./src/executor');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

app.post('/execute-flow', async (req, res) => {
    try {
        const { nodes, edges, input } = req.body;

        if (!nodes || !edges) {
            return res.status(400).json({ error: 'Missing nodes or edges' });
        }

        const executor = new FlowExecutor(nodes, edges, input);
        const result = await executor.execute();

        res.json(result);
    } catch (error) {
        console.error('Execution Error:', error);
        res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
});

// Simple health check
app.get('/', (req, res) => {
    res.send('Mini AI Workflow Builder Backend Running');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
