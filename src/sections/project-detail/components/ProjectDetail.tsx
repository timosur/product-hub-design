import { useState, useMemo, useRef } from "react";
import type {
  ProjectDetailProps,
  Ticket,
  TicketStatus,
  TicketType,
  Developer,
  Plan,
  ActivityEntry,
  Comment,
} from "@/../product/sections/project-detail/types";
import {
  Search,
  Plus,
  ChevronDown,
  ChevronRight,
  FileText,
  X,
  GripVertical,
  FolderKanban,
  Bug,
  User,
  ClipboardList,
  Activity,
  Trash2,
  MessageSquare,
  Send,
  AlertCircle,
  Info,
  Pencil,
  Check,
} from "lucide-react";

/* ─── Constants ───────────────────────────────────────────────────────── */

const KANBAN_COLUMNS: TicketStatus[] = [
  "Open",
  "Ready",
  "In Progress",
  "In Review",
  "Done",
  "Deployed",
];

const COLUMN_COLORS: Record<TicketStatus, string> = {
  Open: "bg-zinc-400",
  Ready: "bg-cyan-400",
  "In Progress": "bg-amber-400",
  "In Review": "bg-violet-400",
  Done: "bg-emerald-400",
  Deployed: "bg-blue-400",
};

/* ─── Helpers ─────────────────────────────────────────────────────────── */

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function roleColor(role: string): string {
  const map: Record<string, string> = {
    Human: "bg-cyan-600",
    Requirements: "bg-violet-600",
    Architect: "bg-amber-600",
    Frontend: "bg-emerald-600",
    Backend: "bg-blue-600",
    QA: "bg-rose-600",
  };
  return map[role] || "bg-zinc-600";
}

function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/* ─── PRD Panel ───────────────────────────────────────────────────────── */

