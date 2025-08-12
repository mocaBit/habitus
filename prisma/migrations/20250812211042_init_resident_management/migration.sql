-- CreateEnum
CREATE TYPE "public"."UnitStatus" AS ENUM ('OCCUPIED', 'VACANT', 'FOR_RENT', 'FOR_SALE', 'UNDER_MAINTENANCE');

-- CreateEnum
CREATE TYPE "public"."DocumentType" AS ENUM ('ID_CARD', 'FOREIGNER_ID', 'PASSPORT', 'TAX_ID', 'FOREIGNER_DOCUMENT');

-- CreateEnum
CREATE TYPE "public"."UnitRelationship" AS ENUM ('OWNER', 'TENANT', 'FAMILY_MEMBER', 'DEPENDENT', 'VISITOR');

-- CreateTable
CREATE TABLE "public"."units" (
    "id" SERIAL NOT NULL,
    "tower_block" TEXT NOT NULL,
    "apartment_number" TEXT NOT NULL,
    "area" DECIMAL(65,30),
    "status" "public"."UnitStatus" NOT NULL DEFAULT 'OCCUPIED',
    "acquisition_date" TIMESTAMP(3),
    "parking_space_1" TEXT,
    "parking_space_2" TEXT,
    "storage_number" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "units_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."people" (
    "id" SERIAL NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "document_type" "public"."DocumentType" NOT NULL,
    "document_number" TEXT NOT NULL,
    "birth_date" TIMESTAMP(3),
    "mobile_phone" TEXT,
    "landline_phone" TEXT,
    "email" TEXT,
    "is_owner" BOOLEAN NOT NULL DEFAULT false,
    "is_resident" BOOLEAN NOT NULL DEFAULT false,
    "is_tenant" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "people_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."unit_residents" (
    "id" SERIAL NOT NULL,
    "unit_id" INTEGER NOT NULL,
    "person_id" INTEGER NOT NULL,
    "relationship" "public"."UnitRelationship" NOT NULL,
    "residency_start_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "residency_end_date" TIMESTAMP(3),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "unit_residents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "people_document_number_key" ON "public"."people"("document_number");

-- CreateIndex
CREATE UNIQUE INDEX "unit_residents_unit_id_person_id_is_active_key" ON "public"."unit_residents"("unit_id", "person_id", "is_active");

-- AddForeignKey
ALTER TABLE "public"."unit_residents" ADD CONSTRAINT "unit_residents_unit_id_fkey" FOREIGN KEY ("unit_id") REFERENCES "public"."units"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."unit_residents" ADD CONSTRAINT "unit_residents_person_id_fkey" FOREIGN KEY ("person_id") REFERENCES "public"."people"("id") ON DELETE CASCADE ON UPDATE CASCADE;
