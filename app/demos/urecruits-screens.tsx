import { ArrowRight, ArrowUpRight, Briefcase, CalendarDays, ChevronRight, Database, FileText, History, Plus, Scale, SearchCheck, Users, Users2, BarChart3, ClipboardList, Check } from "lucide-react";
import { RETENTION_MONTHS, type RecruitState } from "./urecruits-script";

type Props = { state: RecruitState; update: (patch: Partial<RecruitState>) => void; notice: (text: string) => void };

const PIPELINE = [["Applied", 17], ["Screening", 11], ["Assessment", 6], ["Interview", 5], ["Offer", 3]] as const;
const INTERVIEWS = [["DEC", "15", "Portfolio review", "Ari Patel · 10:00 AM"], ["DEC", "15", "Hiring manager interview", "Skyler Allen · 2:30 PM"], ["DEC", "16", "Technical interview", "Cameron Gray · 11:00 AM"]] as const;

const OPEN_APPEALS = [1, 2];

export function OverviewScreen({ state, update, notice }: Props) {
  const openCount = OPEN_APPEALS.filter(id => !state.replies[id]).length;
  const stats = [
    { id: "jobs", value: 4, label: "Open jobs", icon: Briefcase },
    { id: "candidates", value: 42, label: "Active candidates", icon: Users },
    { id: "interviews", value: 3, label: "Upcoming interviews", icon: CalendarDays },
    { id: "offers", value: 1, label: "Offers awaiting reply", icon: Check },
  ];
  const attention: [string, number, string?][] = [["Jobs awaiting approval", 1], ["Screenings to evaluate", 1], ["Offers awaiting a reply", 1], ["New applicants to review", 17], ["Open appeals", openCount, "appeals"]];
  return (
    <>
      <div className="ur-head"><div><h2>Hiring overview</h2><p>See what needs you today.</p></div><button type="button" className="ur-primary" onClick={() => notice("Creating jobs isn’t part of this demo.")}><Plus size={16} /> Create job</button></div>
      <section className="ur-card ur-attention"><strong>Needs attention</strong>
        {attention.map(([label, count, view]) => (
          <button type="button" key={label} data-t={view ? `attn-${view}` : undefined} onClick={() => (view ? update({ view: "appeals", toast: null }) : notice("That queue isn’t part of this demo."))}>
            {label} <em>{count}</em> <ArrowRight size={13} />
          </button>
        ))}
      </section>
      <div className="ur-stats">
        {stats.map(({ id, value, label, icon: Icon }) => (
          <button type="button" className="ur-card ur-stat" key={id} data-t={`stat-${id}`} onClick={() => notice("Drill-downs aren’t part of this demo.")}>
            <span><Icon size={20} /></span><strong>{value}</strong><small>{label}</small><ArrowUpRight size={13} />
          </button>
        ))}
      </div>
      <div className="ur-two">
        <section className="ur-card"><h3>Hiring pipeline</h3><p>Candidate distribution across all jobs</p>
          {PIPELINE.map(([stage, count]) => <div className="ur-bar" key={stage}><span>{stage}</span><i><b style={{ width: `${(count / 17) * 100}%` }} /></i><em>{count}</em></div>)}
        </section>
        <section className="ur-card"><h3>Upcoming interviews</h3><p>Your next scheduled conversations</p>
          {INTERVIEWS.map(([month, day, title, who]) => <div className="ur-interview" key={title + who}><time><small>{month}</small>{day}</time><div><strong>{title}</strong><small>{who}</small></div><ChevronRight size={15} /></div>)}
        </section>
      </div>
    </>
  );
}

const AREAS = [
  { id: "insights", title: "Human Review Insights", text: "See how often people review or override AI-assisted hiring recommendations.", records: 3, icon: SearchCheck },
  { id: "history", title: "Decision History", text: "Look up past hiring decisions and who made them.", records: 3, icon: History },
  { id: "appeals", title: "Appeals", text: "Answer candidates who dispute a decision. Open appeals need a reply.", records: 4, icon: Scale },
  { id: "providers", title: "Service Providers", text: "List the vendors that handle candidate data for you.", records: 3, icon: Users2 },
  { id: "impact", title: "Impact Testing", text: "Check hiring results for unfair differences between groups.", records: 3, icon: BarChart3 },
  { id: "notices", title: "Candidate Notices", text: "Edit the notices candidates see when AI is used in hiring.", records: 0, icon: FileText },
  { id: "retention", title: "Retention", text: "Choose how long candidate data is kept before it is deleted.", records: 6, icon: Database },
  { id: "duties", title: "Employer Duties", text: "Read what the law expects of you as an employer.", records: 3, icon: ClipboardList },
] as const;

