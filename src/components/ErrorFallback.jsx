const ErrorFallback = ({ message, onRetry }) => (
  <div className="flex min-h-screen items-center justify-center p-4">
    <div className="w-full max-w-lg rounded-xl border border-rose-200 bg-rose-50 p-8 text-center shadow-lg">
      <p className="mb-2 text-xs uppercase tracking-wider text-rose-700">
        Error
      </p>
      <h2 className="mb-4 text-xl font-bold text-slate-900">
        Unable to Load Content
      </h2>
      <p className="mb-6 text-sm text-slate-600">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-lg border border-rose-600 bg-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-rose-700 transition hover:bg-rose-600 hover:text-white"
      >
        Retry
      </button>
    </div>
  </div>
);

export default ErrorFallback;
