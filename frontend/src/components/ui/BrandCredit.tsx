import { useId } from "react";

// The "Developed by Aythwyn" credit - small muted text followed by the
// Aythwyn logo on one line. Size and wording live only here; shown on
// /login, /signup (via IdentifierAuth) and the home page, deliberately not
// on functional pages (/sell, /buy, /account, transactions). className sets
// the outer spacing for where it's placed; the default suits the sign-in
// form. Never fixed or sticky - it always flows with the page.
export function BrandCredit({ className = "mt-10" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <span className="text-xs text-muted">Developed by</span>
      <AythwynLogo className="h-7 w-7" />
    </div>
  );
}

// Inline copy of public/brand/aythwyn-logo.svg (same octagon, "A" and dot),
// with the viewBox cropped to the octagon. Colours come from the theme
// tokens in globals.css rather than hex: the gold gradient runs
// --gold -> --gold-dim and the "A" and dot use --background, so the logo
// follows any change to the palette. The gradient id comes from useId so two
// logos on one page can't share or clash over it.
function AythwynLogo({ className }: { className?: string }) {
  const gradientId = `aythwyn-gold-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="93 93 214 214"
      role="img"
      aria-label="Aythwyn"
      className={className}
    >
      <title>Aythwyn</title>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--gold)" }} />
          <stop offset="1" style={{ stopColor: "var(--gold-dim)" }} />
        </linearGradient>
      </defs>
      <polygon
        points="157,93 243,93 307,157 307,243 243,307 157,307 93,243 93,157"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M147 257 L199 136 L252 257"
        fill="none"
        style={{ stroke: "var(--background)" }}
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="200" cy="221" r="13" style={{ fill: "var(--background)" }} />
    </svg>
  );
}
