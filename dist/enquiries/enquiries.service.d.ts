import { Repository } from 'typeorm';
import { Enquiry } from '../entities/enquiry.entity';
import { ResendEmailService } from '../orders/resend-email.service';
export interface CreateEnquiryDto {
    customerName: string;
    customerEmail?: string;
    customerPhone: string;
    customerAddress?: string;
    productId: number;
    productName: string;
    productPrice: number;
    productSku?: string;
    vehicleLink?: string;
}
export declare class EnquiriesService {
    private readonly enquiryRepository;
    private readonly emailService;
    private readonly logger;
    constructor(enquiryRepository: Repository<Enquiry>, emailService: ResendEmailService);
    createEnquiry(dto: CreateEnquiryDto): Promise<Enquiry>;
    getAllEnquiries(): Promise<Enquiry[]>;
    updateStatus(id: number, status: string): Promise<Enquiry>;
    private sendDealershipEmail;
    private sendClientEmail;
}
