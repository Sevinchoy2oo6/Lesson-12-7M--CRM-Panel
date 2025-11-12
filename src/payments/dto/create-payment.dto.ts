import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreatePaymentDto {
  @IsNumber()
  amount: number;

  @IsNumber()
  userId: number;

  @IsNumber()
  studentId: number;

  @IsNumber()
  groupId: number;

  @IsOptional()
  @IsString()
  description?: string;
}
