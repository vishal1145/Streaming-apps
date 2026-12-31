import { randomUUID } from "node:crypto";
import { text } from "node:stream/consumers";
import { env } from "@/core/config";
import { mediaStore, openStoredFile, resolveInside } from "@/core/storage";
import { s3KeyOf } from "@/core/storage/s3Key";

const TEXT = "Kissa can store files here.";

function passed(isGood: boolean, what: string, howToFix: string): boolean {
  console.log(isGood ? `OK      ${what}` : `PROBLEM ${what}. ${howToFix}`);
  return isGood;
}

async function checkStorage(): Promise<boolean> {
  const folder = resolveInside(env.MEDIA_ROOT, `storage-check-${randomUUID()}`);
  const file = resolveInside(folder, "check.vtt");
  await mediaStore().saveFile(file, TEXT);
  console.log("OK      The backend can save files");

  const { contents } = await openStoredFile(file);
  const stranger = await fetch(`https://${env.S3_BUCKET}.s3.${env.S3_REGION}.amazonaws.com/${s3KeyOf(file)}`);
  const results = [
    passed((await text(contents)) === TEXT, "The backend can read files", "Check s3:GetObject."),
    passed(!stranger.ok, "The bucket is private", "Turn on Block all public access."),
  ];

  await mediaStore().removeFolder(folder);
  const isGone = await openStoredFile(file).then(
    () => false,
    () => true,
  );
  results.push(passed(isGone, "The backend can list and delete files", "Check s3:DeleteObject and s3:ListBucket."));
  return results.every(Boolean);
}

if (env.STORAGE_PROVIDER !== "s3") {
  console.log("STORAGE_PROVIDER is not s3 in backend/.env, so there is nothing to check.");
} else {
  try {
    const isReady = await checkStorage();
    console.log(isReady ? "S3 is ready." : "S3 is not ready yet. Fix the problems above.");
    process.exitCode = isReady ? 0 : 1;
  } catch (error) {
    console.error(`PROBLEM ${error instanceof Error ? `${error.name}: ${error.message}` : "S3 did not answer."}`);
    process.exitCode = 1;
  }
}
