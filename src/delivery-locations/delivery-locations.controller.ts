import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { DeliveryLocationsService } from './delivery-locations.service';
import { DeliveryLocation } from '../entities/delivery-location.entity';

@Controller('api/delivery-locations')
export class DeliveryLocationsController {
  constructor(private readonly deliveryLocationsService: DeliveryLocationsService) {}

  @Get()
  async getDeliveryLocations(): Promise<DeliveryLocation[]> {
    return this.deliveryLocationsService.getDeliveryLocations();
  }

  @Get(':slug')
  async getDeliveryLocationBySlug(@Param('slug') slug: string): Promise<DeliveryLocation> {
    const location = await this.deliveryLocationsService.getDeliveryLocationBySlug(slug);
    if (!location) {
      throw new NotFoundException('Delivery location not found');
    }
    return location;
  }
}
