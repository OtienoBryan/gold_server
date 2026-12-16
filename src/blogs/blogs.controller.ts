import { Controller, Get, NotFoundException, Param, ParseIntPipe } from '@nestjs/common';
import { BlogsService } from './blogs.service';
import { Blog } from '../entities/blog.entity';

@Controller('api/blogs')
export class BlogsController {
  constructor(private readonly blogsService: BlogsService) {}

  @Get()
  async getPublishedBlogs(): Promise<Blog[]> {
    return this.blogsService.getPublishedBlogs();
  }

  @Get('slug/:slug')
  async getBlogBySlug(@Param('slug') slug: string): Promise<Blog> {
    const blog = await this.blogsService.getPublishedBlogBySlug(slug);
    if (!blog) {
      throw new NotFoundException('Blog post not found');
    }
    return blog;
  }

  @Get(':id')
  async getBlogById(@Param('id', ParseIntPipe) id: number): Promise<Blog> {
    const blog = await this.blogsService.getPublishedBlogById(id);
    if (!blog) {
      throw new NotFoundException('Blog post not found');
    }
    return blog;
  }
}
