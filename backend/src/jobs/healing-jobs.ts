import { randomUUID } from "node:crypto";

export type JobStatus = "QUEUED" | "RUNNING" | "PASSED" | "PARTIAL" | "FAILED" | "ERROR";

type LogEntry = { ts: number; level: "info" | "warn" | "error"; message: string };
export type HealingJob = {
  id: string;
  status: JobStatus;
  repositoryUrl: string;
  teamName: string;
  leaderName: string;
  retryLimit: number;
  createdAt: number;
  logs: LogEntry[];
};

const jobs = new Map<string, HealingJob>();

export function createHealingJob(input: Omit<HealingJob, "id" | "status" | "createdAt" | "logs">) {
  const job: HealingJob = {
    ...input,
    id: randomUUID(),
    status: "QUEUED",
    createdAt: Date.now(),
    logs: [{ ts: Date.now(), level: "info", message: "Job queued — preparing healing workflow." }],
  };
  jobs.set(job.id, job);
  queueMicrotask(() => runStarterJob(job));
  return job;
}

function runStarterJob(job: HealingJob) {
  job.status = "RUNNING";
  job.logs.push({ ts: Date.now(), level: "info", message: "Foundation mode: job tracking is working." });
  job.logs.push({ ts: Date.now(), level: "info", message: "Next: GitHub validation, cloning, Docker tests, and LLM repair agents." });
  job.status = "PARTIAL";
}

export const getHealingJob = (id: string) => jobs.get(id);

