import { Controller, Get, Header } from '@nestjs/common';
import { AppService } from './app.service';
import { ProductsService } from './products/products.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly productsService: ProductsService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('api/sitemap-products.xml')
  @Header('Content-Type', 'application/xml; charset=utf-8')
  @Header('Cache-Control', 'public, max-age=3600, s-maxage=3600')
  async getProductsSitemap(): Promise<string> {
    const products = await this.productsService.findAll();
    const baseUrl = 'https://www.drinksavenue.com';
    const today = new Date().toISOString().split('T')[0];

    const urls = products
      .filter((p) => p.isActive)
      .map((p) => {
        const slug = `${slugify(p.name)}-${p.id}`;
        const lastmod = p.updatedAt
          ? new Date(p.updatedAt).toISOString().split('T')[0]
          : today;
        const primaryImage =
          p.image ||
          (Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : null);
        const imageTag = primaryImage
          ? `\n    <image:image><image:loc>${escapeXml(primaryImage)}</image:loc><image:title>${escapeXml(p.name)}</image:title></image:image>`
          : '';
        return `  <url>\n    <loc>${baseUrl}/product/${slug}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>${imageTag}\n  </url>`;
      })
      .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>`;
  }
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
