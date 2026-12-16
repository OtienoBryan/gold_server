import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { SlidersService } from './sliders.service';
import type { CreateSliderDto, UpdateSliderDto } from './sliders.service';
import { Slider } from '../entities/slider.entity';

@Controller('api/sliders')
export class SlidersController {
  constructor(private readonly slidersService: SlidersService) {}

  // Public endpoint — client fetches active sliders
  @Get()
  async getActiveSliders(): Promise<Slider[]> {
    return this.slidersService.getActiveSliders();
  }

  // Admin endpoints
  @Get('all')
  async getAllSliders(): Promise<Slider[]> {
    return this.slidersService.getAllSliders();
  }

  @Post()
  async createSlider(@Body() dto: CreateSliderDto): Promise<Slider> {
    return this.slidersService.createSlider(dto);
  }

  @Put(':id')
  async updateSlider(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSliderDto,
  ): Promise<Slider> {
    return this.slidersService.updateSlider(id, dto);
  }

  @Delete(':id')
  async deleteSlider(@Param('id', ParseIntPipe) id: number): Promise<{ success: boolean }> {
    return this.slidersService.deleteSlider(id);
  }
}
