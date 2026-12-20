import { Repository } from 'typeorm';
import { ViewingRequest, ViewingStatus } from '../entities/viewing-request.entity';
import { ResendEmailService } from '../orders/resend-email.service';
export interface CreateViewingRequestDto {
    customerName: string;
    customerEmail?: string;
    customerPhone: string;
    productId: number;
    productName: string;
    vehicleLink?: string;
    preferredDate: string;
    preferredTime?: string;
    notes?: string;
}
export interface UpdateViewingStatusDto {
    status: ViewingStatus;
    rescheduledDate?: string;
    rescheduledTime?: string;
    adminNote?: string;
}
export declare class ViewingRequestsService {
    private readonly repo;
    private readonly emailService;
    private readonly logger;
    constructor(repo: Repository<ViewingRequest>, emailService: ResendEmailService);
    create(dto: CreateViewingRequestDto): Promise<ViewingRequest>;
    findAll(): Promise<ViewingRequest[]>;
    updateStatus(id: number, dto: UpdateViewingStatusDto): Promise<ViewingRequest>;
    private sendDealershipEmail;
    private sendClientEmail;
    private sendStatusEmail;
}
