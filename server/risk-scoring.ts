import { type InsertMerchant, type RiskAssessment, type RiskFactors } from "@shared/schema";

const HIGH_RISK_INDUSTRIES = [
  "Cryptocurrency",
  "Gaming",
  "Travel & Hospitality",
  "Financial Services",
];

const MEDIUM_RISK_INDUSTRIES = [
  "E-commerce",
  "Entertainment",
  "Real Estate",
];

const HIGH_RISK_COUNTRIES = [
  "Other",
];

const MEDIUM_RISK_COUNTRIES = [
  "United States",
  "Canada",
];

export function calculateRiskScore(merchant: InsertMerchant): RiskAssessment {
  const factors: RiskFactors = {
    industryRisk: calculateIndustryRisk(merchant.industry),
    revenueRisk: calculateRevenueRisk(Number(merchant.annualRevenue)),
    volumeRisk: calculateVolumeRisk(Number(merchant.monthlyTransactionVolume)),
    ageRisk: calculateAgeRisk(merchant.businessAge),
    geographicRisk: calculateGeographicRisk(merchant.country),
  };

  const score = Math.round(
    factors.industryRisk * 0.30 +
    factors.volumeRisk * 0.25 +
    factors.ageRisk * 0.20 +
    factors.geographicRisk * 0.15 +
    factors.revenueRisk * 0.10
  );

  const level = determineRiskLevel(score);

  return {
    score,
    level,
    factors,
  };
}

function calculateIndustryRisk(industry: string): number {
  if (HIGH_RISK_INDUSTRIES.includes(industry)) {
    return 75;
  } else if (MEDIUM_RISK_INDUSTRIES.includes(industry)) {
    return 50;
  } else {
    return 25;
  }
}

function calculateRevenueRisk(revenue: number): number {
  if (revenue < 100000) {
    return 70;
  } else if (revenue < 500000) {
    return 50;
  } else if (revenue < 1000000) {
    return 30;
  } else {
    return 15;
  }
}

function calculateVolumeRisk(volume: number): number {
  if (volume > 1000000) {
    return 70;
  } else if (volume > 500000) {
    return 50;
  } else if (volume > 100000) {
    return 35;
  } else {
    return 20;
  }
}

function calculateAgeRisk(age: number): number {
  if (age === 0) {
    return 80;
  } else if (age < 1) {
    return 65;
  } else if (age < 3) {
    return 45;
  } else if (age < 5) {
    return 30;
  } else {
    return 15;
  }
}

function calculateGeographicRisk(country: string): number {
  if (HIGH_RISK_COUNTRIES.includes(country)) {
    return 75;
  } else if (MEDIUM_RISK_COUNTRIES.includes(country)) {
    return 40;
  } else {
    return 20;
  }
}

function determineRiskLevel(score: number): "low" | "medium" | "high" {
  if (score >= 60) {
    return "high";
  } else if (score >= 35) {
    return "medium";
  } else {
    return "low";
  }
}
