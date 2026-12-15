"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { CheckIcon, CopyIcon } from "./icons";
import { buttonStyles } from "./ui";

type Props = {
  email: string;
  label: string;
  copiedLabel: string;
  /** "icon" renders a square icon button; "button" shows the label. */
  variant?: "icon" | "button";
  className?: string;
};

async function writeClipboard(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts / older browsers.
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  el.remove();
}

/**
 * A mailto link that copies the address instead when JS and the clipboard are
 * available, so it still does something useful without JavaScript.
 */
export function CopyEmailButton({ email, label, copiedLabel, variant = "button", className = "" }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await writeClipboard(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    copy();
  };

  // The link is announced as a button, so Space must activate it like one (Enter already fires click).
  const onKeyDown = (e: KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key !== " ") return;
    e.preventDefault();
    copy();
  };

  const Icon = copied ? CheckIcon : CopyIcon;

  return (
    <>
      {variant === "icon" ? (
        <a
          href={`mailto:${email}`}
          role="button"
          onClick={onClick}
          onKeyDown={onKeyDown}
          className={`${buttonStyles.icon} ${className}`}
          aria-label={`${label}: ${email}`}
          title={email}
        >
          <Icon className={copied ? "text-accent" : undefined} />
        </a>
      ) : (
        <a
          href={`mailto:${email}`}
          role="button"
          onClick={onClick}
          onKeyDown={onKeyDown}
          aria-label={`${label}: ${email}`}
          className={`${buttonStyles.base} ${buttonStyles.secondary} font-mono ${className}`}
        >
          <Icon className={copied ? "text-accent" : "text-subtle"} />
          <span className="min-w-0 break-all">{email}</span>
        </a>
      )}

      {/* Toast — always mounted so screen readers pick up the change. */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 transition-all duration-200 ${
          copied ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {copied && (
          <p className="flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-sm text-fg shadow-lg shadow-black/20">
            <CheckIcon className="text-accent" />
            {copiedLabel}
          </p>
        )}
      </div>
    </>
  );
}
