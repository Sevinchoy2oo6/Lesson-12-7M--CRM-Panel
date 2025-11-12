import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';

@Injectable()
export class ReportsService {
  [x: string]: any;
  constructor(private prisma: PrismaService) {}

  async create(data: CreateReportDto) {
    return this.prisma.report.create({ data });
  }

  async findAll() {
    return this.prisma.report.findMany();
  }

  async update(id: number, dto: UpdateReportDto) {
    return this.prisma.report.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    return this.prisma.report.delete({ where: { id } });
  }
}
