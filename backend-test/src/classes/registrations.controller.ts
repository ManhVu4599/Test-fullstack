import { Controller, Delete, Param } from '@nestjs/common';
import { ClassesService } from './classes.service';

@Controller('api/registrations')
export class RegistrationsController {
  constructor(private service: ClassesService) {}

  @Delete(':id')
  cancel(@Param('id') id: number) {
    return this.service.cancel(+id);
  }
}