import type { FastifyReply } from "fastify";
import * as zod from "zod";
import type { Page } from "@/shared/types";

const _STATUS = { ok: 200, created: 201, nothing: 204 } as const;

const _PAGE_SCHEMA = zod.object({ number: zod.number().int(), totalPages: zod.number().int() });

export const NOTHING_REPLY = { [_STATUS.nothing]: zod.undefined().describe("Done, with nothing to send back.") };

export function dataReply<DataSchema extends zod.ZodType>(dataSchema: DataSchema) {
  return { [_STATUS.ok]: zod.object({ data: dataSchema }) };
}

export function createdReply<DataSchema extends zod.ZodType>(dataSchema: DataSchema) {
  return { [_STATUS.created]: zod.object({ data: dataSchema }) };
}

export function pageReply<ItemSchema extends zod.ZodType>(itemSchema: ItemSchema) {
  return { [_STATUS.ok]: zod.object({ data: zod.array(itemSchema), page: _PAGE_SCHEMA }) };
}

export function sendData<Data>(reply: FastifyReply, data: Data) {
  reply.status(_STATUS.ok);
  return { data };
}

export function sendCreated<Data>(reply: FastifyReply, data: Data) {
  reply.status(_STATUS.created);
  return { data };
}

export function sendPage<Item>(reply: FastifyReply, { items, number, totalPages }: Page<Item>) {
  reply.status(_STATUS.ok);
  return { data: items, page: { number, totalPages } };
}

export function sendNothing(reply: FastifyReply): void {
  reply.status(_STATUS.nothing);
}
