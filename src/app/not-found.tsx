import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-between px-5 py-6 md:px-8 md:py-8">
      <p className="text-[13px] font-extrabold uppercase tracking-[0.12em]">
        Derick
      </p>

      <div>
        <p className="label text-accent">| 404</p>
        <h1 className="mt-4 text-[clamp(3rem,12vw,10rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.06em]">
          Page
          <br />
          not found
        </h1>
        <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.65] text-bone/60">
          The page you’re looking for doesn’t exist or has moved. Head back
          home to keep exploring.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-3 rounded-full border border-bone/25 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-accent hover:bg-accent hover:text-ink"
        >
          Back home →
        </Link>
      </div>

      <p className="label text-[9px] text-bone/45">
        © 2026 Derick Rono · Nairobi
      </p>
    </main>
  );
}
