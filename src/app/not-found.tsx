import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F4] px-4 text-center text-[#161A25]">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#99743A]">404</p>
        <h1 className="mt-2 text-3xl font-semibold">Page Not Found</h1>
        <p className="mt-3 max-w-md text-sm text-[#4B5563]">
          The requested page does not exist. Choose a language to explore MoroccanNilaPowder.com.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/en" className="rounded-lg bg-[#162866] px-4 py-2 text-sm font-semibold text-white">
            English
          </Link>
          <Link href="/fr" className="rounded-lg border border-[#E4DDD1] bg-white px-4 py-2 text-sm font-semibold">
            Français
          </Link>
          <Link href="/ar" className="rounded-lg border border-[#E4DDD1] bg-white px-4 py-2 text-sm font-semibold">
            العربية
          </Link>
          <Link href="/es" className="rounded-lg border border-[#E4DDD1] bg-white px-4 py-2 text-sm font-semibold">
            Español
          </Link>
        </div>
      </body>
    </html>
  );
}
