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
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const review_entity_1 = require("../entities/review.entity");
const product_entity_1 = require("../entities/product.entity");
let ReviewsService = class ReviewsService {
    reviewRepository;
    productRepository;
    constructor(reviewRepository, productRepository) {
        this.reviewRepository = reviewRepository;
        this.productRepository = productRepository;
    }
    async findApprovedForProduct(productId) {
        return this.reviewRepository.find({
            where: { productId, status: review_entity_1.ReviewStatus.APPROVED },
            order: { createdAt: 'DESC' },
            take: 200,
        });
    }
    async create(productId, dto) {
        if (dto.website) {
            return null;
        }
        const product = await this.productRepository.findOne({ where: { id: productId, isActive: true } });
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        const rating = Number(dto.rating);
        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            throw new common_1.BadRequestException('Rating must be a whole number between 1 and 5');
        }
        const customerName = (dto.customerName || '').trim();
        if (!customerName) {
            throw new common_1.BadRequestException('Name is required');
        }
        if (customerName.length > 100) {
            throw new common_1.BadRequestException('Name is too long');
        }
        const comment = (dto.comment || '').trim();
        if (!comment) {
            throw new common_1.BadRequestException('Review comment is required');
        }
        if (comment.length > 2000) {
            throw new common_1.BadRequestException('Review comment is too long');
        }
        const title = dto.title?.trim().slice(0, 150) || undefined;
        const customerEmail = dto.customerEmail?.trim().slice(0, 255) || undefined;
        const review = this.reviewRepository.create({
            productId,
            customerName,
            customerEmail,
            rating,
            title,
            comment,
            status: review_entity_1.ReviewStatus.PENDING,
        });
        return this.reviewRepository.save(review);
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __param(1, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map