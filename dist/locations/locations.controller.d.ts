import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
export declare class LocationsController {
    private readonly locationsService;
    constructor(locationsService: LocationsService);
    create(createLocationDto: CreateLocationDto): any;
    findAll(): any;
    findOne(data: {
        id: number;
    }): any;
    update(data: {
        id: number;
        updateLocationDto: UpdateLocationDto;
    }): any;
    remove(data: {
        id: number;
    }): any;
}
