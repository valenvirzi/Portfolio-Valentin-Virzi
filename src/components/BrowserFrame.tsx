import Image from "next/image";

/**
 * 16:10 browser-chrome frame. Renders the screenshot when `image` is set,
 * otherwise a neutral wireframe so the card never looks broken.
 * With `mobileImage`, a phone frame overlaps the bottom-right corner to show
 * the same product on a small screen.
 */
export function BrowserFrame({
  domain,
  image,
  mobileImage,
  alt,
  priority = false,
}: {
  domain: string;
  image?: string;
  mobileImage?: string;
  alt: string;
  priority?: boolean;
}) {
  const browser = (
    <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-bg">
      <div className="flex h-8 items-center gap-3 border-b border-border bg-surface-2 px-3" aria-hidden>
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
        </div>
        <div className="mx-auto min-w-0 max-w-[70%] truncate rounded bg-bg px-3 py-0.5 font-mono text-[0.68rem] text-subtle">
          {domain}
        </div>
        <div className="w-[42px]" />
      </div>

      <div className="relative aspect-[16/10]">
        {image ? (
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1040px) 560px, (min-width: 768px) 55vw, 100vw"
            className="object-cover object-top"
            priority={priority}
          />
        ) : (
          <Wireframe />
        )}
      </div>
    </div>
  );

  if (!mobileImage) return browser;

  return (
    // Bottom/right padding reserves room for the phone so it never covers the card's text.
    <div className="relative min-w-0 pr-[9%] pb-[14%]">
      {browser}
      <div className="absolute right-0 bottom-0 w-[27%] rounded-[1.1rem] border border-border-strong bg-surface-2 p-[1.5%] shadow-2xl shadow-black/40">
        <div className="relative aspect-[390/844] overflow-hidden rounded-[0.85rem] bg-bg">
          <Image
            src={mobileImage}
            alt=""
            fill
            sizes="(min-width: 1040px) 160px, 27vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}

function Wireframe() {
  return (
    <div className="bg-dots absolute inset-0 flex flex-col gap-3 p-[6%]" aria-hidden>
      <div className="flex items-center justify-between">
        <div className="h-2.5 w-1/5 rounded-full bg-border-strong" />
        <div className="flex gap-2">
          <div className="h-2.5 w-8 rounded-full bg-border" />
          <div className="h-2.5 w-8 rounded-full bg-border" />
          <div className="h-2.5 w-10 rounded-full bg-accent/40" />
        </div>
      </div>
      <div className="mt-[4%] h-4 w-1/2 rounded bg-border-strong" />
      <div className="h-2.5 w-2/3 rounded-full bg-border" />
      <div className="mt-auto grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="aspect-[4/3] rounded-md border border-border bg-surface" />
        ))}
      </div>
    </div>
  );
}
