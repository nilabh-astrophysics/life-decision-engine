CREATE TABLE "Decision" (
  "id" TEXT NOT NULL,
  "problem" TEXT NOT NULL,
  "result" JSONB NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "Decision_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Decision_createdAt_idx" ON "Decision"("createdAt");
