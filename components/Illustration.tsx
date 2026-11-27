type IllustrationProps = {
  variant?: "shield" | "contact";
  className?: string;
  title?: string;
};

/**
 * Illustrations décoratives légères (SVG inline) : elles remplacent les
 * visuels génériques sans dépendre d'images externes et restent accessibles
 * via un titre optionnel.
 */
export function Illustration({
  variant = "shield",
  className,
  title,
}: IllustrationProps) {
  if (variant === "contact") {
    return (
      <svg
        viewBox="0 0 320 240"
        role={title ? "img" : "presentation"}
        aria-hidden={title ? undefined : true}
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {title ? <title>{title}</title> : null}
        <rect width="320" height="240" rx="8" fill="#eaf3f6" />
        <path
          d="M30 196c42-18 68-46 96-46s54 28 96 46"
          stroke="#b7d5de"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="92"
          y="78"
          width="136"
          height="92"
          rx="8"
          fill="#ffffff"
          stroke="#0f6b85"
          strokeWidth="2.5"
        />
        <path
          d="M94 82l64 48a4 4 0 004.8 0l63.2-47"
          stroke="#0f6b85"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="246" cy="72" r="24" fill="#0e2238" />
        <path
          d="M246 61l9 4v7c0 6-4 10-9 12-5-2-9-6-9-12v-7l9-4z"
          fill="#eaf3f6"
        />
        <path
          d="M242 72l3 3 6-6"
          stroke="#0f6b85"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="58" cy="64" r="5" fill="#0f6b85" />
        <circle cx="272" cy="150" r="7" fill="#b7d5de" />
        <circle cx="46" cy="150" r="4" fill="#0e2238" opacity="0.35" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 240"
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {title ? <title>{title}</title> : null}
      <rect width="320" height="240" rx="8" fill="#eaf3f6" />
      <circle cx="160" cy="118" r="66" fill="#ffffff" stroke="#b7d5de" />
      <path
        d="M160 68l34 15v26c0 23-14 38-34 45-20-7-34-22-34-45V83l34-15z"
        fill="#0e2238"
      />
      <path
        d="M144 116l11 11 22-24"
        stroke="#eaf3f6"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="60" r="6" fill="#0f6b85" />
      <circle cx="270" cy="66" r="4" fill="#0e2238" opacity="0.4" />
      <circle cx="268" cy="176" r="8" fill="#b7d5de" />
      <circle cx="48" cy="174" r="5" fill="#0f6b85" opacity="0.6" />
      <path
        d="M52 66l42 30M268 72l-44 32M48 174l50-24M268 176l-47-26"
        stroke="#b7d5de"
        strokeWidth="2"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />
    </svg>
  );
}
