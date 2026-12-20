import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { Category, Product, User, Cart, CartItem, Order, OrderItem, Rider, SubCategory, Brand, Blog, Review, DeliveryLocation } from '../entities';
import { ViewingRequest } from '../entities/viewing-request.entity';
import { Staff } from '../entities/staff.entity';
import { Slider } from '../entities/slider.entity';
import { Enquiry } from '../entities/enquiry.entity';

export const getDatabaseConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: configService.get<string>('DB_HOST'),
  port: configService.get<number>('DB_PORT'),
  username: configService.get<string>('DB_USERNAME'),
  password: configService.get<string>('DB_PASSWORD'),
  database: configService.get<string>('DB_DATABASE'),
  entities: [Category, Product, User, Cart, CartItem, Order, OrderItem, Rider, SubCategory, Brand, Staff, Blog, Review, DeliveryLocation, Slider, Enquiry, ViewingRequest],
  synchronize: false,
  logging: configService.get<string>('NODE_ENV') === 'development',
  migrations: [__dirname + '/../migrations/*{.ts,.js}'],
  migrationsRun: false,
});
