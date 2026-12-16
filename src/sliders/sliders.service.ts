import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Slider } from '../entities/slider.entity';

export interface CreateSliderDto {
  imageUrl: string;
  title?: string;
  subtitle?: string;
  isActive?: boolean;
  order?: number;
}

export interface UpdateSliderDto {
  imageUrl?: string;
  title?: string;
  subtitle?: string;
  isActive?: boolean;
  order?: number;
}

@Injectable()
export class SlidersService {
  constructor(
    @InjectRepository(Slider)
    private sliderRepository: Repository<Slider>,
  ) {}

  async getActiveSliders(): Promise<Slider[]> {
    return this.sliderRepository.find({
      where: { isActive: true },
      order: { order: 'ASC', createdAt: 'ASC' },
    });
  }

  async getAllSliders(): Promise<Slider[]> {
    return this.sliderRepository.find({ order: { order: 'ASC', createdAt: 'ASC' } });
  }

  async createSlider(dto: CreateSliderDto): Promise<Slider> {
    const slider = this.sliderRepository.create(dto);
    return this.sliderRepository.save(slider);
  }

  async updateSlider(id: number, dto: UpdateSliderDto): Promise<Slider> {
    await this.sliderRepository.update(id, dto);
    return this.sliderRepository.findOne({ where: { id } }) as Promise<Slider>;
  }

  async deleteSlider(id: number): Promise<{ success: boolean }> {
    await this.sliderRepository.delete(id);
    return { success: true };
  }
}
