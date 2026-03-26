import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ParentsService } from './parents.service';

@Controller('api/parents')
export class ParentsController {
  constructor(private service: ParentsService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

  @Get(':id')
  find(@Param('id') id: number) {
    return this.service.findOne(+id);
  }
}