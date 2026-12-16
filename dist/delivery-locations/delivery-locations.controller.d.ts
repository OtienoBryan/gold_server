import { DeliveryLocationsService } from './delivery-locations.service';
import { DeliveryLocation } from '../entities/delivery-location.entity';
export declare class DeliveryLocationsController {
    private readonly deliveryLocationsService;
    constructor(deliveryLocationsService: DeliveryLocationsService);
    getDeliveryLocations(): Promise<DeliveryLocation[]>;
    getDeliveryLocationBySlug(slug: string): Promise<DeliveryLocation>;
}
