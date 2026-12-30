const _NO_CONTENT = 204;

export const dynamic = "force-dynamic";

export function HEAD(): Response {
  return new Response(null, { status: _NO_CONTENT });
}
