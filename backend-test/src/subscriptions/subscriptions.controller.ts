import { Controller, Post, Get, Patch, Body, Param } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';

@Controller('api/subscriptions')
export class SubscriptionsController {
  constructor(private service: SubscriptionsService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

  @Get(':id')
  find(@Param('id') id: number) {
    return this.service.findOne(+id);
  }

  @Patch(':id/use')
  use(@Param('id') id: number) {
    return this.service.use(+id);
  }
}