function PRDPanel({ content }: { content: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-zinc-200 dark:border-zinc-700/60 bg-white dark:bg-zinc-800/30">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
      >
        {expanded ? (
          <ChevronDown className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
        ) : (
          <ChevronRight className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
        )}
        <FileText className="w-4 h-4 text-cyan-500" strokeWidth={1.5} />
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Product Requirements Document
        </span>
        <span className="text-xs text-zinc-400 dark:text-zinc-500 ml-auto">
          {expanded ? "collapse" : "expand"}
        </span>
      </button>
      {expanded && (
        <div className="px-6 pb-5 border-t border-zinc-100 dark:border-zinc-700/40">
          <div
            className="prose prose-sm dark:prose-invert max-w-none pt-4 prose-headings:font-semibold prose-h1:text-lg prose-h2:text-base prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-li:text-zinc-600 dark:prose-li:text-zinc-400 prose-strong:text-zinc-800 dark:prose-strong:text-zinc-200"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            {content.split("\n").map((line, i) => {
              if (line.startsWith("# "))
                return (
                  <h1 key={i} className="mt-0">
                    {line.slice(2)}
                  </h1>
                );
              if (line.startsWith("## "))
                return (
                  <h2 key={i} className="mt-4">
                    {line.slice(3)}
                  </h2>
                );
              if (line.startsWith("- ")) {
                const text = line.slice(2);
                const boldMatch = text.match(/^\*\*(.+?)\*\*\s*—?\s*(.*)/);
                if (boldMatch) {
                  return (
                    <li key={i}>
                      <strong>{boldMatch[1]}</strong>
                      {boldMatch[2] ? ` — ${boldMatch[2]}` : ""}
                    </li>
                  );
                }
                return <li key={i}>{text}</li>;
              }
              if (line.trim() === "") return <br key={i} />;
              return <p key={i}>{line}</p>;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Ticket Card ─────────────────────────────────────────────────────── */

function TicketCard({
  ticket,
  developer,
  onClick,
  onDragStart,
}: {
  ticket: Ticket;
  developer?: Developer;
  onClick?: () => void;
  onDragStart?: (e: React.DragEvent) => void;
}) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onClick={onClick}
      className="bg-white dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/50 p-3 cursor-pointer hover:border-cyan-500/40 dark:hover:border-cyan-500/30 transition-all group shadow-sm hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span
          className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500"
          style={{ fontFamily: "'Fira Code', monospace" }}
        >
          {ticket.id}
        </span>
        <span
          className={`text-[10px] font-medium px-1.5 py-0.5 ${ticket.type === "Feature"
            ? "bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300"
            : "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300"
            }`}
        >
          {ticket.type}
        </span>
      </div>
      <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
        {ticket.title}
      </p>
      <div className="flex items-center justify-between">
        {developer ? (
          <div className="flex items-center gap-1.5" title={developer.name}>
            <div
              className={`w-5 h-5 ${roleColor(
                developer.role
              )} flex items-center justify-center`}
            >
              <span className="text-[8px] font-bold text-white">
                {getInitials(developer.name)}
              </span>
            </div>
            <span className="text-[11px] text-zinc-400 dark:text-zinc-500 truncate max-w-[90px]">
              {developer.name}
            </span>
          </div>
        ) : (
          <span className="text-[11px] text-zinc-300 dark:text-zinc-600 italic">
            Unassigned
          </span>
        )}
        <GripVertical
          className="w-3 h-3 text-zinc-300 dark:text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity"
          strokeWidth={1.5}
        />
      </div>
    </div>
  );
}

/* ─── Kanban Column ───────────────────────────────────────────────────── */

function KanbanColumn({
  status,
  tickets,
  developers,
  onClickTicket,
  onDrop,
  onDragStart,
  onDragOver,
}: {
  status: TicketStatus;
  tickets: Ticket[];
  developers: Developer[];
  onClickTicket?: (ticketId: string) => void;
  onDrop?: (e: React.DragEvent) => void;
  onDragStart?: (e: React.DragEvent, ticketId: string) => void;
  onDragOver?: (e: React.DragEvent) => void;
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const devMap = useMemo(
    () => Object.fromEntries(developers.map((d) => [d.id, d])),
    [developers]
  );

  return (
    <div
      className={`flex flex-col min-w-[220px] w-[220px] shrink-0 transition-colors ${isDragOver
        ? "bg-cyan-50/50 dark:bg-cyan-950/20"
        : "bg-zinc-50/50 dark:bg-zinc-900/30"
        }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
        onDragOver?.(e);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragOver(false);
        onDrop?.(e);
      }}
    >
      {/* Column header */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-zinc-200 dark:border-zinc-700/40 shrink-0">
        <div className={`w-2 h-2 ${COLUMN_COLORS[status]}`} />
        <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300 uppercase tracking-wider">
          {status}
        </span>
        <span
          className="text-[10px] text-zinc-400 dark:text-zinc-500 ml-auto"
          style={{ fontFamily: "'Fira Code', monospace" }}
        >
          {tickets.length}
        </span>
      </div>

      {/* Cards */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {tickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            developer={
              ticket.assigneeId ? devMap[ticket.assigneeId] : undefined
            }
            onClick={() => onClickTicket?.(ticket.id)}
            onDragStart={(e) => onDragStart?.(e, ticket.id)}
          />
        ))}
        {tickets.length === 0 && (
          <div className="py-8 text-center">
            <span className="text-xs text-zinc-300 dark:text-zinc-600">
              No tickets
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Create Ticket Modal ─────────────────────────────────────────────── */

function CreateTicketModal({
  open,
  projectPrefix,
  onClose,
  onCreate,
}: {
  open: boolean;
  projectPrefix: string;
  onClose: () => void;
  onCreate?: (data: {
    title: string;
    type: TicketType;
    content: string;
  }) => void;
}) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<TicketType>("Feature");
  const [content, setContent] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onCreate?.({ title: title.trim(), type, content });
      setTitle("");
      setType("Feature");
      setContent("");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100 dark:border-zinc-800">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            New Ticket
          </h2>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Type selector */}
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Type
            </label>
            <div className="flex gap-2">
              {(["Feature", "Bug"] as TicketType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-colors ${type === t
                    ? t === "Feature"
                      ? "bg-cyan-500 text-zinc-950"
                      : "bg-amber-500 text-zinc-950"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                    }`}
                >
                  {t === "Feature" ? (
                    <FolderKanban className="w-3.5 h-3.5" strokeWidth={1.5} />
                  ) : (
                    <Bug className="w-3.5 h-3.5" strokeWidth={1.5} />
                  )}
                  {t}
                </button>
              ))}
            </div>
          </div>
          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={`${projectPrefix}-X: Short description`}
              className="w-full h-10 px-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
              autoFocus
            />
          </div>
          {/* Description */}
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Description
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Markdown spec or bug report..."
              rows={5}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors resize-none"
              style={{ fontFamily: "'Fira Code', monospace", fontSize: "13px" }}
            />
          </div>
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-10 text-sm font-medium text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="flex-1 h-10 text-sm font-medium bg-cyan-500 text-zinc-950 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Ticket Detail Modal ─────────────────────────────────────────────── */

function TicketDetailModal({
  ticket,
  plan,
  developer,
  developers,
  activities,
  comments,
  onClose,
  onDelete,
  onAssign,
  onAddComment,
  onUpdateSpec,
  onUpdatePlan,
}: {
  ticket: Ticket | null;
  plan?: Plan;
  developer?: Developer;
  developers: Developer[];
  activities: ActivityEntry[];
  comments: Comment[];
  onClose: () => void;
  onDelete?: (ticketId: string) => void;
  onAssign?: (ticketId: string, developerId: string | null) => void;
  onAddComment?: (ticketId: string, content: string) => void;
  onUpdateSpec?: (ticketId: string, content: string) => void;
  onUpdatePlan?: (ticketId: string, content: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<"spec" | "plan" | "comments" | "activity">(
    "spec"
  );
  const [assigneeMenuOpen, setAssigneeMenuOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [editingSpec, setEditingSpec] = useState(false);
  const [specDraft, setSpecDraft] = useState("");
  const [editingPlan, setEditingPlan] = useState(false);
  const [planDraft, setPlanDraft] = useState("");

  if (!ticket) return null;

  const devMap = Object.fromEntries(developers.map((d) => [d.id, d]));

  const tabs = [
    { id: "spec" as const, label: "Spec", icon: ClipboardList },
    { id: "plan" as const, label: "Plan", icon: FileText },
    { id: "comments" as const, label: "Comments", icon: MessageSquare, count: comments.length },
    { id: "activity" as const, label: "Activity", icon: Activity },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl max-h-[80vh] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 shrink-0">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs font-medium text-zinc-400 dark:text-zinc-500"
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                {ticket.id}
              </span>
              <span
                className={`text-[10px] font-medium px-1.5 py-0.5 ${ticket.type === "Feature"
                  ? "bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300"
                  : "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300"
                  }`}
              >
                {ticket.type}
              </span>
              <span
                className={`text-[10px] font-medium px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400`}
              >
                {ticket.status}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {ticket.title}
            </h2>
            <div className="flex items-center gap-3 mt-2">
              {/* Assignee dropdown */}
              <div className="relative">
                <button
                  onClick={() => setAssigneeMenuOpen(!assigneeMenuOpen)}
                  className="flex items-center gap-1.5 px-2 py-1 -ml-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors group"
                  title="Change assignee"
                >
                  {developer ? (
                    <>
                      <div
                        className={`w-5 h-5 ${roleColor(
                          developer.role
                        )} flex items-center justify-center`}
                      >
                        <span className="text-[8px] font-bold text-white">
                          {getInitials(developer.name)}
                        </span>
                      </div>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                        {developer.name}
                      </span>
                    </>
                  ) : (
                    <>
                      <User className="w-4 h-4 text-zinc-300 dark:text-zinc-600" strokeWidth={1.5} />
                      <span className="text-xs text-zinc-400 dark:text-zinc-500 italic group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                        Assign
                      </span>
                    </>
                  )}
                  <ChevronDown className="w-3 h-3 text-zinc-300 dark:text-zinc-600 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 transition-colors" strokeWidth={1.5} />
                </button>
                {assigneeMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setAssigneeMenuOpen(false)} />
                    <div className="absolute left-0 top-full mt-1 w-52 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-lg z-20 py-1 max-h-64 overflow-y-auto">
                      <button
                        onClick={() => {
                          onAssign?.(ticket.id, null);
                          setAssigneeMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors ${!ticket.assigneeId ? "text-cyan-600 dark:text-cyan-400" : "text-zinc-500 dark:text-zinc-400"
                          }`}
                      >
                        <User className="w-4 h-4 text-zinc-300 dark:text-zinc-600" strokeWidth={1.5} />
                        Unassigned
                      </button>
                      {developers.map((dev) => (
                        <button
                          key={dev.id}
                          onClick={() => {
                            onAssign?.(ticket.id, dev.id);
                            setAssigneeMenuOpen(false);
                          }}
                          className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors ${ticket.assigneeId === dev.id ? "text-cyan-600 dark:text-cyan-400" : "text-zinc-600 dark:text-zinc-300"
                            }`}
                        >
                          <div className={`w-5 h-5 ${roleColor(dev.role)} flex items-center justify-center shrink-0`}>
                            <span className="text-[8px] font-bold text-white">{getInitials(dev.name)}</span>
                          </div>
                          <span className="truncate">{dev.name}</span>
                          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 ml-auto shrink-0">{dev.role === "Human" ? "Human" : "Agent"}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <span className="text-xs text-zinc-300 dark:text-zinc-600">
                •
              </span>
              <span className="text-xs text-zinc-400 dark:text-zinc-500">
                Updated {formatRelativeTime(ticket.updatedAt)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 ml-4">
            <button
              onClick={() => onDelete?.(ticket.id)}
              className="w-7 h-7 flex items-center justify-center text-zinc-300 dark:text-zinc-600 hover:text-red-500 dark:hover:text-red-400 transition-colors"
              title="Delete ticket"
            >
              <Trash2 className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-zinc-100 dark:border-zinc-800 px-5 shrink-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${activeTab === tab.id
                ? "border-cyan-500 text-cyan-600 dark:text-cyan-400"
                : "border-transparent text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300"
                }`}
            >
              <tab.icon className="w-3.5 h-3.5" strokeWidth={1.5} />
              {tab.label}
              {"count" in tab && tab.count ? (
                <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 px-1.5 py-0.5 min-w-[20px] text-center" style={{ fontFamily: "'Fira Code', monospace" }}>
                  {tab.count}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === "spec" && (
            <div>
              <div className="flex items-center justify-end mb-3">
                {editingSpec ? (
                  <button
                    onClick={() => {
                      onUpdateSpec?.(ticket.id, specDraft);
                      setEditingSpec(false);
                    }}
                    className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-cyan-500 text-zinc-950 hover:bg-cyan-400 transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setSpecDraft(ticket.content);
                      setEditingSpec(true);
                    }}
                    className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Edit
                  </button>
                )}
              </div>
              {editingSpec ? (
                <textarea
                  value={specDraft}
                  onChange={(e) => setSpecDraft(e.target.value)}
                  className="w-full min-h-[300px] px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors resize-y"
                  style={{ fontFamily: "'Fira Code', monospace", fontSize: "13px" }}
                />
              ) : (
                <div
                  className="text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap leading-relaxed"
                  style={{
                    fontFamily: "'Fira Code', monospace",
                    fontSize: "13px",
                  }}
                >
                  {ticket.content}
                </div>
              )}
            </div>
          )}

          {activeTab === "plan" && (
            <div>
              {plan ? (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                      {plan.name}
                    </h3>
                    {editingPlan ? (
                      <button
                        onClick={() => {
                          onUpdatePlan?.(ticket.id, planDraft);
                          setEditingPlan(false);
                        }}
                        className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-cyan-500 text-zinc-950 hover:bg-cyan-400 transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setPlanDraft(plan.content);
                          setEditingPlan(true);
                        }}
                        className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Edit
                      </button>
                    )}
                  </div>
                  {editingPlan ? (
                    <textarea
                      value={planDraft}
                      onChange={(e) => setPlanDraft(e.target.value)}
                      className="w-full min-h-[300px] px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors resize-y"
                      style={{ fontFamily: "'Fira Code', monospace", fontSize: "13px" }}
                    />
                  ) : (
                    <div
                      className="text-sm text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap leading-relaxed space-y-1"
                      style={{
                        fontFamily: "'Fira Code', monospace",
                        fontSize: "13px",
                      }}
                    >
                      {plan.content.split("\n").map((line, i) => {
                        if (line.startsWith("> "))
                          return (
                            <div
                              key={i}
                              className="border-l-2 border-cyan-500 pl-3 text-cyan-600 dark:text-cyan-400 italic text-xs mb-2"
                            >
                              {line.slice(2)}
                            </div>
                          );
                        if (line.startsWith("## "))
                          return (
                            <h4
                              key={i}
                              className="font-semibold text-zinc-800 dark:text-zinc-200 mt-4 mb-1 text-sm"
                              style={{
                                fontFamily:
                                  "'Space Grotesk', system-ui, sans-serif",
                              }}
                            >
                              {line.slice(3)}
                            </h4>
                          );
                        if (line.includes("- [x]"))
                          return (
                            <div
                              key={i}
                              className="flex items-start gap-2 text-emerald-600 dark:text-emerald-400"
                            >
                              <span className="mt-0.5">✓</span>
                              <span className="line-through opacity-70">
                                {line.replace("- [x] ", "")}
                              </span>
                            </div>
                          );
                        if (line.includes("- [ ]"))
                          return (
                            <div
                              key={i}
                              className="flex items-start gap-2 text-zinc-600 dark:text-zinc-400"
                            >
                              <span className="mt-0.5 text-zinc-300 dark:text-zinc-600">
                                ○
                              </span>
                              <span>{line.replace("- [ ] ", "")}</span>
                            </div>
                          );
                        if (line.trim() === "") return <br key={i} />;
                        return (
                          <div key={i} className="text-zinc-500">
                            {line}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <ClipboardList
                    className="w-8 h-8 text-zinc-200 dark:text-zinc-700 mx-auto mb-3"
                    strokeWidth={1}
                  />
                  <p className="text-sm text-zinc-400 dark:text-zinc-500">
                    No implementation plan yet
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "comments" && (
            <div className="flex flex-col h-full">
              {/* Thread */}
              <div className="flex-1 space-y-4 mb-4">
                {comments.length > 0 ? (
                  comments.map((cmt) => {
                    const author = devMap[cmt.authorId];
                    const isHuman = author?.role === "Human";
                    return (
                      <div key={cmt.id} className="flex items-start gap-3">
                        {author ? (
                          <div
                            className={`w-7 h-7 ${roleColor(
                              author.role
                            )} flex items-center justify-center shrink-0 mt-0.5`}
                          >
                            <span className="text-[9px] font-bold text-white">
                              {getInitials(author.name)}
                            </span>
                          </div>
                        ) : (
                          <div className="w-7 h-7 bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
                            <User
                              className="w-3.5 h-3.5 text-zinc-400"
                              strokeWidth={1.5}
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                              {author?.name || "Unknown"}
                            </span>
                            <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                              {isHuman ? "Human" : "Agent"}
                            </span>
                            {cmt.type === "decision_request" && (
                              <span className="flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300">
                                <AlertCircle className="w-3 h-3" strokeWidth={1.5} />
                                Decision needed
                              </span>
                            )}
                            {cmt.type === "status_update" && (
                              <span className="flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300">
                                <Info className="w-3 h-3" strokeWidth={1.5} />
                                Status update
                              </span>
                            )}
                            <span className="text-[10px] text-zinc-300 dark:text-zinc-600 ml-auto">
                              {formatRelativeTime(cmt.createdAt)}
                            </span>
                          </div>
                          <div
                            className={`text-sm leading-relaxed whitespace-pre-wrap ${cmt.type === "decision_request"
                                ? "text-zinc-800 dark:text-zinc-200 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 p-3"
                                : "text-zinc-600 dark:text-zinc-400"
                              }`}
                          >
                            {cmt.content}
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-12 text-center">
                    <MessageSquare
                      className="w-8 h-8 text-zinc-200 dark:text-zinc-700 mx-auto mb-3"
                      strokeWidth={1}
                    />
                    <p className="text-sm text-zinc-400 dark:text-zinc-500">
                      No comments yet
                    </p>
                    <p className="text-xs text-zinc-300 dark:text-zinc-600 mt-1">
                      Start a conversation with the team
                    </p>
                  </div>
                )}
              </div>

              {/* Compose */}
              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3 mt-auto">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && commentText.trim()) {
                        onAddComment?.(ticket.id, commentText.trim());
                        setCommentText("");
                      }
                    }}
                    placeholder="Write a message…"
                    className="flex-1 h-9 px-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
                  />
                  <button
                    onClick={() => {
                      if (commentText.trim()) {
                        onAddComment?.(ticket.id, commentText.trim());
                        setCommentText("");
                      }
                    }}
                    disabled={!commentText.trim()}
                    className="h-9 w-9 flex items-center justify-center bg-cyan-500 text-zinc-950 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "activity" && (
            <div className="space-y-0">
              {activities.length > 0 ? (
                activities.map((act, i) => {
                  const actor = devMap[act.performedBy];
                  return (
                    <div
                      key={act.id}
                      className={`flex items-start gap-3 py-3 ${i > 0
                        ? "border-t border-zinc-100 dark:border-zinc-800/50"
                        : ""
                        }`}
                    >
                      {actor ? (
                        <div
                          className={`w-6 h-6 ${roleColor(
                            actor.role
                          )} flex items-center justify-center shrink-0 mt-0.5`}
                        >
                          <span className="text-[7px] font-bold text-white">
                            {getInitials(actor.name)}
                          </span>
                        </div>
                      ) : (
                        <div className="w-6 h-6 bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
                          <User
                            className="w-3 h-3 text-zinc-400"
                            strokeWidth={1.5}
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-zinc-700 dark:text-zinc-300">
                          {act.description}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-zinc-400 dark:text-zinc-500">
                            {actor?.name || "Unknown"}
                          </span>
                          <span className="text-xs text-zinc-300 dark:text-zinc-600">
                            •
                          </span>
                          <span className="text-xs text-zinc-400 dark:text-zinc-500">
                            {formatRelativeTime(act.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-12 text-center">
                  <Activity
                    className="w-8 h-8 text-zinc-200 dark:text-zinc-700 mx-auto mb-3"
                    strokeWidth={1}
                  />
                  <p className="text-sm text-zinc-400 dark:text-zinc-500">
                    No activity yet
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Main Component ──────────────────────────────────────────────────── */

export function ProjectDetail({
  project,
  prd,
  tickets,
  plans,
  developers,
  activityEntries,
  comments,
  onStatusChange,
  onViewTicket,
  onCreateTicket,
  onUpdateTicket,
  onDeleteTicket,
  onFilter,
  onAddComment,
  onUpdatePlan,
}: ProjectDetailProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<TicketType | "All">("All");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const dragTicketId = useRef<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const devMap = useMemo(
    () => Object.fromEntries(developers.map((d) => [d.id, d])),
    [developers]
  );
  const planMap = useMemo(
    () => Object.fromEntries(plans.map((p) => [p.ticketId, p])),
    [plans]
  );

  const filteredTickets = useMemo(() => {
    return tickets.filter((t) => {
      if (typeFilter !== "All" && t.type !== typeFilter) return false;
      if (
        searchQuery &&
        !t.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !t.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;
      return true;
    });
  }, [tickets, typeFilter, searchQuery]);

  const ticketsByStatus = useMemo(() => {
    const map: Record<TicketStatus, Ticket[]> = {
      Open: [],
      Ready: [],
      "In Progress": [],
      "In Review": [],
      Done: [],
      Deployed: [],
    };
    filteredTickets.forEach((t) => map[t.status].push(t));
    return map;
  }, [filteredTickets]);

  const selectedTicket = selectedTicketId
    ? tickets.find((t) => t.id === selectedTicketId) || null
    : null;

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onFilter?.(query, typeFilter);
  };

  const handleTypeFilter = (type: TicketType | "All") => {
    setTypeFilter(type);
    onFilter?.(searchQuery, type);
  };

  const handleDragStart = (e: React.DragEvent, ticketId: string) => {
    dragTicketId.current = ticketId;
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = (status: TicketStatus) => {
    if (dragTicketId.current) {
      onStatusChange?.(dragTicketId.current, status);
      dragTicketId.current = null;
    }
  };

  const handleViewTicket = (ticketId: string) => {
    setSelectedTicketId(ticketId);
    onViewTicket?.(ticketId);
  };

  return (
    <div
      className="h-full flex flex-col"
      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-4 shrink-0">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 bg-zinc-100 dark:bg-zinc-700/60 flex items-center justify-center">
            <span
              className="text-xs font-bold text-zinc-500 dark:text-zinc-300"
              style={{ fontFamily: "'Fira Code', monospace" }}
            >
              {project.prefix}
            </span>
          </div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            {project.name}
          </h1>
        </div>
      </div>

      {/* PRD Panel */}
      <div className="px-6 pb-4 shrink-0">
        <PRDPanel content={prd.content} />
      </div>

      {/* Filter bar */}
      <div className="px-6 pb-3 flex items-center gap-3 shrink-0 flex-wrap">
        {/* Type filter */}
        <div className="flex gap-1">
          {(["All", "Feature", "Bug"] as const).map((t) => (
            <button
              key={t}
              onClick={() => handleTypeFilter(t)}
              className={`px-2.5 py-1 text-xs font-medium transition-colors ${typeFilter === t
                ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                }`}
            >
              {t === "All" ? "All" : t === "Feature" ? "Features" : "Bugs"}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400"
            strokeWidth={1.5}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search tickets…"
            className="w-full h-8 pl-8 pr-3 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 ml-auto text-xs text-zinc-400 dark:text-zinc-500">
          <span
            style={{ fontFamily: "'Fira Code', monospace" }}
          >
            {filteredTickets.length} ticket{filteredTickets.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* New ticket button */}
        <button
          onClick={() => setShowCreateModal(true)}
          className="h-8 px-3 text-xs font-medium bg-cyan-500 text-zinc-950 hover:bg-cyan-400 transition-colors flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2} />
          New Ticket
        </button>
      </div>

      {/* Kanban board */}
      <div
        ref={boardRef}
        className="flex-1 overflow-x-auto overflow-y-hidden border-t border-zinc-200 dark:border-zinc-700/40"
      >
        <div className="flex h-full min-w-max">
          {KANBAN_COLUMNS.map((status, i) => (
            <div
              key={status}
              className={`${i > 0 ? "border-l border-zinc-200 dark:border-zinc-700/40" : ""
                }`}
            >
              <KanbanColumn
                status={status}
                tickets={ticketsByStatus[status]}
                developers={developers}
                onClickTicket={handleViewTicket}
                onDragStart={handleDragStart}
                onDrop={() => handleDrop(status)}
                onDragOver={(e) => e.preventDefault()}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      <CreateTicketModal
        open={showCreateModal}
        projectPrefix={project.prefix}
        onClose={() => setShowCreateModal(false)}
        onCreate={onCreateTicket}
      />
      <TicketDetailModal
        ticket={selectedTicket}
        plan={selectedTicket ? planMap[selectedTicket.id] : undefined}
        developer={
          selectedTicket?.assigneeId
            ? devMap[selectedTicket.assigneeId]
            : undefined
        }
        developers={developers}
        activities={activityEntries.filter(
          (a) => a.ticketId === selectedTicketId
        )}
        comments={(comments || []).filter(
          (c) => c.ticketId === selectedTicketId
        )}
        onClose={() => setSelectedTicketId(null)}
        onDelete={(id) => {
          onDeleteTicket?.(id);
          setSelectedTicketId(null);
        }}
        onAssign={(ticketId, developerId) => {
          onUpdateTicket?.(ticketId, { assigneeId: developerId });
        }}
        onAddComment={onAddComment}
        onUpdateSpec={(ticketId, content) => {
          onUpdateTicket?.(ticketId, { content });
        }}
        onUpdatePlan={onUpdatePlan}
      />
    </div>
  );
}
