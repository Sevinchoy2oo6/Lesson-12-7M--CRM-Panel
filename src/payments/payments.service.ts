import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreatePaymentDto) {
    return this.prisma.payment.create({ data });
  }

  async findAll() {
    return this.prisma.payment.findMany();
  }

  async findByMonth(month: string) {
    const start = new Date(`${month}-01`);
    const end = new Date(`${month}-31`);
    return this.prisma.payment.findMany({
      where: {
        date: { gte: start, lte: end },
      },
    });
  }

  async update(id: number, dto: UpdatePaymentDto) {
    return this.prisma.payment.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    return this.prisma.payment.delete({ where: { id } });
  }
}
