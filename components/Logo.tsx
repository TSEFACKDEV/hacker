type LogoProps = {
  light?: boolean;
  compact?: boolean;
  tagline?: string;
  className?: string;
};

export function Logo({
  light = false,
  compact = false,
  tagline,
  className,
}: LogoProps) {
  return (
    <span
      className={`brand${light ? " brand--light" : ""}${className ? ` ${className}` : ""}`}
    >
      <span className="brand-text">
        <span className="brand-name">
          Engager<span className="brand-name-accent"> Hacker</span>
        </span>
      </span>
    </span>
  );
}
