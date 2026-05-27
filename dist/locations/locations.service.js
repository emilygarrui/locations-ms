"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationsService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const location_entity_1 = require("./entities/location.entity");
let LocationsService = class LocationsService {
    locationModel;
    constructor(locationModel) {
        this.locationModel = locationModel;
    }
    create(createLocationDto) {
        return this.locationModel.create(createLocationDto);
    }
    findAll() {
        return this.locationModel.findAll();
    }
    findOne(id) {
        return this.locationModel.findByPk(id);
    }
    update(id, updateLocationDto) {
        return this.locationModel.update(updateLocationDto, {
            where: { id },
            returning: true,
        });
    }
    remove(id) {
        return this.locationModel.destroy({
            where: { id },
        });
    }
};
exports.LocationsService = LocationsService;
exports.LocationsService = LocationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(location_entity_1.Location)),
    __metadata("design:paramtypes", [Object])
], LocationsService);
//# sourceMappingURL=locations.service.js.map