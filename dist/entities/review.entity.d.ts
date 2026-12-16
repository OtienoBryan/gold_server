import { Product } from './product.entity';
export declare enum ReviewStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected"
}
export declare class Review {
    id: number;
    product: Product;
    productId: number;
    customerName: string;
    customerEmail: string;
    rating: number;
    title: string;
    comment: string;
    status: ReviewStatus;
    createdAt: Date;
    updatedAt: Date;
}
