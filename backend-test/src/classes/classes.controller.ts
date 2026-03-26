import { Controller, Post, Get, Param, Body, Query } from '@nestjs/common';
import { ClassesService } from './classes.service';

@Controller('api/classes')
export class ClassesController {
  constructor(private service: ClassesService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

  @Get()
  find(@Query('day') day: number) {
    return this.service.findByDay(+day);
  }

  @Post(':id/register')
  register(@Param('id') id: number, @Body() body) {
    return this.service.register(+id, body.student_id);
  }
}