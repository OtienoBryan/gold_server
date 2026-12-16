import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { Category } from '../entities/category.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async findAll(): Promise<Product[]> {
    return this.productRepository.find({
      relations: ['category', 'subcategory'],
      where: { isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Product | null> {
    return this.productRepository.findOne({
      where: { id, isActive: true },
      relations: ['category', 'subcategory'],
    });
  }

  async findByCategory(categoryId: number): Promise<Product[]> {
    return this.productRepository.find({
      where: { categoryId, isActive: true },
      relations: ['category', 'subcategory'],
      order: { createdAt: 'DESC' },
    });
  }

  async findFeatured(): Promise<Product[]> {
    return this.productRepository.find({
      where: { isFeatured: true, isActive: true },
      relations: ['category', 'subcategory'],
      order: { createdAt: 'DESC' },
    });
  }

  async findPopularWines(): Promise<Product[]> {
    return this.productRepository.find({
      where: { isPopularWine: true, isActive: true },
      relations: ['category', 'subcategory'],
      order: { createdAt: 'DESC' },
    });
  }

  async findNewArrivals(): Promise<Product[]> {
    return this.productRepository.find({
      where: { isNewArrival: true, isActive: true } as any,
      relations: ['category', 'subcategory'],
      order: { createdAt: 'DESC' },
    });
  }

  async getMakes(): Promise<string[]> {
    const rows = await this.productRepository
      .createQueryBuilder('product')
      .select('DISTINCT product.brand', 'brand')
      .where('product.isActive = :isActive', { isActive: true })
      .andWhere('product.brand IS NOT NULL')
      .andWhere("product.brand != ''")
      .orderBy('product.brand', 'ASC')
      .getRawMany();
    return rows.map((r: any) => r.brand).filter(Boolean);
  }

  async getModels(make?: string): Promise<string[]> {
    let qb = this.productRepository
      .createQueryBuilder('product')
      .select('DISTINCT product.name', 'name')
      .where('product.isActive = :isActive', { isActive: true });
    if (make) {
      qb = qb.andWhere('product.brand = :make', { make });
    }
    const rows = await qb.orderBy('product.name', 'ASC').getRawMany();
    return rows.map((r: any) => r.name).filter(Boolean);
  }

  async search(query: string): Promise<Product[]> {
    return this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.subcategory', 'subcategory')
      .where('product.isActive = :isActive', { isActive: true })
      .andWhere(
        '(product.name LIKE :query OR product.description LIKE :query OR product.brand LIKE :query)',
        { query: `%${query}%` },
      )
      .orderBy('product.createdAt', 'DESC')
      .getMany();
  }

  async getCategories(): Promise<Category[]> {
    return this.categoryRepository.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
  }

  async getCategoryById(id: number): Promise<Category | null> {
    return this.categoryRepository.findOne({
      where: { id, isActive: true },
    });
  }
}
