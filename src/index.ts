import 'reflect-metadata';
import express, { Application } from 'express';
import cors from 'cors';
import { config } from 'dotenv';

import { AppDataSource } from './config/data-source'; // Import AppDataSource
import authRoutes from './routes/auth.routes'; // Import auth routes
import mesaRoutes from './routes/mesa.routes'; // Import mesa routes
import reservaRoutes from './routes/reserva.routes'; // Import reserva routes
import clienteRoutes from './routes/cliente.routes'; // Import cliente routes
import reporteRoutes from './routes/reporte.routes'; // Import reporte routes
import dashboardRoutes from './routes/dashboard.routes'; // Import dashboard routes
import rateLimit from 'express-rate-limit';
import { loggerMiddleware } from './middlewares/logger.middleware';

config();

const app: Application = express();

// Rate limiting - Configuración para desarrollo
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Aumentado a 1000 requests para desarrollo (usar 100 en producción)
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many requests from this IP, please try again later.',
});

app.use(limiter);
app.use(loggerMiddleware);

// CORS configuration
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

const PORT = process.env.PORT || 3000;

// Initialize TypeORM Data Source
AppDataSource.initialize()
  .then(() => {
    console.log('Data Source has been initialized!');

    app.get('/', (req, res) => {
      res.send('Hello World!');
    });

    app.use('/api/auth', authRoutes); // Add auth routes
    app.use('/api/mesas', mesaRoutes); // Add mesa routes
    app.use('/api/reservas', reservaRoutes); // Add reserva routes
    app.use('/api/clientes', clienteRoutes); // Add cliente routes
    app.use('/api/reportes', reporteRoutes); // Add reporte routes
    app.use('/api/dashboard', dashboardRoutes); // Add dashboard routes

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error during Data Source initialization:', err);
  });
