import { AppDataSource } from '../config/data-source';
import { Usuario } from '../entities/Usuario';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { RegisterDto, LoginDto } from '../dto/auth.dto';

export class AuthService {
  private usuarioRepository = AppDataSource.getRepository(Usuario);

  async register(registerDto: RegisterDto): Promise<Usuario> {
    const { email, password, rol } = registerDto;

    const existingUser = await this.usuarioRepository.findOneBy({ email });
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = this.usuarioRepository.create({
      email,
      password: hashedPassword,
      rol,
    });

    await this.usuarioRepository.save(newUser);
    return newUser;
  }

  async login(loginDto: LoginDto): Promise<{ token: string; user: Usuario }> {
    const { email, password } = loginDto;

    const user = await this.usuarioRepository.findOneBy({ email });
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    const token = jwt.sign({ id: user.id, rol: user.rol }, process.env.JWT_SECRET as string, { expiresIn: '1h' });

    return { token, user };
  }
}
