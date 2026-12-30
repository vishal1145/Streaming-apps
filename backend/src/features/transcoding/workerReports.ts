import { cpus, hostname } from "node:os";
import { queueConnection } from "@/core/queue";
import type { ProcessorTime, WorkerReport } from "./types/worker";

const _REPORT_PREFIX = "kissa:worker:";
const _FORGET_AFTER_SECONDS = 45;
const _FULL_PERCENT = 100;

export const WORKER_NAME = `${hostname()}-${process.pid}`;

let _lastReading = _readProcessorTime();

function _readProcessorTime(): ProcessorTime {
  const processors = cpus().map(({ times }) => ({
    idle: times.idle,
    total: times.idle + times.user + times.nice + times.sys + times.irq,
  }));
  return {
    idle: processors.reduce((sum, processor) => sum + processor.idle, 0),
    total: processors.reduce((sum, processor) => sum + processor.total, 0),
  };
}

function _busyPercentSinceLastReport(): number {
  const reading = _readProcessorTime();
  const passed = reading.total - _lastReading.total;
  const idleShare = passed === 0 ? 1 : (reading.idle - _lastReading.idle) / passed;
  _lastReading = reading;
  return Math.round((1 - idleShare) * _FULL_PERCENT);
}

export async function reportWorkerIsAlive(): Promise<void> {
  const busyPercent = _busyPercentSinceLastReport();
  await queueConnection.set(`${_REPORT_PREFIX}${WORKER_NAME}`, String(busyPercent), "EX", _FORGET_AFTER_SECONDS);
}

export async function readWorkerReports(): Promise<WorkerReport[]> {
  const keys = await queueConnection.keys(`${_REPORT_PREFIX}*`);
  if (keys.length === 0) return [];
  const percents = await queueConnection.mget(keys);
  return keys.map((key, position) => ({
    name: key.slice(_REPORT_PREFIX.length),
    busyPercent: Number(percents[position] ?? 0),
  }));
}
