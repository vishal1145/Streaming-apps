import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { healthRoutes, requireRole, requireSignedIn } from "@/core/http";
import { adminRoutes } from "@/features/admins";
import { auditLogRoutes } from "@/features/audit-log";
import { authGoogleRoutes, authRoutes } from "@/features/auth";
import { catalogRoutes } from "@/features/catalog";
import { categoryRoutes } from "@/features/categories";
import { commentRoutes, moderationRoutes, titleCommentRoutes } from "@/features/comments";
import { historyRoutes } from "@/features/history";
import { homeRowRoutes } from "@/features/home-rows";
import { mediaRoutes, playbackRoutes } from "@/features/playback";
import { reportRoutes } from "@/features/reports";
import { settingsRoutes, siteRoutes } from "@/features/settings";
import { artworkRoutes, titleRoutes, videoRoutes } from "@/features/titles";
import { jobRoutes } from "@/features/transcoding";
import { uploadFileRoutes, uploadRoutes } from "@/features/uploads";
import { viewerRoutes } from "@/features/viewers";

const _OPEN_TO_EVERYONE = [
  healthRoutes,
  siteRoutes,
  authRoutes,
  authGoogleRoutes,
  catalogRoutes,
  titleCommentRoutes,
  playbackRoutes,
  mediaRoutes,
];

const _FOR_SIGNED_IN_VIEWERS = [historyRoutes, commentRoutes];

const _FOR_ADMINS = [
  titleRoutes,
  videoRoutes,
  artworkRoutes,
  categoryRoutes,
  homeRowRoutes,
  uploadRoutes,
  uploadFileRoutes,
  jobRoutes,
  moderationRoutes,
  viewerRoutes,
  reportRoutes,
  auditLogRoutes,
];

const _FOR_SUPER_ADMINS = [adminRoutes, settingsRoutes];

export const openRoutes: FastifyPluginAsyncZod = async function openRoutes(server) {
  for (const routes of _OPEN_TO_EVERYONE) await server.register(routes);
};

export const signedInRoutes: FastifyPluginAsyncZod = async function signedInRoutes(server) {
  server.addHook("onRequest", requireSignedIn);
  for (const routes of _FOR_SIGNED_IN_VIEWERS) await server.register(routes);
};

export const studioRoutes: FastifyPluginAsyncZod = async function studioRoutes(server) {
  server.addHook("onRequest", requireRole("ADMIN"));
  for (const routes of _FOR_ADMINS) await server.register(routes);
};

export const ownerRoutes: FastifyPluginAsyncZod = async function ownerRoutes(server) {
  server.addHook("onRequest", requireRole("SUPER_ADMIN"));
  for (const routes of _FOR_SUPER_ADMINS) await server.register(routes);
};
