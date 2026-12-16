import { EnquiriesService } from './enquiries.service';
import type { CreateEnquiryDto } from './enquiries.service';
export declare class EnquiriesController {
    private readonly enquiriesService;
    constructor(enquiriesService: EnquiriesService);
    createEnquiry(dto: CreateEnquiryDto): Promise<import("../entities/enquiry.entity").Enquiry>;
    getAllEnquiries(): Promise<import("../entities/enquiry.entity").Enquiry[]>;
    updateStatus(id: string, body: {
        status: string;
    }): Promise<import("../entities/enquiry.entity").Enquiry>;
}
