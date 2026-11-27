import type { ReactNode } from "react";

export type FaqItem = {
  question: string;
  answer: ReactNode;
};

type FaqListProps = {
  items: FaqItem[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <div className="text-[0.94rem] leading-[1.65]">
            {typeof item.answer === "string" ? <p>{item.answer}</p> : item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
