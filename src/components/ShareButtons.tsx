const SHARE_TARGETS = [
  { name: 'Facebook', href: (u: string) => `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  { name: 'X', href: (u: string, t: string) => `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
  { name: 'LinkedIn', href: (u: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  { name: 'WhatsApp', href: (u: string, t: string) => `https://wa.me/?text=${t}%20${u}` },
  { name: 'Pinterest', href: (u: string, t: string) => `https://pinterest.com/pin/create/button/?url=${u}&description=${t}` },
];

export function ShareButtons({ url, title, label }: { url: string; title: string; label: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
      <span className="font-semibold text-ink">{label}</span>
      {SHARE_TARGETS.map((target) => (
        <a
          key={target.name}
          href={target.href(u, t)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} ${target.name}`}
          className="rounded-full border border-sand-border bg-white px-4 py-1.5 font-medium text-nila-900 transition hover:border-nila-700 hover:text-nila-700"
        >
          {target.name}
        </a>
      ))}
    </div>
  );
}
