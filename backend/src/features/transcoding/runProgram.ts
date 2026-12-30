import { spawn } from "node:child_process";
import { encoderNotInstalled } from "./conversionErrors";
import type { ProgramRun } from "./types/worker";

const _KEPT_ERROR_LETTERS = 4000;

export function runProgram({ program, programArguments, workingFolder, onOutput }: ProgramRun): Promise<string> {
  return new Promise((resolve, reject) => {
    const running = spawn(program, programArguments, { cwd: workingFolder, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    let problem = "";

    running.stdout.setEncoding("utf8").on("data", (text: string) => {
      output += text;
      onOutput?.(text);
    });
    running.stderr.setEncoding("utf8").on("data", (text: string) => {
      problem = (problem + text).slice(-_KEPT_ERROR_LETTERS);
    });
    running.on("error", (error: NodeJS.ErrnoException) =>
      reject(error.code === "ENOENT" ? encoderNotInstalled(program) : error),
    );
    running.on("close", (exitCode) => (exitCode === 0 ? resolve(output) : reject(new Error(problem.trim()))));
  });
}
