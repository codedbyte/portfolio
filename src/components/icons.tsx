import type { JSX, SVGProps } from "react";

export type SocialIconName =
  | "github"
  | "linkedin"
  | "x"
  | "instagram"
  | "behance"
  | "pinterest"
  | "globe"
  | "mail"
  | "phone";

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      {...props}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M4 4h4.2l4.1 5.6L17.1 4H20l-6.1 7 6.4 9h-4.2l-4.5-6.2L6.7 20H4l6.5-7.5L4 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M5.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM4 9h3v11H4V9Zm5 0h2.9v1.5h.04c.4-.75 1.4-1.8 3.2-1.8 3.4 0 4 2.2 4 5.1V20h-3v-5.6c0-1.34-.02-3.06-1.9-3.06-1.9 0-2.2 1.46-2.2 2.96V20H9V9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MonogramIcon({
  label,
  ...props
}: SVGProps<SVGSVGElement> & { label: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <text
        x="12"
        y="17"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-archivo), system-ui, sans-serif"
        fontSize="13"
        fontWeight="700"
        letterSpacing="-0.04em"
      >
        {label}
      </text>
    </svg>
  );
}

export const socialIcons: Record<
  SocialIconName,
  (props: SVGProps<SVGSVGElement>) => JSX.Element
> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  instagram: InstagramIcon,
  behance: (props) => <MonogramIcon label="Bē" {...props} />,
  pinterest: (props) => <MonogramIcon label="P" {...props} />,
  globe: (props) => <MonogramIcon label="↗" {...props} />,
  mail: (props) => <MonogramIcon label="@" {...props} />,
  phone: (props) => <MonogramIcon label="☎" {...props} />,
};
