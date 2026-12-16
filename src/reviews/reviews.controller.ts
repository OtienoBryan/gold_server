import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import type { CreateReviewDto } from './reviews.service';

@Controller('api/products')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get(':id/reviews')
  async findForProduct(@Param('id', ParseIntPipe) id: number) {
    return this.reviewsService.findApprovedForProduct(id);
  }

  @Post(':id/reviews')
  async create(@Param('id', ParseIntPipe) id: number, @Body() body: CreateReviewDto) {
    const review = await this.reviewsService.create(id, body);
    return review ?? { success: true };
  }
}
