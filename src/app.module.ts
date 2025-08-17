import { Module } from '@nestjs/common';

import { ProductosModule } from './productos/productos.module';
import { ConfigModule } from '@nestjs/config';
import { UploadImagesModule } from './upload-images/upload-images.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot(),


    ProductosModule,


    UploadImagesModule,



    AuthModule

  ],
  
})
export class AppModule {}
