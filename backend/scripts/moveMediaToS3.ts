import { env } from "@/core/config";
import { artworkFolder, mediaStore, prepareFolders, resolveInside } from "@/core/storage";

if (env.STORAGE_PROVIDER !== "s3") {
  console.log("Set STORAGE_PROVIDER=s3 in backend/.env first.");
  process.exit(1);
}

await prepareFolders();
console.log("Copying the artwork and videos to S3. This can take a while.");
console.log(`Copied ${await mediaStore().publishFolder(artworkFolder())} artwork files.`);
console.log(`Copied ${await mediaStore().publishFolder(resolveInside(env.MEDIA_ROOT, "videos"))} video files.`);
console.log("Done. The files on this computer are still there. Delete them only after the videos play from S3.");
