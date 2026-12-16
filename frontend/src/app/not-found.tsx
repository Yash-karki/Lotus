import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-obsidian px-6 text-center text-white">
      <p className="font-heading text-[120px] leading-none text-gold md:text-[200px]">
        404
      </p>

      <h1 className="mt-4 font-heading text-5xl">
        A Little Off Course.
      </h1>

      <p className="mt-5 max-w-md text-base text-white/75">
        The page you are looking for
        could not be found.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-full border border-gold px-7 py-3 text-[15px] text-gold transition-colors hover:bg-gold hover:text-obsidian"
      >
        Return to LOTUS
      </Link>
    </main>
  );
}