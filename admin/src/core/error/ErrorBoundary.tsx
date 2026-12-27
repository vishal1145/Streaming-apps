import { Component } from "react";
import type { ReactNode } from "react";
import { normalizeError } from "./normalizeError";
import { reportError } from "./reportError";
import type { ErrorBoundaryProps, ErrorBoundaryState } from "./types/error";

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasFailed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasFailed: true };
  }

  override componentDidCatch(cause: unknown): void {
    reportError(normalizeError(cause));
  }

  override render(): ReactNode {
    if (this.state.hasFailed) return this.props.fallback;
    return this.props.children;
  }
}
