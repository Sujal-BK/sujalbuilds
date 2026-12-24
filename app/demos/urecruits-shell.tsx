import { Briefcase, CalendarCheck, CheckCircle2, ChevronLeft, CircleHelp, ClipboardCheck, FileSearch, Filter, GitBranch, LayoutGrid, LogOut, Mail, MessageCircle, Search, ShieldCheck, UserCheck, Users, UserSearch, X } from "lucide-react";
import type { ReactNode } from "react";
import type { RecruitState } from "./urecruits-script";

const NAV = [
  { group: "Recruiting", items: [
    { id: "overview", label: "Overview", icon: LayoutGrid },
    { id: "mailbox", label: "Mailbox", icon: Mail },
    { id: "agent", label: "uR Agent", icon: MessageCircle },
    { id: "jobs", label: "Jobs", icon: Briefcase, badge: 1 },
    { id: "candidates", label: "Candidates", icon: Users },
    { id: "workflows", label: "Workflows", icon: GitBranch },
    { id: "sourcing", label: "Talent sourcing", icon: UserSearch },
  ] },
  { group: "Hiring activity", items: [
    { id: "prescreen", label: "AI pre-screening", icon: FileSearch, badge: 1 },
    { id: "assessments", label: "Assessments", icon: ClipboardCheck },
    { id: "interviews", label: "Interviews", icon: CalendarCheck },
    { id: "offers", label: "Offers", icon: UserCheck, badge: 1 },
    { id: "checks", label: "Background checks", icon: Filter },
  ] },
  { group: "Operations", items: [{ id: "compliance", label: "Compliance Center", icon: ShieldCheck }] },
] as const;

const CRUMBS: Record<RecruitState["view"], string[]> = {
  overview: ["Overview"],
  compliance: ["Overview", "Compliance Center"],
  appeals: ["Overview", "Compliance Center", "Appeals"],
  retention: ["Overview", "Compliance Center", "Retention"],
};

type ShellProps = { state: RecruitState; go: (view: RecruitState["view"]) => void; notice: (text: string | null) => void; children: ReactNode };

export function RecruitShell({ state, go, notice, children }: ShellProps) {
  const activeNav = state.view === "overview" ? "overview" : "compliance";
  const crumbs = CRUMBS[state.view];

  return (
    <div className="ur">
      <aside className="ur-side">
        <p className="ur-logo">u<b>R</b>ecruits</p>
        <div className="ur-org"><span>J</span><div><strong>Juniper Studio</strong><small>Recruiter workspace</small></div></div>
        {NAV.map(({ group, items }) => (
          <nav key={group} aria-label={group}>
            <p className="ur-group">{group}</p>
            {items.map((item) => {
              const Icon = item.icon;
              const badge = "badge" in item ? item.badge : null;
              const target = item.id === "overview" || item.id === "compliance";
              return (
                <button
                  type="button"
                  key={item.id}
                  data-t={`nav-${item.id}`}
                  className={activeNav === item.id ? "is-active" : undefined}
                  onClick={() => (target ? go(item.id as RecruitState["view"]) : notice(`${item.label} isn’t part of this demo.`))}
                >
                  <Icon size={17} />{item.label}{badge ? <em>{badge}</em> : null}
                </button>
              );
            })}
          </nav>
        ))}
      </aside>

      <div className="ur-main">
        <header className="ur-top">
          <button type="button" className="ur-icon" aria-label="Back" onClick={() => go(state.view === "appeals" || state.view === "retention" ? "compliance" : "overview")}><ChevronLeft size={16} /></button>
          <ol className="ur-crumbs">
            {crumbs.map((crumb, index) => {
              const last = index === crumbs.length - 1;
              const view = index === 0 ? "overview" : "compliance";
              return <li key={crumb}>{last ? crumb : <button type="button" data-t={`crumb-${view}`} onClick={() => go(view)}>{crumb}</button>}</li>;
            })}
          </ol>
          <span className="ur-search"><Search size={15} /> Search… <kbd>/</kbd></span>
          <span className="ur-icon"><CircleHelp size={16} /></span>
          <span className="ur-out"><LogOut size={15} /> Sign out</span>
        </header>
        <div className="ur-body">{children}</div>
        {state.toast && (
          <p className="ur-toast" role="status"><CheckCircle2 size={17} />{state.toast}<button type="button" aria-label="Dismiss" onClick={() => notice(null)}><X size={16} /></button></p>
        )}
      </div>
    </div>
  );
}
