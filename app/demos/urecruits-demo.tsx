"use client";

import { DemoPlayer } from "./demo-player";
import { AppealsScreen, ComplianceScreen, OverviewScreen, RetentionScreen } from "./urecruits-screens";
import { RecruitShell } from "./urecruits-shell";
import { recruitScript, type RecruitState } from "./urecruits-script";

const SCREENS = {
  overview: OverviewScreen,
  compliance: ComplianceScreen,
  appeals: AppealsScreen,
  retention: RetentionScreen,
};

export function RecruitScreen({ state, update }: { state: RecruitState; update: (patch: Partial<RecruitState>) => void }) {
  const Screen = SCREENS[state.view];
  const notice = (toast: string | null) => update({ toast });
  const go = (view: RecruitState["view"]) => update({ view, hover: null, toast: null, openAppeal: null, reply: "" });
  return (
    <RecruitShell state={state} go={go} notice={notice}>
      <Screen state={state} update={update} notice={notice} />
    </RecruitShell>
  );
}

export function UrecruitsDemo() {
  return (
    <DemoPlayer
      script={recruitScript}
      theme="recruiting"
      label="Interactive uRecruits compliance demo"
      source="The uRecruits interface rebuilt with sample data: a fictional company and made-up candidates. Nothing is sent anywhere."
      render={(state, update) => <RecruitScreen state={state} update={update} />}
    />
  );
}
