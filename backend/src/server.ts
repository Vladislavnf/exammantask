import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import taskRoutes from './routes/tasks';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' })); // Збільшений ліміт для завантаження зображень у форматі Base64

// Мідлвар для динамічної штучної затримки з .env
app.use((req, res, next) => {
  const delay = Number(process.env.RESPONSE_DELAY) || 0;
  if (delay > 0) {
    setTimeout(next, delay);
  } else {
    next();
  }
});

// Маршрути
app.use('/api', taskRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Сервер запущено на порту ${PORT}`);
  console.log(`⏳ Штучна затримка відповідей: ${process.env.RESPONSE_DELAY || 0}мс`);
});