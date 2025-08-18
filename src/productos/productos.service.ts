import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PrismaClient } from 'generated/prisma';
import { PrismaProvideerService } from 'src/prisma_provideer/prisma_provideer.service';
import { UploadImagesService } from 'src/upload-images/upload-images.service';
import { url } from 'inspector';


@Injectable()
export class ProductosService extends PrismaClient implements OnModuleInit {

  constructor(
    private readonly uploadImagesService: UploadImagesService
  ) {
    super();
  }

  private readonly logger = new Logger('productoService')

  async onModuleInit() {
    await this.$connect();
  }



  async create(createProductoDto: CreateProductoDto, file: Express.Multer.File) {

    try {

      const product = await this.product.create({
        data: createProductoDto
      })

      const uploadedImage = await this.uploadImagesService.uploadFile(file);

      const image = await this.imagen.create({
        data: {
          productId: product.idProduct,
          url: uploadedImage.secure_url,
          publicID: uploadedImage.public_id,
        }
      })



      return {
        product,
        image
      }

    } catch (error) {

      this.ManejoDeExceptions(error)
    }

  }



  async findAll() {
    const productos = await this.product.findMany({
      include:{ 
        Imagen: true
      }
    });

    return productos
  }




  async findOne(id: string) {



    const produt = await this.product.findFirst({
      include: { Imagen: true },
      where: { idProduct: id },
    })

    if (!produt) throw new NotFoundException(`el Personaje con el id  #${id} no fue encontrado `)


    return {
      producto: produt
    }


  }



  async update(id: string, updateProductoDto: UpdateProductoDto) {

    await this.findOne(id)

    if (!updateProductoDto) {
      throw new NotFoundException(`no hay datos al actualizar`)
    }

    try {


      const actualiarProduct = await this.product.update({
        where: { idProduct: id },
        data: updateProductoDto
      })

      return {
        produto: actualiarProduct
      }

    } catch (error) {
      this.ManejoDeExceptions(error)

    }
  }



  async remove(id: string) {

    const {producto} = await this.findOne(id);

  
 


    await this.uploadImagesService.deleteImage(producto.Imagen?.publicID!);

    return await this.product.delete({
      where: { idProduct:id }
    }), {
      data: {

        message: 'Personaje eliminado'
      }
    }

  }



  private ManejoDeExceptions(error: any) {


    if (error.code === 'P2002') {

      throw new BadRequestException(`El Nombre del personaje ya existe en la BBDD`);
    }


    this.logger.error(error)
    throw new InternalServerErrorException('Unexpected error, check server logsss')
  }




}
