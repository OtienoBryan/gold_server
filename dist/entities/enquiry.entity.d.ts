export declare enum EnquiryStatus {
    NEW = "new",
    CONTACTED = "contacted",
    CLOSED = "closed"
}
export declare class Enquiry {
    id: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    customerAddress: string;
    productId: number;
    productName: string;
    productPrice: number;
    productSku: string;
    vehicleLink: string;
    status: EnquiryStatus;
    createdAt: Date;
    updatedAt: Date;
}
