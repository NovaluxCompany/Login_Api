import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { RevokedToken, RevokedTokenDocument } from './schemas/revoked-token.schema';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    @InjectModel(RevokedToken.name) private revokedTokenModel: Model<RevokedTokenDocument>,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    
    if (!user) {
      return null;
    }

    const isPasswordValid = await this.usersService.validatePassword(password, user.password);
    
    if (!isPasswordValid) {
      return null;
    }

    const { password: _, ...result } = user.toObject();
    return result;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = { email: user.email, sub: user._id, roles: user.roles };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        roles: user.roles,
      },
    };
  }

  async register(registerDto: RegisterDto) {
    const userDoc = await this.usersService.create(registerDto);
    const user = userDoc.toObject();
    
    const payload = { email: user.email, sub: user._id, roles: user.roles };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        roles: user.roles,
      },
    };
  }

  async logout(token: string, userId: string) {
    try {
      // Decodificar el token para obtener la fecha de expiración
      const decoded = this.jwtService.decode(token) as any;
      
      if (!decoded || !decoded.exp) {
        throw new UnauthorizedException('Token inválido');
      }

      // Convertir la fecha de expiración de Unix timestamp a Date
      const expiresAt = new Date(decoded.exp * 1000);

      // Guardar el token en la blacklist
      await this.revokedTokenModel.create({
        token,
        userId,
        expiresAt,
      });

      return { message: 'Sesión cerrada exitosamente' };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('Error al cerrar sesión');
    }
  }

  async isTokenRevoked(token: string): Promise<boolean> {
    const revokedToken = await this.revokedTokenModel.findOne({ token }).exec();
    return !!revokedToken;
  }
}
