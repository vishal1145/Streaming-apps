export type RequestOptions = Readonly<{ body?: unknown; signal?: AbortSignal }>;

export type QueryValues = Readonly<Record<string, string | number | boolean | null | undefined>>;
