import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('api/students')
export class StudentsController {
  constructor(private service: StudentsService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

  @Get(':id')
  find(@Param('id') id: number) {
    return this.service.findOne(+id);
  }
}