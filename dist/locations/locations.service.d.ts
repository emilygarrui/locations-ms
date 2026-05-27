import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
export declare class LocationsService {
    private locationModel;
    constructor(locationModel: any);
    create(createLocationDto: CreateLocationDto): any;
    findAll(): any;
    findOne(id: number): any;
    update(id: number, updateLocationDto: UpdateLocationDto): any;
    remove(id: number): any;
}
