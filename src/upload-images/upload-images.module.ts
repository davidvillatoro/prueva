import { Module } from '@nestjs/common';
import { UploadImagesService } from './upload-images.service';

import { CloudinaryProvider } from './cloudinary.provider';

@Module({

  providers: [UploadImagesService,CloudinaryProvider ],
  exports: [UploadImagesService]
})
export class UploadImagesModule {}
