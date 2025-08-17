-- CreateTable
CREATE TABLE "public"."Imagen" (
    "idImagen" TEXT NOT NULL,
    "url" TEXT,
    "publicID" TEXT,
    "productId" TEXT,

    CONSTRAINT "Imagen_pkey" PRIMARY KEY ("idImagen")
);

-- CreateIndex
CREATE UNIQUE INDEX "Imagen_productId_key" ON "public"."Imagen"("productId");

-- AddForeignKey
ALTER TABLE "public"."Imagen" ADD CONSTRAINT "Imagen_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("idProduct") ON DELETE CASCADE ON UPDATE CASCADE;
