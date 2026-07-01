import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export class AuthService {
  static async login(username, password) {
    if (username === 'admin' && password === 'admin123') {
      const payload = {
        user: username,
        role: 'admin'
      };
      
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
      return { token };
    }
    
    throw { status: 401, message: 'Credenciales inválidas' };
  }
}
