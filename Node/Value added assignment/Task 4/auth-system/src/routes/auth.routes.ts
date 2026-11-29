import { Router, Request, Response } from 'express';
import { AuthService } from '../services/auth.service';

const router = Router();
const authService = new AuthService();

// POST /auth/register
router.post('/register', (req: Request, res: Response) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  const result = authService.register(email, password);
  res.status(result.success ? 201 : 400).json(result);
});

// POST /auth/login
router.post('/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  const result = authService.login(email, password);
  res.status(result.success ? 200 : 401).json(result);
});

// GET /auth/verify
router.get('/verify', (req: Request, res: Response) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const result = authService.verifyToken(token);
  res.json(result);
});

export default router;