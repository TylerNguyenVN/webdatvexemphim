import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4">
      <h1 className="font-heading text-2xl font-semibold">Sign in</h1>
      <p className="text-muted-foreground max-w-md text-center text-sm">
        Authentication UI will be wired in Step 3 (credentials + Google OAuth).
      </p>
      <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
        Back home
      </Link>
    </main>
  );
}
