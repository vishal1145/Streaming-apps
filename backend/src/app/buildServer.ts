import { database } from "@/core/database";
import { addApiDescription, addErrorReplies, addSecurity, createServer } from "@/core/http";
import type { ApiServer } from "@/core/http";
import { queueConnection } from "@/core/queue";
import { prepareFolders } from "@/core/storage";
import { identifyCaller } from "@/features/auth";
import { openRoutes, ownerRoutes, signedInRoutes, studioRoutes } from "./routes";

export async function buildServer(): Promise<ApiServer> {
  await prepareFolders();
  const server = createServer();

  addErrorReplies(server);
  await addSecurity(server);
  await addApiDescription(server);
  server.addHook("onRequest", identifyCaller);

  await server.register(openRoutes);
  await server.register(signedInRoutes, { prefix: "/me" });
  await server.register(studioRoutes, { prefix: "/admin" });
  await server.register(ownerRoutes, { prefix: "/admin" });

  server.addHook("onClose", async function closeConnections() {
    queueConnection.disconnect();
    await database.$disconnect();
  });
  return server;
}
