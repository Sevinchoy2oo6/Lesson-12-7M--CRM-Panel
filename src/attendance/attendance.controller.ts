import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  create(@Body() dto: CreateAttendanceDto) {
    return this.attendanceService.create(dto);
  }

  @Get(':groupId')
  findByGroup(@Param('groupId') id: string, @Query('date') date?: string) {
    return this.attendanceService.findByGroup(+id, date);
  }

  @Get(':groupId/report')
  report(@Param('groupId') id: string) {
    return this.attendanceService.reportByGroup(+id);
  }
}
