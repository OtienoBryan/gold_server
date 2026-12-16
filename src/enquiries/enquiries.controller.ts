import { Controller, Post, Get, Param, Body, Put } from '@nestjs/common';
import { EnquiriesService } from './enquiries.service';
import type { CreateEnquiryDto } from './enquiries.service';

@Controller('api/enquiries')
export class EnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Post()
  async createEnquiry(@Body() dto: CreateEnquiryDto) {
    return this.enquiriesService.createEnquiry(dto);
  }

  @Get()
  async getAllEnquiries() {
    return this.enquiriesService.getAllEnquiries();
  }

  @Put(':id/status')
  async updateStatus(@Param('id') id: string, @Body() body: { status: string }) {
    return this.enquiriesService.updateStatus(parseInt(id), body.status);
  }
}
