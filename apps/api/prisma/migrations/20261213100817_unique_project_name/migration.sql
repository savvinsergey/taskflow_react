/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `Project` will be added. If there are existing duplicate values, this will fail.
  - Changed the type of `name` on the `Project` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
CREATE EXTENSION IF NOT EXISTS citext;

ALTER TABLE "Project"
ALTER COLUMN "name" TYPE CITEXT
USING "name"::citext;

CREATE UNIQUE INDEX "Project_name_key"
    ON "Project"("name");

ALTER TABLE "Project"
    ADD CONSTRAINT "Project_name_length_check"
        CHECK (char_length("name") BETWEEN 1 AND 100);
