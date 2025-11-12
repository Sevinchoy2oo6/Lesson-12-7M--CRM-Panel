import { IsNumber, IsString, IsBoolean, IsDateString, IsOptional } from 'class-validator';

export class CreateAttendanceDto {
  @IsNumber()
  studentId: number;

  @IsNumber()
  groupId: number;

  @IsNumber()
  teacherId: number;

  @IsString()
  status: 'PRESENT' | 'ABSENT'; 

  @IsDateString()
  @IsOptional()
  date?: string;
}
