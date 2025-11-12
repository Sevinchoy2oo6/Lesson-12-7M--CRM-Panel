import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { Prisma, User } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) { }

  //Fetch all users, exclude passwords
  async findAll(): Promise<Omit<User, 'password'>[]> {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return users.map(({ password, ...safe }) => safe);
  }


  //Fetch single user by id, exclude password
  async findById(id: number): Promise<Omit<User, 'password'>> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!user) throw new NotFoundException('User not found');
    const { password, ...safe } = user;
    return safe;
  }


  //Update user by id
  // Hash password if provided
  async update(
    id: number,
    data: Omit<Prisma.UserUpdateInput, 'id'>,
  ): Promise<Omit<User, 'password'>> {
    if (data.password) {
      data.password = await bcrypt.hash(data.password as string, 10);
    }
    const updated = await this.prisma.user.update({
      where: { id },
      data,
    });
    const { password, ...safe } = updated;
    return safe;
  }


  //Delete user by id
  async remove(id: number): Promise<Omit<User, 'password'>> {
    const deleted = await this.prisma.user.delete({
      where: { id },
    });
    const { password, ...safe } = deleted;
    return safe;
  }


  //Create new user (for admin)
  async create(data: Omit<Prisma.UserCreateInput, 'id'>): Promise<Omit<User, 'password'>> {
    if (data.password) {
      data.password = await bcrypt.hash(data.password as string, 10);
    }
    const created = await this.prisma.user.create({ data });
    const { password, ...safe } = created;
    return safe;
  }
}
