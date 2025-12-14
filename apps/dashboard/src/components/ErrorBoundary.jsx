import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ error, errorInfo });
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-red-50 p-8 text-slate-900 overflow-auto dark:bg-[#1a0505] dark:text-red-100">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-2xl font-bold mb-4 text-red-700 dark:text-red-400">Application Error</h1>
                        <div className="bg-white dark:bg-[#2a0a0a] p-6 rounded-lg shadow-lg border border-red-200 dark:border-red-900/50">
                            <h2 className="text-lg font-semibold mb-2 text-red-600 dark:text-red-300">Error Details:</h2>
                            <pre className="bg-slate-100 dark:bg-black/30 p-4 rounded overflow-auto mb-6 text-sm font-mono text-red-800 dark:text-red-200 whitespace-pre-wrap break-all">
                                {this.state.error && this.state.error.toString()}
                            </pre>
                            <h2 className="text-lg font-semibold mb-2 text-slate-700 dark:text-slate-300">Stack Trace:</h2>
                            <pre className="bg-slate-100 dark:bg-black/30 p-4 rounded overflow-auto text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
                                {this.state.errorInfo && this.state.errorInfo.componentStack}
                            </pre>
                        </div>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-6 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                        >
                            Reload Page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
