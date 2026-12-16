import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Blog } from '../entities/blog.entity';

@Injectable()
export class BlogsService {
  constructor(
    @InjectRepository(Blog)
    private blogRepository: Repository<Blog>,
  ) {}

  async getPublishedBlogs(): Promise<Blog[]> {
    return this.blogRepository.find({
      where: { isPublished: true },
      order: { createdAt: 'DESC' },
    });
  }

  async getPublishedBlogById(id: number): Promise<Blog | null> {
    return this.blogRepository.findOne({
      where: { id, isPublished: true },
    });
  }

  async getPublishedBlogBySlug(slug: string): Promise<Blog | null> {
    return this.blogRepository.findOne({
      where: { slug, isPublished: true },
    });
  }
}
