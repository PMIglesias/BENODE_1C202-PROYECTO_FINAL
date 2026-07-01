import { AuthService } from '../services/auth.service.js';

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Debes proporcionar username y password.' });
    }

    const result = await AuthService.login(username, password);
    res.json({ message: 'Autenticación exitosa', token: result.token });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};
