import { database } from "@/core/database";
import { addMissingHoverClips, addMissingSeekFrames } from "@/features/transcoding";

console.log(`Made seek frames for ${await addMissingSeekFrames()} videos.`);
console.log(`Made hover clips for ${await addMissingHoverClips()} videos.`);
await database.$disconnect();
process.exit(0);
