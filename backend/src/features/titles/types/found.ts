import type * as titleRepository from "../titleRepository";

export type FoundTitle = Awaited<ReturnType<typeof titleRepository.findTitles>>[number];
