export type WorkerReport = Readonly<{ name: string; busyPercent: number }>;

export type ProcessorTime = Readonly<{ idle: number; total: number }>;

export type ProgramRun = Readonly<{
  program: string;
  programArguments: readonly string[];
  workingFolder?: string;
  onOutput?: (text: string) => void;
}>;
