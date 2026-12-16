import { Repository } from 'typeorm';
import { DeliveryLocation } from '../entities/delivery-location.entity';
export declare class DeliveryLocationsService {
    private deliveryLocationRepository;
    constructor(deliveryLocationRepository: Repository<DeliveryLocation>);
    getDeliveryLocations(): Promise<DeliveryLocation[]>;
    getDeliveryLocationBySlug(slug: string): Promise<DeliveryLocation | null>;
}
export declare function slugify(name: string): string;
