import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateNotificationDto) {
    return this.prisma.notification.create({
      data: {
        title: data.title,
        message: data.message,
        senderId: data.senderId,
        receiverId: data.receiverId || null,
      },
    });
  }

  async findAll() {
    return this.prisma.notification.findMany({
      include: { sender: true, receiver: true },
    });
  }

  async findByUser(userId: number) {
    return this.prisma.notification.findMany({
      where: { receiverId: userId },
      include: { sender: true },
    });
  }

  async markAsRead(id: number) {
    return this.prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
  }

  async remove(id: number) {
    return this.prisma.notification.delete({ where: { id } });
  }
}
