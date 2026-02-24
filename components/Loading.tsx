export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-8 h-8 border-3 border-terracotta/30 border-t-terracotta rounded-full animate-spin"></div>
    </div>
  );
}

export function LoadingPage() {
  return (
    <div className="min-h-screen bg-parchment flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner />
        <p className="text-cocoa mt-4">Loading...</p>
      </div>
    </div>
  );
}
