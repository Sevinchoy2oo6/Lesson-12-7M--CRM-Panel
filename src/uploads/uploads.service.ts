import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UploadFileDto } from './dto/upload-file.dto';
import { Upload, Prisma } from '@prisma/client';

@Injectable()
export class UploadsService {
  constructor(private prisma: PrismaService) {}

  async saveFile(filePath: string, dto: UploadFileDto): Promise<Upload> {
    return this.prisma.upload.create({
      data: { filePath, description: dto.description },
    });
  }

  async findAll(): Promise<Upload[]> {
    return this.prisma.upload.findMany();
  }

  async remove(id: number): Promise<Upload> {
    return this.prisma.upload.delete({ where: { id } });
  }
}
