import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-1 flex-col gap-12 px-4 py-16">
      <section className="flex flex-col gap-6 text-center sm:text-left">
        <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest">
          Movie ticket booking
        </p>
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          Book seats, snacks, and showtimes in one flow.
        </h1>
        <p className="text-muted-foreground max-w-2xl text-lg">
          This project is scaffolded with Next.js, Prisma, PostgreSQL, NextAuth,
          Stripe hooks, and shadcn/ui. Configure your database and environment,
          then run migrations to continue.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/movies" className={cn(buttonVariants())}>
            Browse movies
          </Link>
          <Link
            href="/admin"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            Staff dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
