import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const merchants = pgTable("merchants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  businessName: text("business_name").notNull(),
  industry: text("industry").notNull(),
  annualRevenue: decimal("annual_revenue", { precision: 15, scale: 2 }).notNull(),
  monthlyTransactionVolume: decimal("monthly_transaction_volume", { precision: 15, scale: 2 }).notNull(),
  country: text("country").notNull(),
  businessAge: integer("business_age").notNull(),
  contactEmail: text("contact_email").notNull(),
  contactPhone: text("contact_phone").notNull(),
  riskScore: integer("risk_score").notNull(),
  riskLevel: text("risk_level").notNull(),
  status: text("status").notNull().default("pending"),
  submittedAt: timestamp("submitted_at").notNull().defaultNow(),
});

export const insertMerchantSchema = createInsertSchema(merchants).omit({
  id: true,
  riskScore: true,
  riskLevel: true,
  status: true,
  submittedAt: true,
}).extend({
  businessName: z.string().min(2, "Business name must be at least 2 characters"),
  industry: z.string().min(1, "Industry is required"),
  annualRevenue: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Annual revenue must be a positive number"),
  monthlyTransactionVolume: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Monthly transaction volume must be a positive number"),
  country: z.string().min(2, "Country is required"),
  businessAge: z.coerce.number().min(0, "Business age must be at least 0").max(200, "Business age seems too high"),
  contactEmail: z.string().email("Invalid email address"),
  contactPhone: z.string().min(10, "Phone number must be at least 10 characters"),
});

export type InsertMerchant = z.infer<typeof insertMerchantSchema>;
export type Merchant = typeof merchants.$inferSelect;

export interface RiskFactors {
  industryRisk: number;
  revenueRisk: number;
  volumeRisk: number;
  ageRisk: number;
  geographicRisk: number;
}

export interface RiskAssessment {
  score: number;
  level: "low" | "medium" | "high";
  factors: RiskFactors;
}
