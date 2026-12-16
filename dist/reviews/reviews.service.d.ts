import { Repository } from 'typeorm';
import { Review } from '../entities/review.entity';
import { Product } from '../entities/product.entity';
export interface CreateReviewDto {
    customerName: string;
    customerEmail?: string;
    rating: number;
    title?: string;
    comment: string;
    website?: string;
}
export declare class ReviewsService {
    private reviewRepository;
    private productRepository;
    constructor(reviewRepository: Repository<Review>, productRepository: Repository<Product>);
    findApprovedForProduct(productId: number): Promise<Review[]>;
    create(productId: number, dto: CreateReviewDto): Promise<Review | null>;
}
