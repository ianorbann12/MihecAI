"use client";

import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center mb-4 shadow-lg">
              <span className="text-4xl">🐻</span>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-800 mb-2">
              Ojoj, nekaj je šlo narobe!
            </h2>
            <p className="text-gray-500 mb-6">
              Poskusi osvežiti stran.
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false });
                window.location.reload();
              }}
              className="px-6 py-3 rounded-2xl bg-indigo-500 text-white font-bold shadow-lg active:scale-95 transition-transform"
            >
              Osveži stran
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
