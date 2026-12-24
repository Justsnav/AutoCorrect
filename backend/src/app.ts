import cors from "cors";
import express from "express";
import { z } from "zod";
import { env } from "./config/env.js";
import { createHealingJob, getHealingJob } from "./jobs/healing-jobs.js";

const healingSchema = z.object({
  repositoryUrl: z.string().min(3, "Repository URL is required."),
  teamName: z.string().min(1, "Team name is required."),
  leaderName: z.string().min(1, "Leader name is required."),
  retryLimit: z.number().int().min(1).max(10).default(3),
  patToken: z.string().optional(),
});

export function createApp() {
  const app = express();
  app.use(cors({ origin: env.frontendUrl }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/health", (_req, res) => res.json({ status: "ok", service: "autocure-api" }));
  app.get("/health/llm", (_req, res) => res.json({ provider: env.llmProvider, model: env.llmModel, ready: env.llmReady }));

  app.post("/api/testing/generate", (req, res) => {
    const source = String(req.body?.source ?? "").trim();
    if (!source) return res.status(400).json({ error: "Provide a Swagger/OpenAPI URL or uploaded specification." });
    return res.status(202).json({
      message: "Foundation endpoint ready. OpenAPI parsing and LLM test generation are the next milestone.",
      source,
      testCases: [],
    });
  });

  app.post("/api/healing/jobs", (req, res) => {
    const parsed = healingSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid request." });
    const { patToken: _patToken, ...input } = parsed.data;
    const job = createHealingJob(input);
    return res.status(202).json({ jobId: job.id, status: job.status, message: "Healing job queued." });
  });

  app.get("/api/healing/jobs/:jobId", (req, res) => {
    const job = getHealingJob(req.params.jobId);
    if (!job) return res.status(404).json({ error: "Job not found." });
    return res.json({ ...job, logs: undefined });
  });

  app.get("/api/healing/jobs/:jobId/logs", (req, res) => {
    const job = getHealingJob(req.params.jobId);
    if (!job) return res.status(404).json({ error: "Job not found." });
    return res.json({ logs: job.logs });
  });

  return app;
}

