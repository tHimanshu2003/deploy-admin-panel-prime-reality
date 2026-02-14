const LoadingSpinner = () => (
  <div className="flex min-h-screen items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      <p className="text-sm uppercase tracking-wider text-slate-600">
        Loading content
      </p>
    </div>
  </div>
);

export default LoadingSpinner;
