import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppDataSource } from '../config/data-source';
import { Usuario } from '../entities/Usuario';

// Extend the Request type to include the user property
declare global {
  namespace Express {
    interface Request {
      user?: Usuario;
    }
  }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      throw new Error('Authentication failed: No token provided');
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
    const user = await AppDataSource.getRepository(Usuario).findOneBy({ id: decoded.id });

    if (!user) {
      throw new Error('Authentication failed: User not found');
    }

    req.user = user;
    next();
  } catch (error: any) {
    res.status(401).json({ message: error.message || 'Authentication failed' });
  }
};

export const authorizeRoles = (roles: Array<'admin' | 'empleado'>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(403).json({ message: 'Access denied: No user information' });
    }
    if (!roles.includes(req.user.rol)) {
      return res.status(403).json({ message: 'Access denied: Insufficient role' });
    }
    next();
  };
};