export function ComplianceScreen({ state, update, notice }: Props) {
  return (
    <>
      <div className="ur-head"><div><h2>Compliance Center</h2><p>Manage compliance reviews, records, and employer responsibilities.</p></div></div>
      <div className="ur-areas">
        {AREAS.map(({ id, title, text, records, icon: Icon }) => (
          <button
            type="button"
            key={id}
            data-t={`card-${id}`}
            className={`ur-card ur-area${state.hover === id ? " is-hover" : ""}`}
            onClick={() => (id === "appeals" || id === "retention" ? update({ view: id, hover: null }) : notice(`${title} isn’t part of this demo.`))}
          >
            <span className="ur-area-icon"><Icon size={22} /></span><em>{records} records</em>
            <strong>{title}</strong><small>{text}</small><b>Open <ArrowRight size={14} /></b>
          </button>
        ))}
      </div>
    </>
  );
}

const APPEALS = [
  { id: 1, who: "Jordan Ellis", role: "Senior Backend Engineer", decision: "Screening: not advanced", message: "I think my résumé was screened out because of a gap in my work history. Could someone take another look?" },
  { id: 2, who: "Priya Raman", role: "Product Designer", decision: "AI pre-screening: below threshold", message: "My portfolio link may not have loaded during pre-screening. Please review it again." },
  { id: 3, who: "Marcus Webb", role: "Data Analyst", decision: "Assessment: not advanced", message: "Closed after review." },
  { id: 4, who: "Lena Okafor", role: "QA Engineer", decision: "Interview: not advanced", message: "Closed after review." },
] as const;

export function AppealsScreen({ state, update }: Props) {
  const selected = APPEALS.find(({ id }) => id === state.openAppeal);
  const statusOf = (id: number) => (OPEN_APPEALS.includes(id) && !state.replies[id] ? "Open" : "Answered");
  const reply = selected && state.replies[selected.id];
  return (
    <>
      <div className="ur-head"><div><h2>Appeals</h2><p>Answer candidates who dispute a decision. Open appeals need a reply.</p></div></div>
      <div className={`ur-appeals${selected ? " has-detail" : ""}`}>
        <section className="ur-card ur-table">
          <div className="ur-row ur-row-head"><span>Candidate</span><span>Decision disputed</span><span>Status</span></div>
          {APPEALS.map(({ id, who, role, decision }) => (
            <button type="button" key={id} data-t={`appeal-${id}`} className={`ur-row${state.openAppeal === id ? " is-selected" : ""}`} onClick={() => update({ openAppeal: id, reply: "", toast: null })}>
              <span><strong>{who}</strong><small>{role}</small></span><span>{decision}</span>
              <span><i className={`ur-status ${statusOf(id) === "Open" ? "is-open" : "is-done"}`}>{statusOf(id)}</i></span>
            </button>
          ))}
        </section>
        {selected && (
          <section className="ur-card ur-detail">
            <h3>{selected.who}</h3><small>{selected.role} · {selected.decision}</small>
            <blockquote>{selected.message}</blockquote>
            {statusOf(selected.id) === "Answered" ? (
              <p className="ur-answered"><Check size={15} /> {reply ? `You replied: “${reply}”` : "This appeal has been answered."}</p>
            ) : (
              <>
                <label htmlFor="ur-reply">Your reply</label>
                <textarea id="ur-reply" data-t="reply-box" value={state.reply} placeholder="Write a reply to the candidate…" onChange={(event) => update({ reply: event.target.value })} />
                <button type="button" className="ur-primary" data-t="send-reply" disabled={!state.reply.trim()} onClick={() => update({ replies: { ...state.replies, [selected.id]: state.reply.trim() }, toast: "Reply sent. Appeal marked as answered." })}>Send reply</button>
              </>
            )}
          </section>
        )}
      </div>
    </>
  );
}

const RETENTION_ROWS = [
  { id: "applications", label: "Applications", hint: "Submitted forms and answers" },
  { id: "resumes", label: "Résumés", hint: "Uploaded files and parsed text" },
  { id: "notes", label: "Interview notes", hint: "Reviewer notes and scorecards" },
  { id: "assessments", label: "Assessment results", hint: "Scores and submissions" },
  { id: "checks", label: "Background check reports", hint: "Reports from vendors" },
  { id: "pool", label: "Talent pool profiles", hint: "Candidates kept for future roles" },
] as const;

export function RetentionScreen({ state, update }: Props) {
  return (
    <>
      <div className="ur-head"><div><h2>Retention</h2><p>Choose how long candidate data is kept before it is deleted.</p></div>
        <button type="button" className="ur-primary" data-t="save-retention" onClick={() => update({ saved: true, toast: "Retention policy saved." })}>{state.saved ? "Saved" : "Save policy"}</button>
      </div>
      <section className="ur-card ur-table">
        <div className="ur-row ur-row-head ur-row-static"><span>Data</span><span>Keep for</span></div>
        {RETENTION_ROWS.map(({ id, label, hint }) => (
          <div className="ur-row ur-row-static" key={id}>
            <span><strong>{label}</strong><small>{hint}</small></span>
            <select data-t={`sel-${id}`} aria-label={`${label} retention`} value={state.retention[id]} onChange={(event) => update({ retention: { ...state.retention, [id]: Number(event.target.value) }, saved: false, toast: null })}>
              {RETENTION_MONTHS.map((months) => <option key={months} value={months}>{months} months</option>)}
            </select>
          </div>
        ))}
      </section>
    </>
  );
}
