import { createBrowserRouter, RouterProvider } from "react-router";
import { useSessionBootstrap } from "@/core/auth";
import { ROUTE_TREE } from "./routeTree";

const _router = createBrowserRouter(ROUTE_TREE);

export function AppRouter() {
  useSessionBootstrap();
  return <RouterProvider router={_router} />;
}
