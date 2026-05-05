import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-black px-6 text-white">
      <section className="max-w-xl text-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/45">
          404 · Signal Lost
        </div>
        <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tighter md:text-6xl">
          This workflow is not available.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-white/65 md:text-lg">
          The page you requested does not exist. Return to the Rapyder GenAI
          landing page to explore production-ready Generative AI services.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold tracking-tight text-black transition-transform duration-300 hover:-translate-y-[2px] active:translate-y-[1px]"
        >
          Back to GenAI landing page
        </Link>
      </section>
    </main>
  );
}
