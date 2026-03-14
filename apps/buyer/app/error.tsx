"use client";
import { useEffect } from "react";
import Link from "next/link";
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="text-center max-w-md space-y-4">
        <div className="text-6xl mb-4">⚠️</div>
        <h1 className="font-semibold text-2xl text-foreground">Something went wrong</h1>
        <p className="text-muted-foreground text-sm">An unexpected error occurred. Please try again.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={reset} className="h-10 px-4 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">Try Again</button>
          <Link href="/" className="h-10 px-4 border border-border rounded-xl text-sm font-medium hover:bg-accent transition-colors flex items-center">Go Home</Link>
        </div>
      </div>
    </div>
  );
}
