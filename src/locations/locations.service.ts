import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Location } from './entities/location.entity';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Injectable()
export class LocationsService {
  constructor(@InjectModel(Location) private locationModel) {}

  create(createLocationDto: CreateLocationDto) {
    return this.locationModel.create(createLocationDto);
  }

  findAll() {
    return this.locationModel.findAll();
  }

  findOne(id: number) {
    return this.locationModel.findByPk(id);
  }

  update(id: number, updateLocationDto: UpdateLocationDto) {
    return this.locationModel.update(updateLocationDto, {
      where: { id },
      returning: true,
    });
  }

  remove(id: number) {
    return this.locationModel.destroy({
      where: { id },
    });
  }
}
