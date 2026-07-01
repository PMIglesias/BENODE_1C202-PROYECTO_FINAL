import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const verifyToken = (req, res, next) => {
  const bearerHeader = req.headers['authorization'];

  if (!bearerHeader) {
    return next({ status: 403, message: 'Acceso denegado (403). No se proporcionó token de autenticación.' });
  }

  const token = bearerHeader.split(' ')[1];

  if (!token) {
    return next({ status: 401, message: 'Acceso denegado (401). Token con formato inválido.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return next({ status: 401, message: 'Token inválido o expirado (401).' });
  }
};
