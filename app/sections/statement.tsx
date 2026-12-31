import Image from "next/image";
import { AudioLines } from "lucide-react";
import { Fragment } from "react";
import { Magnetic } from "./magnetic";
import { staggerIndex } from "./stagger";
import "./statement.css";

const STATEMENT = "I build hiring tools at Bitontree and AI-powered storefronts that turn pet photos into art.";

const THUMBNAILS: Record<string, string> = {
  pet: "/sketchapaw/puppy-original.webp",
  "art.": "/sketchapaw/puppy-watercolor.webp",
};

export function Statement() {
  return (
    <div className="shell statement-layout">
      <p className="statement">
        {STATEMENT.split(" ").map((word, index) => (
          <Fragment key={word}>
            <span className="statement-word" style={staggerIndex(index)}>
              {THUMBNAILS[word] && (
                <span className="statement-thumb"><Image src={THUMBNAILS[word]} alt="" fill sizes="160px" /></span>
              )}
              {word}
            </span>{" "}
          </Fragment>
        ))}
      </p>
      <Magnetic className="statement-voice">
        <a className="disc" href="#voice"><span><AudioLines size={26} /> Voice demo</span></a>
      </Magnetic>
    </div>
  );
}
