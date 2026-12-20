export declare enum ViewingStatus {
    PENDING = "pending",
    APPROVED = "approved",
    RESCHEDULED = "rescheduled",
    CANCELLED = "cancelled"
}
export declare class ViewingRequest {
    id: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    productId: number;
    productName: string;
    vehicleLink: string;
    preferredDate: string;
    preferredTime: string;
    notes: string;
    status: ViewingStatus;
    rescheduledDate: string;
    rescheduledTime: string;
    adminNote: string;
    createdAt: Date;
    updatedAt: Date;
}
