export default function Loading() {
  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
        <p className="text-foreground/60 text-sm">Loading A Lo Cubano...</p>
      </div>
    </div>
  );
}
