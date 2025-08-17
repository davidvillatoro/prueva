-- CreateTable
CREATE TABLE "public"."Product" (
    "idProduct" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "inStock" INTEGER DEFAULT 2,
    "fechaLanzamiento" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "genero" TEXT[] DEFAULT ARRAY['accion', 'fantacia']::TEXT[],

    CONSTRAINT "Product_pkey" PRIMARY KEY ("idProduct")
);
