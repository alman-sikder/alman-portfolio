import fs from "node:fs/promises";
import path from "node:path";
import type { PortfolioData } from "@/types/portfolio";

const DATA_PATH = path.join(process.cwd(), "data", "portfolio.json");

export function validatePortfolioData(input: unknown): {
  valid: boolean;
  error?: string;
  data?: PortfolioData;
} {
  if (!input || typeof input !== "object") {
    return { valid: false, error: "Portfolio payload must be a JSON object." };
  }

  const obj = input as Record<string, unknown>;
  const requiredKeys: (keyof PortfolioData)[] = [
    "hero",
    "chapters",
    "ventures",
    "publications",
    "honors",
    "education",
    "clubs",
    "references",
    "capabilities",
    "ledgerPages",
    "predictor",
  ];

  for (const key of requiredKeys) {
    if (!(key in obj) || obj[key] === undefined || obj[key] === null) {
      return { valid: false, error: `Missing required section: "${key}".` };
    }
  }

  const arrayKeys: (keyof PortfolioData)[] = [
    "chapters",
    "ventures",
    "publications",
    "honors",
    "education",
    "clubs",
    "references",
    "capabilities",
    "ledgerPages",
  ];

  for (const key of arrayKeys) {
    if (!Array.isArray(obj[key])) {
      return { valid: false, error: `Section "${key}" must be an array.` };
    }
  }

  const hero = obj.hero as Record<string, unknown>;
  if (typeof hero.name !== "string" || typeof hero.email !== "string") {
    return { valid: false, error: "Hero section must include name and email strings." };
  }

  return { valid: true, data: input as PortfolioData };
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const raw = await fs.readFile(DATA_PATH, "utf-8");
  const parsed = JSON.parse(raw) as PortfolioData;
  return parsed;
}

export async function savePortfolioDataLocal(data: PortfolioData): Promise<void> {
  const stamped: PortfolioData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(DATA_PATH, JSON.stringify(stamped, null, 2) + "\n", "utf-8");
}
