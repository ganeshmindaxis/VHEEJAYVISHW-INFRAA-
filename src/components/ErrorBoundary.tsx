import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4F7FB] text-[#0A1626] px-6 text-center">
          <h1 className="font-[var(--font-display)] text-2xl font-semibold">
            Something went wrong loading this page.
          </h1>
          <p className="mt-2 text-sm text-[#516276]">
            Please try returning to the home page.
          </p>
          <a
            href="/"
            className="mt-6 inline-flex items-center justify-center bg-[#0182DE] hover:bg-[#0067B8] text-white px-6 py-3 text-sm font-medium rounded-[3px]"
          >
            Go to Home
          </a>
        </div>
      );
    }

    return this.props.children;
  }
}
