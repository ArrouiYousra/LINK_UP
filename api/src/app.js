// api/src/app.js
import express from 'express';
import cors from 'cors';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

import authRoutes from './routes/auth.routes.js';
import usersRoutes from './routes/users.routes.js';
import jobsRoutes from './routes/jobs.routes.js';
import companiesRoutes from './routes/companies.routes.js';
import applicationsRoutes from './routes/applications.routes.js';
import messagesRoutes from './routes/messages.routes.js';
import filtersRoutes from './routes/filters.routes.js';
import adminRoutes from './routes/admin.routes.js';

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
export default app;