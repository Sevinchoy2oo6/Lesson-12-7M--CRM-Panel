import { Injectable, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from '@prisma/client';


@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwtService: JwtService) {}

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) return null;

    const matched = await bcrypt.compare(password, user.password);
    if (!matched) return null;

    const { password: _, ...safe } = user;
    return safe;
  }

  async login(user: { id: number; email: string; role: Role }) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return { accessToken: this.jwtService.sign(payload) };
  }

  async register(data: { email: string; password: string; fullName?: string }) {
    const existing = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (existing) throw new BadRequestException('Email already registered');

    const hashed = await bcrypt.hash(data.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        password: hashed,
        fullName: data.fullName || '',
        role: Role.STUDENT,
      },
      select: { id: true, email: true, fullName: true, role: true, createdAt: true },
    });
    return user;
  }

  async createUserByAdmin(data: { email: string; password: string; fullName?: string; role?: Role }) {
    const existing = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (existing) throw new BadRequestException('Email already registered');

    const hashed = await bcrypt.hash(data.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        password: hashed,
        fullName: data.fullName || '',
        role: data.role || Role.TEACHER,
      },
      select: { id: true, email: true, fullName: true, role: true, createdAt: true },
    });
    return user;
  }

  async getUserById(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }
}
