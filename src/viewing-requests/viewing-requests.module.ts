import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ViewingRequestsController } from './viewing-requests.controller';
import { ViewingRequestsService } from './viewing-requests.service';
import { ViewingRequest } from '../entities/viewing-request.entity';
import { ResendEmailService } from '../orders/resend-email.service';

@Module({
  imports: [TypeOrmModule.forFeature([ViewingRequest])],
  controllers: [ViewingRequestsController],
  providers: [ViewingRequestsService, ResendEmailService],
})
export class ViewingRequestsModule {}
