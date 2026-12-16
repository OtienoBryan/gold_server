import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeliveryLocation } from '../entities/delivery-location.entity';

@Injectable()
export class DeliveryLocationsService {
  constructor(
    @InjectRepository(DeliveryLocation)
    private deliveryLocationRepository: Repository<DeliveryLocation>,
  ) {}

  async getDeliveryLocations(): Promise<DeliveryLocation[]> {
    return this.deliveryLocationRepository.find({
      order: { name: 'ASC' },
    });
  }

  // Locations have no slug column; match against the slugified name.
  async getDeliveryLocationBySlug(slug: string): Promise<DeliveryLocation | null> {
    const locations = await this.getDeliveryLocations();
    return locations.find((location) => slugify(location.name) === slug) || null;
  }
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
