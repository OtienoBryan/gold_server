import { Repository } from 'typeorm';
import { Blog } from '../entities/blog.entity';
export declare class BlogsService {
    private blogRepository;
    constructor(blogRepository: Repository<Blog>);
    getPublishedBlogs(): Promise<Blog[]>;
    getPublishedBlogById(id: number): Promise<Blog | null>;
    getPublishedBlogBySlug(slug: string): Promise<Blog | null>;
}
