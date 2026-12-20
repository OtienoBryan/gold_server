import { ViewingRequestsService } from './viewing-requests.service';
import type { CreateViewingRequestDto, UpdateViewingStatusDto } from './viewing-requests.service';
export declare class ViewingRequestsController {
    private readonly service;
    constructor(service: ViewingRequestsService);
    create(dto: CreateViewingRequestDto): Promise<import("../entities/viewing-request.entity").ViewingRequest>;
    findAll(): Promise<import("../entities/viewing-request.entity").ViewingRequest[]>;
    updateStatus(id: string, dto: UpdateViewingStatusDto): Promise<import("../entities/viewing-request.entity").ViewingRequest>;
}
