"use client";

import type { ErrorPageProps } from "./types/props";

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="grid min-h-full place-items-center p-6 text-center">
      <div>
        <h1 className="text-2xl font-bold">This page could not load</h1>
        <button
          type="button"
          onClick={reset}
          className="mt-4 rounded-full bg-white px-5 py-2 font-semibold text-ground"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
