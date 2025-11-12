import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentService {
  findAll() {
    throw new Error('Method not implemented.');
  }
  findOne(id: number) {
    throw new Error('Method not implemented.');
  }
  update(id: number, dto: UpdateStudentDto, filename: string) {
    throw new Error('Method not implemented.');
  }
  remove(id: number) {
    throw new Error('Method not implemented.');
  }
  constructor(private prisma: PrismaService) {}

  async create(data: CreateStudentDto, photo?: string) {
    const fullName = `${data.firstName} ${data.lastName || ''}`.trim();
    return this.prisma.student.create({
      data: { 
        ...data, 
        fullName, 
        imageUrl: photo || null 
      },
    });
  }
}
