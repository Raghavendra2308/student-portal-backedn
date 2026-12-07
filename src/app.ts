import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import routes from './routes';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

// 1. Security HTTP headers
app.use(helmet());

// 2. Gzip response compression (reduces payload size by ~70%)
app.use(compression());

// 3. Rate limiting (prevents API spam / brute-force)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  message: { success: false, message: 'Too many requests, please try again later.' },
});
app.use('/api', limiter);

app.use(cors());
app.use(express.json({ limit: '10kb' })); // Prevents oversized payload attacks

// Mount API v1 routes
app.use('/api/v1', routes);

// Centralized Error Handler
app.use(errorHandler);

export default app;
