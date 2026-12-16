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
exports.DeliveryLocationsService = void 0;
exports.slugify = slugify;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const delivery_location_entity_1 = require("../entities/delivery-location.entity");
let DeliveryLocationsService = class DeliveryLocationsService {
    deliveryLocationRepository;
    constructor(deliveryLocationRepository) {
        this.deliveryLocationRepository = deliveryLocationRepository;
    }
    async getDeliveryLocations() {
        return this.deliveryLocationRepository.find({
            order: { name: 'ASC' },
        });
    }
    async getDeliveryLocationBySlug(slug) {
        const locations = await this.getDeliveryLocations();
        return locations.find((location) => slugify(location.name) === slug) || null;
    }
};
exports.DeliveryLocationsService = DeliveryLocationsService;
exports.DeliveryLocationsService = DeliveryLocationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(delivery_location_entity_1.DeliveryLocation)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], DeliveryLocationsService);
function slugify(name) {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}
//# sourceMappingURL=delivery-locations.service.js.map