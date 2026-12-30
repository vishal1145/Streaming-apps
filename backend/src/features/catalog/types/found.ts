import type * as catalogRepository from "../catalogRepository";

export type FoundTitle = Awaited<ReturnType<typeof catalogRepository.findTitles>>[0][number];

export type FoundRow = Awaited<ReturnType<typeof catalogRepository.findVisibleRows>>[number];
