import { typeInto, type Beat, type DemoScript } from "./engine";

export type RecruitView = "overview" | "compliance" | "appeals" | "retention";

export type RecruitState = {
  view: RecruitView;
  hover: string | null;
  openAppeal: number | null;
  reply: string;
  replies: Readonly<Partial<Record<number, string>>>;
  retention: Readonly<Record<string, number>>;
  saved: boolean;
  toast: string | null;
};

export const APPEAL_REPLY = "Thanks for raising this. A recruiter has reviewed your application again and moved it back to screening.";
export const RETENTION_MONTHS = [6, 12, 24, 36] as const;

export const initialRetention: Readonly<Record<string, number>> = {
  applications: 24,
  resumes: 24,
  notes: 24,
  assessments: 12,
  checks: 6,
  pool: 36,
};

const initial: RecruitState = {
  view: "overview",
  hover: null,
  openAppeal: null,
  reply: "",
  replies: {},
  retention: initialRetention,
  saved: false,
  toast: null,
};

const typeReply: Beat<RecruitState>[] = typeInto<RecruitState>("reply", APPEAL_REPLY, 0.3, 0.72);

export const recruitScript: DemoScript<RecruitState> = {
  initial,
  steps: [
    {
      id: "overview",
      title: "What needs attention",
      label: "Overview · needs-attention queue",
      caption: "The hiring overview puts open appeals, new applicants and offers on one screen. Open appeals is where the compliance work begins.",
      duration: 6500,
      beats: [
        { t: 0.1, cursor: "[data-t=stat-candidates]" },
        { t: 0.45, cursor: "[data-t=attn-appeals]" },
        { t: 0.8, click: true, set: { view: "appeals" } },
      ],
    },
    {
      id: "compliance",
      title: "The Compliance Center",
      label: "Compliance system · 8 areas",
      caption: "I built the compliance system end to end: human-review insights, decision history, appeals, service providers, impact testing, candidate notices, retention and employer duties.",
      duration: 8500,
      beats: [
        { t: 0, cursor: "[data-t=nav-compliance]" },
        { t: 0.12, click: true, set: { view: "compliance" } },
        { t: 0.25, cursor: "[data-t=card-history]", set: { hover: "history" } },
        { t: 0.4, cursor: "[data-t=card-impact]", set: { hover: "impact" } },
        { t: 0.55, cursor: "[data-t=card-notices]", set: { hover: "notices" } },
        { t: 0.7, cursor: "[data-t=card-retention]", set: { hover: "retention" } },
        { t: 0.88, cursor: "[data-t=card-appeals]", set: { hover: "appeals" } },
        { t: 0.97, click: true, set: { view: "appeals", hover: null } },
      ],
    },
    {
      id: "appeals",
      title: "Answer an appeal",
      label: "Appeals workflow",
      caption: "A candidate disputes a decision. The reviewer opens it, replies in place, and the appeal is marked as answered.",
      duration: 10500,
      beats: [
        { t: 0, cursor: "[data-t=appeal-1]" },
        { t: 0.1, click: true, set: { openAppeal: 1 } },
        { t: 0.22, cursor: "[data-t=reply-box]" },
        ...typeReply,
        { t: 0.8, cursor: "[data-t=send-reply]" },
        { t: 0.9, click: true, set: { replies: { 1: APPEAL_REPLY }, toast: "Reply sent. Appeal marked as answered." } },
      ],
    },
    {
      id: "retention",
      title: "Retention rules",
      label: "Retention · data lifecycle",
      caption: "Choose how long each kind of candidate data is kept before it is deleted, then save the policy.",
      duration: 9500,
      beats: [
        { t: 0, cursor: "[data-t=crumb-compliance]", set: { toast: null } },
        { t: 0.08, click: true, set: { view: "compliance", openAppeal: null } },
        { t: 0.2, cursor: "[data-t=card-retention]" },
        { t: 0.3, click: true, set: { view: "retention", hover: null } },
        { t: 0.5, cursor: "[data-t=sel-notes]" },
        { t: 0.58, click: true, set: { retention: { ...initialRetention, notes: 12 } } },
        { t: 0.68, set: { retention: { ...initialRetention, notes: 6 } } },
        { t: 0.8, cursor: "[data-t=save-retention]" },
        { t: 0.9, click: true, set: { saved: true, toast: "Retention policy saved." } },
      ],
    },
  ],
};
