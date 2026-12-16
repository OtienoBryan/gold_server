"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeliveryLocationsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const delivery_locations_controller_1 = require("./delivery-locations.controller");
const delivery_locations_service_1 = require("./delivery-locations.service");
const delivery_location_entity_1 = require("../entities/delivery-location.entity");
let DeliveryLocationsModule = class DeliveryLocationsModule {
};
exports.DeliveryLocationsModule = DeliveryLocationsModule;
exports.DeliveryLocationsModule = DeliveryLocationsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([delivery_location_entity_1.DeliveryLocation])],
        controllers: [delivery_locations_controller_1.DeliveryLocationsController],
        providers: [delivery_locations_service_1.DeliveryLocationsService],
        exports: [delivery_locations_service_1.DeliveryLocationsService],
    })
], DeliveryLocationsModule);
//# sourceMappingURL=delivery-locations.module.js.map