import { IsString, IsInt, IsOptional, IsBoolean } from 'class-validator';

export class CreateNotificationDto {
  @IsString()
  title: string;

  @IsString()
  message: string;

  @IsInt()
  senderId: number;

  @IsOptional()
  @IsInt()
  receiverId?: number;

  @IsOptional()
  @IsBoolean()
  isRead?: boolean;
}
