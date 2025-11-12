import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateContactDto) {
    return this.prisma.contact.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        message: data.message,
        userId: data.userId || null,
      },
    });
  }

  async findAll() {
    return this.prisma.contact.findMany({ include: { user: true } });
  }

  async findOne(id: number) {
    return this.prisma.contact.findUnique({ where: { id } });
  }

  async remove(id: number) {
    return this.prisma.contact.delete({ where: { id } });
  }
}
