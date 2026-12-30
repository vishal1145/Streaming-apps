import { FileStore } from "@tus/file-store";
import { Server } from "@tus/server";
import { env } from "@/core/config";
import { describeError } from "@/core/error-handling";
import { uploadFolder } from "@/core/storage";
import * as uploadService from "./uploadService";

export const UPLOAD_FILES_PATH = "/admin/upload-files";

export const uploadReceiver = new Server({
  path: UPLOAD_FILES_PATH,
  datastore: new FileStore({ directory: uploadFolder() }),
  relativeLocation: true,
  allowedOrigins: [env.ADMIN_ORIGIN],
  allowedCredentials: true,
  disableTerminationForFinishedUploads: true,

  async namingFunction(_request, metadata) {
    const uploadId = metadata?.["uploadId"] ?? "";
    await uploadService.checkExpectedFile(uploadId);
    return uploadId;
  },

  async onUploadCreate(_request, upload) {
    await uploadService.checkExpectedFile(upload.id, upload.size);
  },

  async onUploadFinish(_request, upload) {
    await uploadService.finishUpload(upload.id);
  },

  onResponseError(_request, error) {
    if (!(error instanceof Error)) return undefined;
    const { statusCode, message } = describeError(error);
    return { status_code: statusCode, body: message };
  },
});
