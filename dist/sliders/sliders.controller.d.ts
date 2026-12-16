import { SlidersService } from './sliders.service';
import type { CreateSliderDto, UpdateSliderDto } from './sliders.service';
import { Slider } from '../entities/slider.entity';
export declare class SlidersController {
    private readonly slidersService;
    constructor(slidersService: SlidersService);
    getActiveSliders(): Promise<Slider[]>;
    getAllSliders(): Promise<Slider[]>;
    createSlider(dto: CreateSliderDto): Promise<Slider>;
    updateSlider(id: number, dto: UpdateSliderDto): Promise<Slider>;
    deleteSlider(id: number): Promise<{
        success: boolean;
    }>;
}
