import { stopOnSignal, stopOnUnexpectedFailure } from "@/core/error-handling";
import { startAll } from "./startAll";
import type { RunningPart } from "./types/running";

let _running: RunningPart | null = null;

stopOnUnexpectedFailure(async () => _running?.stopNow());
_running = await startAll();
stopOnSignal(_running.finish);
