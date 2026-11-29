import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import authRouter from './routes/auth.routes';
import { errorHandler } from './middleware/error-handler';

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        'script-src-attr': ["'unsafe-inline'"]
      }
    }
  })
);
app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/auth', authRouter);
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.use(errorHandler);

export default app;