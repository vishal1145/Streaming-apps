import type * as commentRepository from "../commentRepository";

export type FoundComment = Awaited<ReturnType<typeof commentRepository.createComment>>;
