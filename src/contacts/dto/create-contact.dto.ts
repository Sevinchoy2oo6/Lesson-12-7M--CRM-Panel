import { IsString, IsOptional, IsEmail, IsInt } from 'class-validator';

export class CreateContactDto {
  @IsString()
  fullName: string;

  @IsEmail()
  email: string;

  @IsString()
  message: string;

  @IsOptional()
  @IsInt()
  userId?: number;
}
