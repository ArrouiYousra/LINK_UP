// Test simple de l'API
const express = require('express');
const app = express();

app.use(express.json());

// Route de test simple
app.post('/test', (req, res) => {
    res.json({ message: 'Test réussi!', data: req.body });
});

app.listen(3001, () => {
    console.log('Test server running on http://localhost:3001');
});
