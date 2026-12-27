"use client";

import type { ErrorPageProps } from "./types/props";

export default function GlobalErrorPage({ reset }: ErrorPageProps) {
  return (
    <html lang="en">
      <body>
        <h1>Kissa Originals could not load</h1>
        <button type="button" onClick={reset}>
          Try again
        </button>
      </body>
    </html>
  );
}
