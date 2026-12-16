import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnquiriesController } from './enquiries.controller';
import { EnquiriesService } from './enquiries.service';
import { Enquiry } from '../entities/enquiry.entity';
import { ResendEmailService } from '../orders/resend-email.service';

@Module({
  imports: [TypeOrmModule.forFeature([Enquiry])],
  controllers: [EnquiriesController],
  providers: [EnquiriesService, ResendEmailService],
  exports: [EnquiriesService],
})
export class EnquiriesModule {}
