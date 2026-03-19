import { useState } from "react";
import type { ProjectsDashboardProps, Project } from "@/../product/sections/projects-dashboard/types";
import {
  Search,
  Plus,
  Trash2,
  FolderKanban,
  Bug,
  MoreVertical,
  Layers,
} from "lucide-react";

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

/* ─── Create Project Modal ────────────────────────────────────────────── */

function CreateProjectModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate?: (data: { name: string; prefix: string }) => void;
}) {
  const [name, setName] = useState("");
  const [prefix, setPrefix] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && prefix.trim()) {
      onCreate?.({ name: name.trim(), prefix: prefix.trim().toUpperCase() });
      setName("");
      setPrefix("");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-2xl p-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
          New Project
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
          Create an isolated container for your product data.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Project Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My App"
              className="w-full h-10 px-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Prefix
            </label>
            <input
              type="text"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value.toUpperCase().slice(0, 4))}
              placeholder="APP"
              maxLength={4}
              className="w-full h-10 px-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm font-mono placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors uppercase"
              style={{ fontFamily: "'Fira Code', monospace" }}
            />
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
              Used in ticket IDs: {prefix || "???"}-1, {prefix || "???"}-2, …
            </p>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-10 text-sm font-medium text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim() || !prefix.trim()}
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

/* ─── Delete Confirmation Modal ───────────────────────────────────────── */

function DeleteConfirmModal({
  project,
  onClose,
  onConfirm,
}: {
  project: Project | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-2xl p-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
          Delete project
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
          Delete{" "}
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {project.name}
          </span>{" "}
          and all its data? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 h-10 text-sm font-medium text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 h-10 text-sm font-medium bg-red-600 text-white hover:bg-red-500 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Project Card ────────────────────────────────────────────────────── */

function ProjectCard({
  project,
  onNavigate,
  onDelete,
}: {
  project: Project;
  onNavigate?: (id: string) => void;
  onDelete?: (project: Project) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const totalTickets = project.featureCount + project.bugCount;

  return (
    <div
      onClick={() => onNavigate?.(project.id)}
      className="group relative bg-white dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/60 hover:border-cyan-500/50 dark:hover:border-cyan-500/30 shadow-sm hover:shadow-md cursor-pointer transition-all duration-150"
    >
      {/* Top accent line on hover */}
      <div className="absolute inset-x-0 top-0 h-px bg-transparent group-hover:bg-cyan-500 transition-colors" />

      <div className="p-5">
        {/* Header: prefix badge + menu */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-700/60 flex items-center justify-center shrink-0">
              <span
                className="text-xs font-bold text-zinc-500 dark:text-zinc-300"
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                {project.prefix}
              </span>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {project.name}
              </h3>
              <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">
                {formatRelativeTime(project.updatedAt)}
              </p>
            </div>
          </div>

          {/* Context menu button */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen(!menuOpen);
              }}
              className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 opacity-0 group-hover:opacity-100 transition-all"
            >
              <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
            </button>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                  }}
                />
                <div className="absolute right-0 top-full mt-1 w-36 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-lg z-20 py-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuOpen(false);
                      onDelete?.(project);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-4 pt-3 border-t border-zinc-100 dark:border-zinc-700/40">
          <div className="flex items-center gap-1.5">
            <FolderKanban
              className="w-3.5 h-3.5 text-cyan-500"
              strokeWidth={1.5}
            />
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              <span
                className="font-medium"
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                {project.featureCount}
              </span>{" "}
              features
            </span>
          </div>
          {project.bugCount > 0 && (
            <div className="flex items-center gap-1.5">
              <Bug
                className="w-3.5 h-3.5 text-amber-500"
                strokeWidth={1.5}
              />
              <span className="text-xs text-zinc-600 dark:text-zinc-400">
                <span
                  className="font-medium"
                  style={{ fontFamily: "'Fira Code', monospace" }}
                >
                  {project.bugCount}
                </span>{" "}
                bugs
              </span>
            </div>
          )}
          {totalTickets === 0 && (
            <span className="text-xs text-zinc-400 dark:text-zinc-500 italic">
              No tickets yet
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Empty State ─────────────────────────────────────────────────────── */

function EmptyState({
  onCreate,
}: {
  onCreate?: (data: { name: string; prefix: string }) => void;
}) {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center justify-center py-24 px-6">
        <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-6">
          <Layers
            className="w-10 h-10 text-zinc-300 dark:text-zinc-600"
            strokeWidth={1}
          />
        </div>
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
          No projects yet
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center max-w-xs mb-6">
          Create your first project to start managing specs, features, and
          implementation plans.
        </p>
        <button
          onClick={() => setShowCreateModal(true)}
          className="h-10 px-5 text-sm font-medium bg-cyan-500 text-zinc-950 hover:bg-cyan-400 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          Create your first project
        </button>
      </div>
      <CreateProjectModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={onCreate}
      />
    </>
  );
}

/* ─── Main Dashboard Component ────────────────────────────────────────── */

export function ProjectsDashboard({
  projects,
  onNavigate,
  onCreate,
  onDelete,
  onSearch,
}: ProjectsDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch?.(query);
  };

  return (
    <div
      className="min-h-full"
      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Page header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              Projects
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {projects.length} project{projects.length !== 1 ? "s" : ""}
            </p>
          </div>
          {projects.length > 0 && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="h-9 px-4 text-sm font-medium bg-cyan-500 text-zinc-950 hover:bg-cyan-400 transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" strokeWidth={2} />
              <span className="hidden sm:inline">New Project</span>
            </button>
          )}
        </div>

        {/* Empty state */}
        {projects.length === 0 ? (
          <EmptyState onCreate={onCreate} />
        ) : (
          <>
            {/* Search bar */}
            <div className="relative mb-6">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
                strokeWidth={1.5}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search projects…"
                className="w-full h-10 pl-10 pr-4 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
              />
            </div>

            {/* Project grid */}
            {filteredProjects.length > 0 ? (
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onNavigate={onNavigate}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-sm text-zinc-400 dark:text-zinc-500">
                  No projects matching "
                  <span className="text-zinc-600 dark:text-zinc-300">
                    {searchQuery}
                  </span>
                  "
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modals */}
      <CreateProjectModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={onCreate}
      />
      <DeleteConfirmModal
        project={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete?.(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
