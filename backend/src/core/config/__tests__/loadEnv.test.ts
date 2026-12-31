import { describe, expect, it } from "vitest";
import { loadEnv } from "../loadEnv";

const REAL_SECRETS = {
  NODE_ENV: "production",
  SESSION_SECRET: "a-real-secret-that-is-long-enough-for-production",
  DATABASE_URL: "postgresql://kissa:strong-password@database.internal:5432/kissa",
  SMTP_URL: "smtp://user:password@mail.example.com:587",
};

describe("loadEnv", () => {
  it("fills in safe defaults for development", () => {
    const env = loadEnv({});

    expect(env.NODE_ENV).toBe("development");
    expect(env.API_PORT).toBe(4000);
    expect(env.TRUST_PROXY).toBe(false);
  });

  it("refuses to start in production with development secrets", () => {
    expect(() => loadEnv({ NODE_ENV: "production" })).toThrow("SESSION_SECRET");
    expect(() => loadEnv({ ...REAL_SECRETS, SMTP_URL: undefined })).toThrow("SMTP_URL");
  });

  it("starts in production once every secret is real", () => {
    expect(loadEnv(REAL_SECRETS).NODE_ENV).toBe("production");
  });

  it("refuses a session secret that is too short", () => {
    expect(() => loadEnv({ SESSION_SECRET: "short" })).toThrow("SESSION_SECRET");
  });

  it("reads the owner's email in lower case", () => {
    expect(loadEnv({ SUPER_ADMIN_EMAIL: "Owner@Example.com" }).SUPER_ADMIN_EMAIL).toBe("owner@example.com");
  });

  it("asks for every S3 setting only when S3 is used", () => {
    expect(loadEnv({}).STORAGE_PROVIDER).toBe("local");
    expect(() => loadEnv({ STORAGE_PROVIDER: "s3", S3_REGION: "ap-south-1" })).toThrow("S3_BUCKET");
  });
});
