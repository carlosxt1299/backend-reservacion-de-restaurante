import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { RegisterDto, LoginDto } from '../dto/auth.dto';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async register(req: Request, res: Response): Promise<Response> {
    try {
      const registerDto = plainToClass(RegisterDto, req.body);
      const errors = await validate(registerDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const newUser = await this.authService.register(registerDto);
      // Exclude password from the response
      const { password, ...userWithoutPassword } = newUser;
      return res.status(201).json(userWithoutPassword);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async login(req: Request, res: Response): Promise<Response> {
    try {
      const loginDto = plainToClass(LoginDto, req.body);
      const errors = await validate(loginDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const { token, user } = await this.authService.login(loginDto);
      // Exclude password from the response
      const { password, ...userWithoutPassword } = user;
      return res.status(200).json({ token, user: userWithoutPassword });
    } catch (error: any) {
      return res.status(401).json({ message: error.message });
    }
  }
}
