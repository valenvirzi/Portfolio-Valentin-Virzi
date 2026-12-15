import Image from "next/image";
import { PhoneVideo } from "./PhoneVideo";

/**
 * 16:10 browser-chrome frame. Renders the screenshot when `image` is set,
 * otherwise a neutral wireframe so the card never looks broken.
 * With `mobileImage`/`mobileVideo`, a phone frame overlaps the bottom-right corner to show
 * the same product on a small screen. On phones (< sm) the browser frame would shrink past
 * legibility, so only the phone still is shown there.
 */
export function BrowserFrame({
  domain,
  image,
  mobileImage,
  mobileVideo,
  videoLabels,
  alt,
  eager = false,
  wide = false,
}: {
  domain: string;
  image?: string;
  mobileImage?: string;
  mobileVideo?: { src: string; poster: string };
  videoLabels?: { pause: string; play: string };
  alt: string;
  /** Above-the-fold frame: load the screenshot eagerly instead of lazily. */
  eager?: boolean;
  /** Full-row cards render the frame larger, so request a bigger image. */
  wide?: boolean;
}) {
  const browser = (
    <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-bg">
      <div className="flex h-8 items-center gap-3 border-b border-border bg-surface-2 px-3" aria-hidden>
        <div className="hidden gap-1.5 sm:flex">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
        </div>
        <div className="mx-auto min-w-0 max-w-full truncate rounded bg-bg px-3 py-0.5 font-mono text-[0.7rem] text-subtle sm:max-w-[70%]">
          {domain}
        </div>
        <div className="hidden w-[42px] sm:block" />
      </div>

      <div className="relative aspect-[16/10]">
        {image ? (
          <Image
            src={image}
            alt={alt}
            fill
            sizes={
              wide
                ? "(min-width: 1040px) 520px, (min-width: 768px) 52vw, calc(100vw - 72px)"
                : "(min-width: 1040px) 450px, (min-width: 768px) 45vw, calc(100vw - 72px)"
            }
            className="object-cover object-top"
            loading={eager ? "eager" : "lazy"}
          />
        ) : (
          <Wireframe />
        )}
      </div>
    </div>
  );

  if (!mobileImage && !mobileVideo) return browser;

  const phoneStill = mobileImage ?? mobileVideo?.poster;

  return (
    <>
      {phoneStill && (
        <div className="mx-auto w-1/2 max-w-[220px] rounded-[1.1rem] border border-border-strong bg-surface-2 p-[2.5%] sm:hidden">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[0.85rem] bg-bg">
            <Image src={phoneStill} alt={alt} fill sizes="220px" className="object-cover object-top" />
          </div>
        </div>
      )}
      {/* Bottom/right padding reserves room for the phone so it never covers the card's text. */}
      <div className="relative hidden min-w-0 sm:block sm:pr-[9%] sm:pb-[14%]">
        {browser}
        <div className="absolute right-0 bottom-0 hidden w-[27%] sm:block rounded-[1.1rem] border border-border-strong bg-surface-2 p-[1.5%] shadow-2xl shadow-black/40">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[0.85rem] bg-bg">
            {mobileVideo ? (
              <>
                {/* The still sits under the video instead of a poster attribute: a lazy image inside
                    the hidden (< sm) frame is never fetched, while a poster always is. */}
                <Image
                  src={mobileVideo.poster}
                  alt=""
                  fill
                  sizes="(min-width: 1040px) 150px, 27vw"
                  className="object-cover object-top"
                />
                <PhoneVideo
                  src={mobileVideo.src}
                  pauseLabel={videoLabels?.pause ?? "Pause video"}
                  playLabel={videoLabels?.play ?? "Play video"}
                />
              </>
            ) : (
              mobileImage && (
                <Image
                  src={mobileImage}
                  alt=""
                  fill
                  sizes="(min-width: 1040px) 150px, 27vw"
                  className="object-cover object-top"
                />
              )
            )}
          </div>
        </div>
      </div>
    </>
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
