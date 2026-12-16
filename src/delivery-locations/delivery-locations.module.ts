import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeliveryLocationsController } from './delivery-locations.controller';
import { DeliveryLocationsService } from './delivery-locations.service';
import { DeliveryLocation } from '../entities/delivery-location.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeliveryLocation])],
  controllers: [DeliveryLocationsController],
  providers: [DeliveryLocationsService],
  exports: [DeliveryLocationsService],
})
export class DeliveryLocationsModule {}
