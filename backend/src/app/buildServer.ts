import { database } from "@/core/database";
import { addApiDescription, addErrorReplies, addSecurity, createServer, healthRoutes } from "@/core/http";
import type { ApiServer } from "@/core/http";
import { authGoogleRoutes, authRoutes, identifyCaller } from "@/features/auth";

export async function buildServer(): Promise<ApiServer> {
  const server = createServer();

  addErrorReplies(server);
  await addSecurity(server);
  await addApiDescription(server);
  server.addHook("onRequest", identifyCaller);

  await server.register(healthRoutes);
  await server.register(authRoutes);
  await server.register(authGoogleRoutes);

  server.addHook("onClose", () => database.$disconnect());
  return server;
}
