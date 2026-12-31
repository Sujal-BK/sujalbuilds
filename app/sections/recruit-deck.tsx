import type { CSSProperties } from "react";
import { RecruitScreen } from "../demos/urecruits-demo";
import { APPEAL_REPLY, recruitScript, type RecruitState } from "../demos/urecruits-script";

const { initial } = recruitScript;

const SCREENS: { title: string; state: RecruitState }[] = [
  { title: "Hiring overview", state: initial },
  { title: "Compliance Center", state: { ...initial, view: "compliance", hover: "appeals" } },
  { title: "Appeals", state: { ...initial, view: "appeals", openAppeal: 1, replies: { 1: APPEAL_REPLY } } },
];

export const RECRUIT_STEPS = SCREENS.map(({ title }) => title);

function ignoreInput() {}

/** The demo's own screens, dealt like a deck: each step lifts the front one away. */
export function RecruitDeck({ step }: { step: number }) {
  return (
    <div className="deck" role="img" aria-label={`uRecruits ${SCREENS[step].title} screen with sample data`}>
      {SCREENS.map(({ title, state }, index) => (
        <div
          key={title}
          className="deck-window"
          data-place={index < step ? "past" : index === step ? "current" : "next"}
          style={{ "--depth": Math.max(0, index - step), zIndex: SCREENS.length - index } as CSSProperties}
          inert
        >
          <div className="demo-stage deck-screen"><RecruitScreen state={state} update={ignoreInput} /></div>
        </div>
      ))}
    </div>
  );
}
