import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="text-center max-w-md space-y-4">
        <div className="font-semibold text-8xl text-primary/20">404</div>
        <h1 className="font-semibold text-2xl text-foreground">Page Not Found</h1>
        <p className="text-muted-foreground text-sm">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="h-10 px-4 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors flex items-center">Go Home</Link>
          <Link href="/shop" className="h-10 px-4 border border-border rounded-xl text-sm font-medium hover:bg-accent transition-colors flex items-center">Browse Shop</Link>
        </div>
      </div>
    </div>
  );
}
