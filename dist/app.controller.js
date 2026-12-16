"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const app_service_1 = require("./app.service");
const products_service_1 = require("./products/products.service");
let AppController = class AppController {
    appService;
    productsService;
    constructor(appService, productsService) {
        this.appService = appService;
        this.productsService = productsService;
    }
    getHello() {
        return this.appService.getHello();
    }
    async getProductsSitemap() {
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
            const primaryImage = p.image ||
                (Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : null);
            const imageTag = primaryImage
                ? `\n    <image:image><image:loc>${escapeXml(primaryImage)}</image:loc><image:title>${escapeXml(p.name)}</image:title></image:image>`
                : '';
            return `  <url>\n    <loc>${baseUrl}/product/${slug}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>${imageTag}\n  </url>`;
        })
            .join('\n');
        return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>`;
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], AppController.prototype, "getHello", null);
__decorate([
    (0, common_1.Get)('api/sitemap-products.xml'),
    (0, common_1.Header)('Content-Type', 'application/xml; charset=utf-8'),
    (0, common_1.Header)('Cache-Control', 'public, max-age=3600, s-maxage=3600'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getProductsSitemap", null);
exports.AppController = AppController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [app_service_1.AppService,
        products_service_1.ProductsService])
], AppController);
function slugify(name) {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}
function escapeXml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}
//# sourceMappingURL=app.controller.js.map