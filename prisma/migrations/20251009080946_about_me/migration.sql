-- CreateTable
CREATE TABLE "public"."AboutMe" (
    "id" SERIAL NOT NULL,
    "profile" JSONB NOT NULL DEFAULT '{}',
    "journey" JSONB NOT NULL DEFAULT '{}',
    "contactInfo" JSONB NOT NULL DEFAULT '{}',
    "skills" JSONB NOT NULL DEFAULT '{}',
    "services" JSONB NOT NULL DEFAULT '[]',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AboutMe_pkey" PRIMARY KEY ("id")
);
