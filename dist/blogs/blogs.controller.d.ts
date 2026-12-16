import { BlogsService } from './blogs.service';
import { Blog } from '../entities/blog.entity';
export declare class BlogsController {
    private readonly blogsService;
    constructor(blogsService: BlogsService);
    getPublishedBlogs(): Promise<Blog[]>;
    getBlogBySlug(slug: string): Promise<Blog>;
    getBlogById(id: number): Promise<Blog>;
}
