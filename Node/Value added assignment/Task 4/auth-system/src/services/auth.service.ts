import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { User, AuthResponse, TokenPayload } from '../types';
import { config } from '../config/config';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class AuthService {
  private users: User[] = [];

  register(email: string, password: string): AuthResponse {
    // Fix BUG 7: Validate email format
    if (!EMAIL_REGEX.test(email)) {
      return { success: false, error: 'Invalid email format' };
    }

    // Fix BUG 6: Prevent duplicate email registration
    if (this.users.find(u => u.email === email)) {
      return { success: false, error: 'User already exists' };
    }

    // Fix BUG 1: Hash password with bcrypt
    const passwordHash = bcrypt.hashSync(password, 10);

    const user: User = {
      id: uuidv4(),
      email,
      passwordHash,
      createdAt: new Date().toISOString()
    };

    this.users.push(user);

    const { passwordHash: _, ...safeUser } = user;
    return {
      success: true,
      user: safeUser
    };
  }

  login(email: string, password: string): AuthResponse {
    const user = this.users.find(u => u.email === email);

    if (!user) {
      return { success: false, error: 'Invalid credentials' };
    }

    // Fix BUG 3: Check bcrypt comparison result
    const isValid = bcrypt.compareSync(password, user.passwordHash);
    if (!isValid) {
      return { success: false, error: 'Invalid credentials' };
    }

    // Fix BUG 2 & BUG 4: Use config.jwtSecret and set expiresIn
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      config.jwtSecret,
      { expiresIn: config.jwtExpire as jwt.SignOptions['expiresIn'] }
    );

    // Fix BUG 5: Exclude passwordHash from response
    const { passwordHash: _, ...safeUser } = user;
    return {
      success: true,
      token,
      user: safeUser
    };
  }

  verifyToken(token: string): { valid: boolean; userId?: string } {
    try {
      // Fix BUG 8: Verify token signature & expiry with jwt.verify()
      const decoded = jwt.verify(token, config.jwtSecret) as TokenPayload;
      return { valid: true, userId: decoded.userId };
    } catch {
      return { valid: false };
    }
  }
}