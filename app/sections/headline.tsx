import { Fragment } from "react";
import { staggerIndex } from "./stagger";

type HeadlineProps = { id?: string; className?: string; text: string };

/** Section heading whose words rise out of a mask once the heading scrolls into view. */
export function Headline({ id, className = "", text }: HeadlineProps) {
  const words = text.split(" ");
  return (
    <h2 id={id} className={`headline ${className}`} data-reveal="words">
      {words.map((word, index) => (
        <Fragment key={word}>
          <span className="headline-word">
            <span style={staggerIndex(index)}>
              {word}{index === words.length - 1 && <span className="period">.</span>}
            </span>
          </span>
          {index < words.length - 1 && " "}
        </Fragment>
      ))}
    </h2>
  );
}
