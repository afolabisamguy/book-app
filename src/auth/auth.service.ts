import { Injectable } from '@nestjs/common';
import { LoginUserInput } from './dto/login-user-input.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserInput } from 'src/users/dto/create-user.input';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (user && user.password === password) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(loginUserInput: LoginUserInput) {
    const user = await this.validateUser(
      loginUserInput.email,
      loginUserInput.password,
    );
    if (!user) {
      throw new Error('Invalid credentials');
    }

    return {
      accessToken: this.generateAccessToken(user),
      user: user,
    };
  }

  async signUp(createUserInput: CreateUserInput) {
    const user = await this.prisma.user.create({
      data: {
        email: createUserInput.email,
        password: createUserInput.password,
        firstName: createUserInput.firstName,
        lastName: createUserInput.lastName,
        username: createUserInput.username,
        bio: createUserInput.bio,
      },
    });
    return {
      accessToken: this.generateAccessToken(user),
      success: true,
      user: user,
    };
  }

  generateAccessToken(user: any) {
    const payload = {
      id: user.id,
      email: user.email,
      username: user.username,
    };
    return this.jwtService.sign(payload);
  }
}
