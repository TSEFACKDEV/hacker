import Link from "next/link";

type CtaBandProps = {
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function CtaBand({ title, text, primary, secondary }: CtaBandProps) {
  return (
    <div className="cta-band">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
        <Link
          href={primary.href}
          className="btn btn-light w-full sm:w-auto"
        >
          {primary.label}
        </Link>
        {secondary ? (
          <Link
            href={secondary.href}
            className="btn btn-ghost-light w-full sm:w-auto"
          >
            {secondary.label}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
