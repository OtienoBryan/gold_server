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
exports.SlidersController = void 0;
const common_1 = require("@nestjs/common");
const sliders_service_1 = require("./sliders.service");
let SlidersController = class SlidersController {
    slidersService;
    constructor(slidersService) {
        this.slidersService = slidersService;
    }
    async getActiveSliders() {
        return this.slidersService.getActiveSliders();
    }
    async getAllSliders() {
        return this.slidersService.getAllSliders();
    }
    async createSlider(dto) {
        return this.slidersService.createSlider(dto);
    }
    async updateSlider(id, dto) {
        return this.slidersService.updateSlider(id, dto);
    }
    async deleteSlider(id) {
        return this.slidersService.deleteSlider(id);
    }
};
exports.SlidersController = SlidersController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SlidersController.prototype, "getActiveSliders", null);
__decorate([
    (0, common_1.Get)('all'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SlidersController.prototype, "getAllSliders", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SlidersController.prototype, "createSlider", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], SlidersController.prototype, "updateSlider", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], SlidersController.prototype, "deleteSlider", null);
exports.SlidersController = SlidersController = __decorate([
    (0, common_1.Controller)('api/sliders'),
    __metadata("design:paramtypes", [sliders_service_1.SlidersService])
], SlidersController);
//# sourceMappingURL=sliders.controller.js.map