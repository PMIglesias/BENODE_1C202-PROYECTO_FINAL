import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

import authRoutes from './src/routes/auth.routes.js';
import productRoutes from './src/routes/products.routes.js';
import errorMiddleware from './src/middlewares/error.middleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/api/products', productRoutes);

app.use((req, res, next) => next({ status: 404, message: 'Ruta no encontrada (404).' }));

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
