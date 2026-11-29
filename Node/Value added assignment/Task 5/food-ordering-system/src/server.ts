import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import menuRoutes from './routes/menuRoutes';
import orderRoutes from './routes/orderRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'Online Food Ordering Backend System';

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'OK', app: APP_NAME });
});

app.use('/menu', menuRoutes);
app.use('/orders', orderRoutes);

app.listen(PORT, () => {
  console.log(`${APP_NAME} is running on port ${PORT}`);
});