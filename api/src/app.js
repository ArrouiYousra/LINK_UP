const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const usersRoutes = require('./routes/users.routes');
const jobsRoutes = require('./routes/jobs.routes')

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

// Santé
app.get('/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
});

// Routes API
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/jobs', jobsRoutes)

module.exports = app;