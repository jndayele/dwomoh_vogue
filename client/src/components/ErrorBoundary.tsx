import React from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorFallbackProps {
  onReset?: () => void;
}

const ErrorFallback = ({ onReset }: ErrorFallbackProps) => (
  <div className="min-h-[60vh] flex items-center justify-center p-6">
    <div className="text-center max-w-md mx-auto space-y-6">
      <AlertTriangle className="h-16 w-16 text-accent mx-auto" />
      <h2 className="font-serif text-2xl font-bold text-foreground">
        Something went wrong
      </h2>
      <p className="text-muted-foreground">
        An unexpected error occurred. Please try refreshing the page.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button onClick={() => window.location.reload()} className="bg-accent text-accent-foreground hover:bg-accent/90">
          Refresh Page
        </Button>
        <Button variant="ghost" onClick={() => { window.location.href = "/"; }}>
          Go Home
        </Button>
      </div>
    </div>
  </div>
);

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
