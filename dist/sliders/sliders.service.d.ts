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
export declare class SlidersService {
    private sliderRepository;
    constructor(sliderRepository: Repository<Slider>);
    getActiveSliders(): Promise<Slider[]>;
    getAllSliders(): Promise<Slider[]>;
    createSlider(dto: CreateSliderDto): Promise<Slider>;
    updateSlider(id: number, dto: UpdateSliderDto): Promise<Slider>;
    deleteSlider(id: number): Promise<{
        success: boolean;
    }>;
}
