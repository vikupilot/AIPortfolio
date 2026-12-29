import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error('Portfolio render error:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#fafaf9] text-zinc-900 dark:bg-[#0b0f17] dark:text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-md text-center space-y-4 border border-stone-200 bg-white dark:border-slate-800 dark:bg-slate-900 rounded-2xl p-8">
            <h1 className="text-xl font-semibold">Unable to display portfolio</h1>
            <p className="text-sm text-stone-600 dark:text-slate-400">
              Please verify your JSON files inside{' '}
              <code className="font-mono text-indigo-600 dark:text-indigo-400">frontend/src/resources/</code>{' '}
              and reload the page.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-solid"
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
