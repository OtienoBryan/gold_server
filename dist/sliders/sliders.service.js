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
exports.SlidersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const slider_entity_1 = require("../entities/slider.entity");
let SlidersService = class SlidersService {
    sliderRepository;
    constructor(sliderRepository) {
        this.sliderRepository = sliderRepository;
    }
    async getActiveSliders() {
        return this.sliderRepository.find({
            where: { isActive: true },
            order: { order: 'ASC', createdAt: 'ASC' },
        });
    }
    async getAllSliders() {
        return this.sliderRepository.find({ order: { order: 'ASC', createdAt: 'ASC' } });
    }
    async createSlider(dto) {
        const slider = this.sliderRepository.create(dto);
        return this.sliderRepository.save(slider);
    }
    async updateSlider(id, dto) {
        await this.sliderRepository.update(id, dto);
        return this.sliderRepository.findOne({ where: { id } });
    }
    async deleteSlider(id) {
        await this.sliderRepository.delete(id);
        return { success: true };
    }
};
exports.SlidersService = SlidersService;
exports.SlidersService = SlidersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(slider_entity_1.Slider)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SlidersService);
//# sourceMappingURL=sliders.service.js.map