import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  resetKey?: string;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error.',
    };
  }

  componentDidUpdate(prevProps: Props) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, errorMessage: '' });
    }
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
          {this.state.errorMessage && (
            <p className="mt-4 max-w-xl rounded-[3px] border border-[#D0DBE8] bg-white px-4 py-2 font-[var(--font-mono)] text-[11.5px] text-[#0067B8]">
              {this.state.errorMessage}
            </p>
          )}
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center border border-[#0182DE] text-[#0067B8] hover:bg-[#E8EEF6] px-5 py-2.5 text-sm font-medium rounded-[3px] cursor-pointer"
            >
              Reload Page
            </button>
            <a
              href="/"
              className="inline-flex items-center justify-center bg-[#0182DE] hover:bg-[#0067B8] text-white px-6 py-2.5 text-sm font-medium rounded-[3px]"
            >
              Go to Home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
