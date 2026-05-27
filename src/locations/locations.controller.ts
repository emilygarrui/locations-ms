import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Controller()
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @MessagePattern({ cmd: 'create_location' })
  create(createLocationDto: CreateLocationDto) {
    return this.locationsService.create(createLocationDto);
  }

  @MessagePattern({ cmd: 'find_all_locations' })
  findAll() {
    return this.locationsService.findAll();
  }

  @MessagePattern({ cmd: 'find_location' })
  findOne(data: { id: number }) {
    return this.locationsService.findOne(data.id);
  }

  @MessagePattern({ cmd: 'update_location' })
  update(data: { id: number; updateLocationDto: UpdateLocationDto }) {
    return this.locationsService.update(data.id, data.updateLocationDto);
  }

  @MessagePattern({ cmd: 'remove_location' })
  remove(data: { id: number }) {
    return this.locationsService.remove(data.id);
  }
}
