const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const usersRoutes = require('./routes/users.routes');
const jobsRoutes = require('./routes/jobs.routes');
const companiesRoutes = require('./routes/companies.routes');
const applicationsRoutes = require('./routes/applications.routes');

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

// Santé
app.get('/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
});

// Route de test simple
app.post('/test', (req, res) => {
    res.json({ message: 'Test réussi!', data: req.body });
});

// Routes API
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/jobs', jobsRoutes);
app.use('/companies', companiesRoutes);
// app.use('/api', applicationsRoutes); // Temporairement désactivé pour les tests

module.exports = app;