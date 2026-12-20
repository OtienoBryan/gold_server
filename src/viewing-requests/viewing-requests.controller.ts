import { Controller, Post, Get, Param, Body, Put } from '@nestjs/common';
import { ViewingRequestsService } from './viewing-requests.service';
import type { CreateViewingRequestDto, UpdateViewingStatusDto } from './viewing-requests.service';

@Controller('api/viewing-requests')
export class ViewingRequestsController {
  constructor(private readonly service: ViewingRequestsService) {}

  @Post()
  create(@Body() dto: CreateViewingRequestDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Put(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateViewingStatusDto) {
    return this.service.updateStatus(parseInt(id), dto);
  }
}
