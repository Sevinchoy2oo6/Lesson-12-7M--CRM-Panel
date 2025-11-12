import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateAttendanceDto) {
    return this.prisma.attendance.create({
      data: {
        studentId: data.studentId,
        groupId: data.groupId,
        teacherId: data.teacherId,
        status: data.status,
        date: data.date ? new Date(data.date) : new Date(),
      },
    });
  }

  async findByGroup(groupId: number, date?: string) {
    return this.prisma.attendance.findMany({
      where: {
        groupId,
        ...(date ? { date: new Date(date) } : {}),
      },
      include: { student: true },
    });
  }

  async reportByGroup(groupId: number) {
    return this.prisma.attendance.groupBy({
      by: ['status'],
      where: { groupId },
      _count: { _all: true },
    });
  }
}
