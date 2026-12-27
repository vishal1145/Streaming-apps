export interface ErrorReporter {
  readonly report: (error: unknown, whatFailed: string) => void;
}
