import { type Merchant, type InsertMerchant, merchants } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getAllMerchants(): Promise<Merchant[]>;
  getMerchantById(id: string): Promise<Merchant | undefined>;
  createMerchant(merchant: InsertMerchant, riskScore: number, riskLevel: string): Promise<Merchant>;
  updateMerchantStatus(id: string, status: string): Promise<Merchant | undefined>;
}

export class DbStorage implements IStorage {
  async getAllMerchants(): Promise<Merchant[]> {
    const result = await db
      .select()
      .from(merchants)
      .orderBy(merchants.submittedAt);
    
    return result.map(merchant => ({
      ...merchant,
      submittedAt: merchant.submittedAt || new Date(),
    }));
  }

  async getMerchantById(id: string): Promise<Merchant | undefined> {
    const result = await db
      .select()
      .from(merchants)
      .where(eq(merchants.id, id))
      .limit(1);

    if (result.length === 0) {
      return undefined;
    }

    return {
      ...result[0],
      submittedAt: result[0].submittedAt || new Date(),
    };
  }

  async createMerchant(
    insertMerchant: InsertMerchant,
    riskScore: number,
    riskLevel: string
  ): Promise<Merchant> {
    const result = await db
      .insert(merchants)
      .values({
        ...insertMerchant,
        riskScore,
        riskLevel,
        status: "pending",
      })
      .returning();

    return {
      ...result[0],
      submittedAt: result[0].submittedAt || new Date(),
    };
  }

  async updateMerchantStatus(id: string, status: string): Promise<Merchant | undefined> {
    const result = await db
      .update(merchants)
      .set({ status })
      .where(eq(merchants.id, id))
      .returning();

    if (result.length === 0) {
      return undefined;
    }

    return {
      ...result[0],
      submittedAt: result[0].submittedAt || new Date(),
    };
  }
}

export const storage = new DbStorage();
