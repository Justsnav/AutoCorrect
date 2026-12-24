import "dotenv/config";

export const env = {
  port: Number(process.env.PORT ?? 5000),
  frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:5173",
  llmProvider: process.env.LLM_PROVIDER ?? "openrouter",
  llmModel: process.env.OPENROUTER_MODEL || process.env.GEMINI_MODEL || "not configured",
  llmReady: Boolean(process.env.OPENROUTER_API_KEY || process.env.GEMINI_API_KEY),
};

