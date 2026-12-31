import * as zod from "zod";

const _DEVELOPMENT_SESSION_SECRET = "development-only-session-secret-change-me";
const _DEVELOPMENT_DATABASE_URL = "postgresql://kissa:kissa@localhost:5432/kissa?schema=public";
const _SHORTEST_SESSION_SECRET = 32;
const _PLAIN_FOLDER_NAME = /^[\w-]+$/u;
const _NEEDED_FOR_S3 = ["S3_REGION", "S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY"] as const;

export const ENV_SCHEMA = zod
  .object({
    NODE_ENV: zod.enum(["development", "test", "production"]).default("development"),
    API_HOST: zod.string().min(1).default("0.0.0.0"),
    API_PORT: zod.coerce.number().int().positive().default(4000),
    API_PUBLIC_URL: zod.url().default("http://localhost:4000"),
    WEB_ORIGIN: zod.url().default("http://localhost:3000"),
    ADMIN_ORIGIN: zod.url().default("http://localhost:5173"),
    TRUST_PROXY: zod.stringbool().default(false),
    LOG_LEVEL: zod.enum(["fatal", "error", "warn", "info", "debug", "trace"]).default("info"),
    DATABASE_URL: zod.string().min(1).default(_DEVELOPMENT_DATABASE_URL),
    REDIS_URL: zod.string().min(1).default("redis://localhost:6379"),
    SESSION_SECRET: zod.string().min(_SHORTEST_SESSION_SECRET).default(_DEVELOPMENT_SESSION_SECRET),
    SESSION_DAYS: zod.coerce.number().int().positive().default(30),
    MEDIA_ROOT: zod.string().min(1).default("./data/media"),
    UPLOAD_ROOT: zod.string().min(1).default("./data/uploads"),
    KEPT_FILES_ROOT: zod.string().min(1).default("./data/kept"),
    KEPT_FILES_MEGABYTES: zod.coerce.number().int().min(0).default(2048),
    STORAGE_PROVIDER: zod.enum(["local", "s3"]).default("local"),
    S3_REGION: zod.string().min(1).optional(),
    S3_BUCKET: zod.string().min(1).optional(),
    S3_FOLDER: zod.string().regex(_PLAIN_FOLDER_NAME).default("kissa-originals"),
    S3_ACCESS_KEY_ID: zod.string().min(1).optional(),
    S3_SECRET_ACCESS_KEY: zod.string().min(1).optional(),
    FFMPEG_PATH: zod.string().min(1).default("ffmpeg"),
    FFPROBE_PATH: zod.string().min(1).default("ffprobe"),
    ENCODER_PRESET: zod.enum(["ultrafast", "veryfast", "fast", "medium", "slow"]).default("veryfast"),
    KEEP_FREE_DISK_PERCENT: zod.coerce.number().int().min(0).max(90).default(15),
    PLANNED_WATCH_HOURS: zod.coerce.number().int().positive().default(10_000),
    VIDEOS_AT_ONCE: zod.coerce.number().int().positive().default(1),
    MAIL_FROM: zod.string().min(1).default("Kissa Originals <no-reply@kissa.local>"),
    SMTP_URL: zod.string().min(1).optional(),
    SUPER_ADMIN_EMAIL: zod.email().toLowerCase().optional(),
    GOOGLE_CLIENT_ID: zod.string().min(1).optional(),
    GOOGLE_CLIENT_SECRET: zod.string().min(1).optional(),
  })
  .superRefine(function requireBothGoogleSettings(env, context) {
    const hasOnlyOne = (env.GOOGLE_CLIENT_ID === undefined) !== (env.GOOGLE_CLIENT_SECRET === undefined);
    if (hasOnlyOne) {
      context.addIssue({
        code: "custom",
        path: ["GOOGLE_CLIENT_ID"],
        message: "Set both Google settings, or neither.",
      });
    }
  })
  .superRefine(function requireEveryS3Setting(env, context) {
    if (env.STORAGE_PROVIDER !== "s3") return;
    for (const name of _NEEDED_FOR_S3) {
      if (env[name] === undefined) {
        context.addIssue({ code: "custom", path: [name], message: "Set this when STORAGE_PROVIDER is s3." });
      }
    }
  })
  .superRefine(function requireRealSecretsInProduction(env, context) {
    if (env.NODE_ENV !== "production") return;
    const missingInProduction = [
      { name: "SESSION_SECRET", isMissing: env.SESSION_SECRET === _DEVELOPMENT_SESSION_SECRET },
      { name: "DATABASE_URL", isMissing: env.DATABASE_URL === _DEVELOPMENT_DATABASE_URL },
      { name: "SMTP_URL", isMissing: env.SMTP_URL === undefined },
    ];
    for (const { name, isMissing } of missingInProduction) {
      if (isMissing) context.addIssue({ code: "custom", path: [name], message: "Set a real value in production." });
    }
  });
