"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
          Something went wrong
        </h2>
        <p className="text-foreground/60 mb-8">
          We couldn&apos;t load this page. Please try again or contact us directly
          on WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={reset}
            className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-full font-medium transition-colors"
          >
            Try Again
          </button>
          <a
            href="https://wa.me/256773202174"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-primary transition-colors text-sm underline"
          >
            Contact us on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
