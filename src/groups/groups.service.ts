import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';

@Injectable()
export class GroupsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateGroupDto) {
    return this.prisma.group.create({
      data: {
        name: data.name,
        course: data.course,
        teacher: { connect: { id: data.teacherId } },
      },
    });
  }

  async findAll() {
    return this.prisma.group.findMany({
      include: { teacher: true, students: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.group.findUnique({
      where: { id },
      include: { teacher: true, students: true },
    });
  }

  async update(id: number, dto: UpdateGroupDto) {
    return this.prisma.group.update({
      where: { id },
      data: dto,
      include: { teacher: true, students: true },
    });
  }

  async remove(id: number) {
    return this.prisma.group.delete({ where: { id } });
  }

  async addStudent(groupId: number, studentId: number) {
    return this.prisma.group.update({
      where: { id: groupId },
      data: {
        students: {
          connect: { id: studentId },
        },
      },
      include: { students: true },
    });
  }

  async removeStudent(groupId: number, studentId: number) {
    return this.prisma.group.update({
      where: { id: groupId },
      data: {
        students: {
          disconnect: { id: studentId },
        },
      },
      include: { students: true },
    });
  }
}
