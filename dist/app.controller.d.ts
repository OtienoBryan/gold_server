import { AppService } from './app.service';
import { ProductsService } from './products/products.service';
export declare class AppController {
    private readonly appService;
    private readonly productsService;
    constructor(appService: AppService, productsService: ProductsService);
    getHello(): string;
    getProductsSitemap(): Promise<string>;
}
