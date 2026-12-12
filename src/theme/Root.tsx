
import React, { Component, type ReactNode } from "react";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

if (typeof window !== "undefined") {
  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? [];

  if (typeof analyticsWindow.gtag !== "function") {
    analyticsWindow.gtag = (...args) => {
      analyticsWindow.dataLayer?.push(args);
    };
  }
}

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
  errorId: string;
  errorDetails: string;
  componentStack: string;
  reportCopied: boolean;
  showErrorDetails: boolean;
};

class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorId: "",
    errorDetails: "",
    componentStack: "",
    reportCopied: false,
    showErrorDetails: false,
  };

  static getDerivedStateFromError(): Partial<ErrorBoundaryState> {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    const errorId = `ERR-${Date.now()}`;

    this.setState({
      errorId,
      errorDetails: error.stack || error.message,
      componentStack: info.componentStack || "",
    });

    console.error("Portfolio application error:", error, info);
  }

  handleCopyReport = async () => {
    const report = [
      `Error ID: ${this.state.errorId}`,
      `Date: ${new Date().toISOString()}`,
      `Page: ${window.location.href}`,
      "",
      "Error details:",
      this.state.errorDetails,
      "",
      "Component stack:",
      this.state.componentStack,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(report);
      this.setState({ reportCopied: true });
    } catch {
      this.setState({ reportCopied: false });
      window.prompt("Copy this error report:", report);
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="container margin-vert--xl">
          <h1>Something went wrong.</h1>

          <p>
            The page encountered an unexpected error. Please try again or
            return to the home page.
          </p>

          <p>
            <strong>Error ID:</strong> {this.state.errorId}
          </p>

          <button
            className="button button--primary margin-right--sm"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>

          <button
            className="button button--secondary"
            onClick={this.handleCopyReport}
          >
            {this.state.reportCopied
              ? "Report Copied!"
              : "Copy Error Report"}
          </button>

          <button
            className="button button--secondary margin-left--sm"
            onClick={() =>
              this.setState((state) => ({
                showErrorDetails: !state.showErrorDetails,
              }))
            }
          >
            {this.state.showErrorDetails
              ? "Hide Error Details"
              : "View Error Details"}
          </button>

          {this.state.showErrorDetails && (
            <div
              style={{
                marginTop: "1rem",
                padding: "1rem",
                border: "1px solid var(--ifm-color-emphasis-300)",
                borderRadius: "8px",
                background: "var(--ifm-code-background)",
                maxHeight: "400px",
                overflowY: "auto",
              }}
            >
              <strong>Error Details</strong>

              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  marginTop: "0.75rem",
                  fontSize: "0.8rem",
                }}
              >
                {this.state.errorDetails}
                {"\n\nComponent Stack:\n"}
                {this.state.componentStack}
              </pre>
            </div>
          )}

          <p className="margin-top--md">
            <a href="/">Return to Home</a>
          </p>
        </main>
      );
    }

    return this.props.children;
  }
}

function TestCrash(): ReactNode {
  throw new Error("Deliberate Error Boundary test.");
}

export default function Root({ children }: ErrorBoundaryProps): ReactNode {
  return <ErrorBoundary>{children}</ErrorBoundary>;
}
