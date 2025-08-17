import { Module } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { ProductosController } from './productos.controller';
import { UploadImagesModule } from 'src/upload-images/upload-images.module';


@Module({
  controllers: [ProductosController],
  providers: [ProductosService],
  imports: [UploadImagesModule ]
})
export class ProductosModule {}
