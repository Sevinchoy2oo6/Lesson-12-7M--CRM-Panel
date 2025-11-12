import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateReportDto {
  @IsString()
  month: string;

  @IsNumber()
  totalTeachers: number;

  @IsNumber()
  totalGroups: number;

  @IsNumber()
  totalStudents: number;

  @IsNumber()
  leftStudents: number;

  @IsOptional()
  @IsString()
  comment?: string;
}
