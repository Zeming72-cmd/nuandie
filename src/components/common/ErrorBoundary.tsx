import React, { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
    children?: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
        errorInfo: null
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ errorInfo });
    }

    public render() {
        if (this.state.hasError) {
            if (this.props.fallback) return this.props.fallback;

            return (
                <div className="min-h-screen flex items-center justify-center p-4 bg-red-50 text-red-900">
                    <div className="max-w-md bg-white p-6 rounded-xl shadow-xl overflow-hidden">
                        <h1 className="text-xl font-bold mb-2 text-red-600">应用崩溃了 (Something went wrong)</h1>
                        <p className="text-sm font-mono bg-gray-100 p-2 rounded mb-4 break-all">
                            {this.state.error && this.state.error.toString()}
                        </p>
                        <p className="text-sm text-gray-500 mb-2">详细堆栈:</p>
                        <pre className="text-xs font-mono bg-gray-100 p-2 rounded overflow-auto max-h-60">
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                        <button
                            onClick={() => {
                                localStorage.clear();
                                window.location.reload();
                            }}
                            className="mt-4 w-full py-2 bg-red-600 text-white rounded-lg font-bold"
                        >
                            清除缓存并重试 (Clear Cache & Reload)
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
