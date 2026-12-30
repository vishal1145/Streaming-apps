import type { paths } from "@/contract/api";

export type Method = "get" | "post" | "put" | "patch" | "delete";

export type AddressOf<Verb extends Method> = {
  [Address in keyof paths]: paths[Address][Verb] extends object ? Address : never;
}[keyof paths];

type _Operation<Address extends keyof paths, Verb extends Method> = NonNullable<paths[Address][Verb]>;

type _Json<Body> = Readonly<{ content: { "application/json": Body } }>;

type _SuccessReply<Operation> = Operation extends { responses: { 200: _Json<infer Reply> } }
  ? Reply
  : Operation extends { responses: { 201: _Json<infer Reply> } }
    ? Reply
    : { data: void };

export type DataOf<Address extends keyof paths, Verb extends Method = "get"> =
  _SuccessReply<_Operation<Address, Verb>> extends { data: infer Data } ? Data : never;

export type PageOf<Address extends keyof paths> = _SuccessReply<_Operation<Address, "get">>;

type _PathPart<Operation> = Operation extends { parameters: { path: infer Path } } ? { path: Path } : { path?: never };

type _QueryPart<Operation> = Operation extends { parameters: { query: infer Query } }
  ? { query: Query }
  : Operation extends { parameters: { query?: infer Query } }
    ? { query?: Query }
    : { query?: never };

type _BodyPart<Operation> = Operation extends { requestBody: _Json<infer Body> } ? { body: Body } : { body?: never };

type _FilePart = { file?: Readonly<{ content: Blob | string; type: string }> };

type _RequestParts<Operation> = Readonly<
  _PathPart<Operation> & _QueryPart<Operation> & _BodyPart<Operation> & _FilePart
>;

type _AskedFor<Parts> = Record<string, never> extends Parts ? [parts?: Parts] : [parts: Parts];

export type RequestOf<Address extends keyof paths, Verb extends Method> = _AskedFor<
  _RequestParts<_Operation<Address, Verb>>
>;

export type BodyOf<Address extends keyof paths, Verb extends Method> =
  _Operation<Address, Verb> extends { requestBody: _Json<infer Body> } ? Body : never;

export type AnyRequest = Readonly<{
  path?: Readonly<Record<string, string | number>>;
  query?: Readonly<Record<string, unknown>>;
  body?: unknown;
  file?: Readonly<{ content: Blob | string; type: string }>;
}>;
