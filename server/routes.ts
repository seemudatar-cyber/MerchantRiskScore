import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMerchantSchema } from "@shared/schema";
import { calculateRiskScore } from "./risk-scoring";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/merchants", async (req, res) => {
    try {
      const merchants = await storage.getAllMerchants();
      res.json(merchants);
    } catch (error) {
      console.error("Error fetching merchants:", error);
      res.status(500).json({ error: "Failed to fetch merchants" });
    }
  });

  app.get("/api/merchants/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const merchant = await storage.getMerchantById(id);
      
      if (!merchant) {
        return res.status(404).json({ error: "Merchant not found" });
      }
      
      res.json(merchant);
    } catch (error) {
      console.error("Error fetching merchant:", error);
      res.status(500).json({ error: "Failed to fetch merchant" });
    }
  });

  app.post("/api/merchants", async (req, res) => {
    try {
      const validationResult = insertMerchantSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const validationError = fromZodError(validationResult.error);
        return res.status(400).json({ error: validationError.message });
      }

      const merchantData = validationResult.data;
      const riskAssessment = calculateRiskScore(merchantData);

      const merchant = await storage.createMerchant(
        merchantData,
        riskAssessment.score,
        riskAssessment.level
      );

      res.status(201).json(merchant);
    } catch (error) {
      console.error("Error creating merchant:", error);
      res.status(500).json({ error: "Failed to create merchant" });
    }
  });

  app.patch("/api/merchants/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const statusSchema = z.object({
        status: z.enum(["pending", "approved", "rejected"]),
      });

      const validationResult = statusSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const validationError = fromZodError(validationResult.error);
        return res.status(400).json({ error: validationError.message });
      }

      const { status } = validationResult.data;
      const merchant = await storage.updateMerchantStatus(id, status);

      if (!merchant) {
        return res.status(404).json({ error: "Merchant not found" });
      }

      res.json(merchant);
    } catch (error) {
      console.error("Error updating merchant status:", error);
      res.status(500).json({ error: "Failed to update merchant status" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
