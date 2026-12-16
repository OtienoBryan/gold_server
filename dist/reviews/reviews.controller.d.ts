import { ReviewsService } from './reviews.service';
import type { CreateReviewDto } from './reviews.service';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    findForProduct(id: number): Promise<import("../entities").Review[]>;
    create(id: number, body: CreateReviewDto): Promise<import("../entities").Review | {
        success: boolean;
    }>;
}
