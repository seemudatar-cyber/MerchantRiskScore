import { type Merchant, type InsertMerchant } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllMerchants(): Promise<Merchant[]>;
  getMerchantById(id: string): Promise<Merchant | undefined>;
  createMerchant(merchant: InsertMerchant, riskScore: number, riskLevel: string): Promise<Merchant>;
  updateMerchantStatus(id: string, status: string): Promise<Merchant | undefined>;
}

export class MemStorage implements IStorage {
  private merchants: Map<string, Merchant>;

  constructor() {
    this.merchants = new Map();
  }

  async getAllMerchants(): Promise<Merchant[]> {
    return Array.from(this.merchants.values()).sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
  }

  async getMerchantById(id: string): Promise<Merchant | undefined> {
    return this.merchants.get(id);
  }

  async createMerchant(
    insertMerchant: InsertMerchant,
    riskScore: number,
    riskLevel: string
  ): Promise<Merchant> {
    const id = randomUUID();
    const merchant: Merchant = {
      ...insertMerchant,
      id,
      riskScore,
      riskLevel,
      status: "pending",
      submittedAt: new Date(),
    };
    this.merchants.set(id, merchant);
    return merchant;
  }

  async updateMerchantStatus(id: string, status: string): Promise<Merchant | undefined> {
    const merchant = this.merchants.get(id);
    if (!merchant) {
      return undefined;
    }
    const updatedMerchant: Merchant = {
      ...merchant,
      status,
    };
    this.merchants.set(id, updatedMerchant);
    return updatedMerchant;
  }
}

export const storage = new MemStorage();
