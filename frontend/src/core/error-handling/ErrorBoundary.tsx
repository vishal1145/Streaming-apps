"use client";

import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { errorReporter } from "./errorReporter";
import type { ErrorBoundaryProps, ErrorBoundaryState } from "./types/error";

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    errorReporter.capture(error, errorInfo.componentStack, this.props.name);
  }

  override render(): ReactNode {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
