import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { ApiServer } from "@/core/http";
import { buildServer } from "../buildServer";

const _SENDS_FILES_OR_REDIRECTS = ["/media/", "/artwork/", "/admin/upload-files", "/auth/google/"];

type Described = Readonly<{
  responses?: Record<string, { content?: { "application/json"?: { schema: { required?: string[] } } } }>;
}>;

describe("replies", () => {
  let server: ApiServer;

  beforeAll(async () => {
    server = await buildServer();
    await server.ready();
  });

  afterAll(() => server.close());

  it("every address answers in the one shared shape, or with nothing", () => {
    const described = Object.entries(server.swagger().paths ?? {})
      .filter(([address]) => !_SENDS_FILES_OR_REDIRECTS.some((beginning) => address.startsWith(beginning)))
      .flatMap(([address, methods]) =>
        Object.entries(methods as Record<string, Described>).map(([method, { responses = {} }]) => ({
          name: `${method.toUpperCase()} ${address}`,
          sendsNothing: "204" in responses,
          fields: (responses["200"] ?? responses["201"])?.content?.["application/json"]?.schema.required ?? [],
        })),
      );
    const outOfShape = described.filter(({ sendsNothing, fields }) => !sendsNothing && !fields.includes("data"));

    expect(described.length).toBeGreaterThan(40);
    expect(outOfShape.map(({ name }) => name)).toEqual([]);
  });
});
