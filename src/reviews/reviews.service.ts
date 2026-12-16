import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review, ReviewStatus } from '../entities/review.entity';
import { Product } from '../entities/product.entity';

export interface CreateReviewDto {
  customerName: string;
  customerEmail?: string;
  rating: number;
  title?: string;
  comment: string;
  website?: string; // honeypot field - real users never fill this in
}

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private reviewRepository: Repository<Review>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async findApprovedForProduct(productId: number): Promise<Review[]> {
    return this.reviewRepository.find({
      where: { productId, status: ReviewStatus.APPROVED },
      order: { createdAt: 'DESC' },
      take: 200,
    });
  }

  async create(productId: number, dto: CreateReviewDto): Promise<Review | null> {
    // Honeypot: silently drop bot submissions without erroring, so bots can't tell it was rejected
    if (dto.website) {
      return null;
    }

    const product = await this.productRepository.findOne({ where: { id: productId, isActive: true } });
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const rating = Number(dto.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new BadRequestException('Rating must be a whole number between 1 and 5');
    }

    const customerName = (dto.customerName || '').trim();
    if (!customerName) {
      throw new BadRequestException('Name is required');
    }
    if (customerName.length > 100) {
      throw new BadRequestException('Name is too long');
    }

    const comment = (dto.comment || '').trim();
    if (!comment) {
      throw new BadRequestException('Review comment is required');
    }
    if (comment.length > 2000) {
      throw new BadRequestException('Review comment is too long');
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
      status: ReviewStatus.PENDING,
    });

    return this.reviewRepository.save(review);
  }
}
