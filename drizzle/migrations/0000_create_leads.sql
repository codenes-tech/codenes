CREATE TABLE "leads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"segment" text NOT NULL,
	"instagram" text,
	"message" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
