import { env } from "@/core/config";
import { runProgram } from "./runProgram";

export async function checkEncoder(): Promise<void> {
  await runProgram({ program: env.FFMPEG_PATH, programArguments: ["-version"] });
  await runProgram({ program: env.FFPROBE_PATH, programArguments: ["-version"] });
}
