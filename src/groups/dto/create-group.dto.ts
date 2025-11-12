import { IsString, IsNumber } from 'class-validator';

export class CreateGroupDto {
  @IsString()
  name: string;

  @IsString()
  course: string;

  @IsNumber()
  teacherId: number;
}
