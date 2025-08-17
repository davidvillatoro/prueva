import { Transform } from "class-transformer";
import { IsArray, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString, Length, Matches } from "class-validator";
   
export class CreateProductoDto {

    @IsNotEmpty({ message: "el nombre es requerido" })
    @IsString({ message: 'El nombre debe ser un texto' })
    @Length(1, 30, { message: 'El nombre debe tener entre 1 y 30 caracteres' })
    @Matches(/^[a-zA-Z0-9\s]+$/, {
        message: 'El nombre solo puede contener letras, números y espacios',
    })
    @Transform(({ value }) => value.trim().toUpperCase())
    nombre: string;

    @IsNumber(
        { maxDecimalPlaces: 0 },
        { message: 'La cantidad disponible en inventario debe ser un número' },
    )
    @IsOptional()
    inStock: number;

    @IsDateString()
    @IsOptional()
    fechaLanzamiento?: Date;


    @IsString({ each: true, message: ' el genero debe ser un arreglo de strings' })
    @IsArray()
    @IsOptional()
    genero: string[];



}
