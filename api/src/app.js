// api/src/app.js
const express = require('express');
const cors = require('cors');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const authRoutes = require('./routes/auth.routes');
const usersRoutes = require('./routes/users.routes');
const jobsRoutes = require('./routes/jobs.routes');
const companiesRoutes = require('./routes/companies.routes');
const applicationsRoutes = require('./routes/applications.routes');
const messagesRoutes = require('./routes/messages.routes');
const filtersRoutes = require('./routes/filters.routes');
const adminRoutes = require('./routes/admin.routes');

// Création de l'application Express
const app = express();

const swaggerOptions = {
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Job Board API',
        version: '1.0.0',
        description: 'API pour plateforme d\'emploi'
      },
      servers: [
        {
          url: 'http://localhost:3000',
          description: 'Serveur de développement'
        }
      ],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT'
          }
        }
      }
    },
    apis: ['./src/routes/*.js', './src/routes/*.routes.js'] // Fichiers à analyser
};

const specs = swaggerJsdoc(swaggerOptions);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Middleware pour gérer les requêtes CORS
app.use(cors({ origin: '*' }));

// Middleware pour parser le corps des requêtes en JSON
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
});

// Test route
// Le endpoint /test est défini ici à la racine de l'API
app.post('/test', (req, res) => {
    res.json({ message: 'Test réussi!', data: req.body });
});

// Routes API
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/jobs', jobsRoutes);
app.use('/companies', companiesRoutes);
app.use('/applications', applicationsRoutes);
app.use('/messages', messagesRoutes);
app.use('/filters', filtersRoutes);
app.use('/admin', adminRoutes);

// Export de l'application
module.exports = app;