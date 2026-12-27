import type { QUEUE_NAMES } from "../queueNames";

export type QueueName = (typeof QUEUE_NAMES)[keyof typeof QUEUE_NAMES];
