import { useState } from "react";
import type { SettingsProps, ApiKey } from "@/../product/sections/settings/types";
import {
  Key,
  Plus,
  Copy,
  Check,
  X,
  Shield,
  ShieldOff,
  Activity,
  Bot,
  User,
  AlertTriangle,
  KeyRound,
} from "lucide-react";

/* ─── Helpers ─────────────────────────────────────────────────────────── */

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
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
  return formatDate(dateStr);
}

function isAgent(actor: string): boolean {
  return /agent|copilot|bot/i.test(actor);
}

/* ─── Revoke Confirmation Dialog ──────────────────────────────────────── */

function RevokeDialog({
  apiKey,
  onConfirm,
  onCancel,
}: {
  apiKey: ApiKey;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onCancel}
      />
      <div className="relative w-full max-w-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-red-500/10 dark:bg-red-500/20 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-500" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Revoke Key
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              This action cannot be undone.
            </p>
          </div>
        </div>

        <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-1">
          Revoke <span className="font-semibold text-zinc-900 dark:text-zinc-100">{apiKey.name}</span>?
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6" style={{ fontFamily: "'Fira Code', monospace" }}>
          {apiKey.maskedKey}
        </p>

        <div className="flex gap-2 justify-end">
          <button
            onClick={onCancel}
            className="h-9 px-4 text-sm font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="h-9 px-4 text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors"
          >
            Revoke
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Create Key Modal ────────────────────────────────────────────────── */

function CreateKeyModal({
  onClose,
  onCreate,
  projects,
}: {
  onClose: () => void;
  onCreate?: (name: string, projectId: string) => void;
  projects: { id: string; name: string }[];
}) {
  const [name, setName] = useState("");
  const [projectId, setProjectId] = useState(projects[0]?.id ?? "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId) return;
    onCreate?.(name.trim() || "Untitled Key", projectId);
    setName("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center">
              <KeyRound className="w-5 h-5 text-cyan-500" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Generate API Key
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Create a new bearer token for API or MCP access.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
            Key Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. CI Pipeline, Local Dev"
            className="w-full h-10 px-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            autoFocus
          />
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1.5 mb-5">
            Optional. Helps you identify this key later.
          </p>

          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
            Project
          </label>
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="w-full h-10 px-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-colors appearance-none"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1.5 mb-6">
            Key will be scoped to this project.
          </p>

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 text-sm font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-4 text-sm font-medium text-zinc-950 bg-cyan-500 hover:bg-cyan-400 transition-colors"
            >
              Generate
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── API Key Row ─────────────────────────────────────────────────────── */

function ApiKeyRow({
  apiKey,
  onCopy,
  onRevoke,
}: {
  apiKey: ApiKey;
  onCopy?: (id: string) => void;
  onRevoke?: (id: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const isRevoked = apiKey.status === "revoked";

  const handleCopy = () => {
    onCopy?.(apiKey.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <tr
      className={`
        border-b border-zinc-100 dark:border-zinc-800 last:border-b-0
        ${isRevoked ? "opacity-50" : ""}
      `}
    >
      {/* Name + Project */}
      <td className="py-3 pl-4 pr-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-8 h-8 flex items-center justify-center shrink-0 ${isRevoked
                ? "bg-zinc-100 dark:bg-zinc-800"
                : "bg-cyan-500/10 dark:bg-cyan-500/20"
              }`}
          >
            {isRevoked ? (
              <ShieldOff className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
            ) : (
              <Shield className="w-4 h-4 text-cyan-500" strokeWidth={1.5} />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
              {apiKey.name}
            </p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              {apiKey.projectName}
            </p>
          </div>
        </div>
      </td>

      {/* Masked Key */}
      <td className="py-3 pr-4 hidden sm:table-cell">
        <div className="flex items-center gap-2">
          <code
            className="text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800 px-2 py-1 border border-zinc-100 dark:border-zinc-700"
            style={{ fontFamily: "'Fira Code', monospace" }}
          >
            {apiKey.maskedKey}
          </code>
          {!isRevoked && (
            <button
              onClick={handleCopy}
              className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-cyan-500 transition-colors"
              title="Copy masked key"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-cyan-500" strokeWidth={2} />
              ) : (
                <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
              )}
            </button>
          )}
        </div>
      </td>

      {/* Created */}
      <td className="py-3 pr-4 hidden md:table-cell">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {formatDate(apiKey.createdAt)}
        </span>
      </td>

      {/* Last Used */}
      <td className="py-3 pr-4 hidden lg:table-cell">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {apiKey.lastUsedAt ? formatRelativeTime(apiKey.lastUsedAt) : (
            <span className="text-zinc-300 dark:text-zinc-600">—</span>
          )}
        </span>
      </td>

      {/* Status + Revoke */}
      <td className="py-3 pr-4 text-right">
        {isRevoked ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 dark:text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1">
            Revoked
          </span>
        ) : (
          <button
            onClick={() => onRevoke?.(apiKey.id)}
            className="text-xs font-medium text-red-500 hover:text-red-400 bg-red-500/5 hover:bg-red-500/10 px-2.5 py-1 transition-colors"
          >
            Revoke
          </button>
        )}
      </td>
    </tr>
  );
}

/* ─── Activity Entry ──────────────────────────────────────────────────── */

function ActivityItem({
  timestamp,
  actor,
  action,
}: {
  timestamp: string;
  actor: string;
  action: string;
}) {
  const agentActor = isAgent(actor);

  return (
    <div className="flex gap-4 group">
      {/* Timeline track */}
      <div className="flex flex-col items-center shrink-0">
        <div
          className={`w-8 h-8 flex items-center justify-center ${agentActor
              ? "bg-amber-500/10 dark:bg-amber-500/20"
              : "bg-cyan-500/10 dark:bg-cyan-500/20"
            }`}
        >
          {agentActor ? (
            <Bot className="w-4 h-4 text-amber-500" strokeWidth={1.5} />
          ) : (
            <User className="w-4 h-4 text-cyan-500" strokeWidth={1.5} />
          )}
        </div>
        <div className="w-px flex-1 bg-zinc-100 dark:bg-zinc-800 group-last:bg-transparent" />
      </div>

      {/* Content */}
      <div className="pb-6 pt-1 min-w-0">
        <p className="text-sm text-zinc-900 dark:text-zinc-100">
          {action}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span
            className={`text-xs font-medium ${agentActor
                ? "text-amber-600 dark:text-amber-400"
                : "text-cyan-600 dark:text-cyan-400"
              }`}
          >
            {actor}
          </span>
          <span className="text-zinc-300 dark:text-zinc-600 text-xs">·</span>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            {formatRelativeTime(timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Empty States ────────────────────────────────────────────────────── */

function EmptyKeys({ onCreate }: { onCreate?: () => void }) {
  return (
    <div className="py-16 flex flex-col items-center text-center">
      <div className="w-14 h-14 bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
        <Key className="w-7 h-7 text-zinc-300 dark:text-zinc-600" strokeWidth={1.5} />
      </div>
      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">
        No API keys
      </p>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-5 max-w-[240px]">
        Generate a bearer token to authenticate REST or MCP clients.
      </p>
      {onCreate && (
        <button
          onClick={onCreate}
          className="h-9 px-4 text-sm font-medium text-zinc-950 bg-cyan-500 hover:bg-cyan-400 transition-colors inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          Generate Key
        </button>
      )}
    </div>
  );
}

function EmptyActivity() {
  return (
    <div className="py-16 flex flex-col items-center text-center">
      <div className="w-14 h-14 bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
        <Activity className="w-7 h-7 text-zinc-300 dark:text-zinc-600" strokeWidth={1.5} />
      </div>
      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">
        No activity yet
      </p>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-[240px]">
        Actions performed by users and agents will appear here.
      </p>
    </div>
  );
}

/* ─── Main Component ──────────────────────────────────────────────────── */

export function Settings({
  apiKeys,
  activityEntries,
  projects,
  onCreate,
  onRevoke,
  onCopy,
}: SettingsProps) {
  const [activeTab, setActiveTab] = useState<"keys" | "activity">("keys");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<ApiKey | null>(null);

  const activeKeys = apiKeys.filter((k) => k.status === "active");
  const revokedKeys = apiKeys.filter((k) => k.status === "revoked");

  const tabs = [
    { id: "keys" as const, label: "API Keys", count: activeKeys.length },
    { id: "activity" as const, label: "Activity Log", count: activityEntries.length },
  ];

  return (
    <div
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
    >
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
          Settings
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Manage API access and review instance activity.
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex items-center gap-0 border-b border-zinc-200 dark:border-zinc-700 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              relative px-4 pb-3 pt-1 text-sm font-medium transition-colors
              ${activeTab === tab.id
                ? "text-cyan-600 dark:text-cyan-400"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              }
            `}
          >
            <span className="flex items-center gap-2">
              {tab.id === "keys" ? (
                <Key className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Activity className="w-4 h-4" strokeWidth={1.5} />
              )}
              {tab.label}
              <span
                className={`text-xs px-1.5 py-0.5 ${activeTab === tab.id
                    ? "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500"
                  }`}
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                {tab.count}
              </span>
            </span>
            {/* Active indicator */}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500" />
            )}
          </button>
        ))}
      </div>

      {/* ── API Keys Tab ──────────────────────────────────────────────── */}
      {activeTab === "keys" && (
        <div>
          {apiKeys.length > 0 ? (
            <>
              {/* Action bar */}
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                  {activeKeys.length} active{revokedKeys.length > 0 ? `, ${revokedKeys.length} revoked` : ""}
                </p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="h-9 px-4 text-sm font-medium text-zinc-950 bg-cyan-500 hover:bg-cyan-400 transition-colors inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  Generate Key
                </button>
              </div>

              {/* Keys table */}
              <div className="border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900/50">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50">
                      <th className="text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider py-2.5 px-4">
                        Name
                      </th>
                      <th className="text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider py-2.5 px-4 hidden sm:table-cell">
                        Key
                      </th>
                      <th className="text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider py-2.5 px-4 hidden md:table-cell">
                        Created
                      </th>
                      <th className="text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider py-2.5 px-4 hidden lg:table-cell">
                        Last Used
                      </th>
                      <th className="text-right text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider py-2.5 px-4">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="px-4">
                    {[...activeKeys, ...revokedKeys].map((key) => (
                      <ApiKeyRow
                        key={key.id}
                        apiKey={key}
                        onCopy={onCopy}
                        onRevoke={(id) => {
                          const target = apiKeys.find((k) => k.id === id);
                          if (target) setRevokeTarget(target);
                        }}
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Hint */}
              <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-3">
                Keys authenticate REST and MCP endpoints. Keep them secret.
              </p>
            </>
          ) : (
            <EmptyKeys onCreate={() => setShowCreateModal(true)} />
          )}
        </div>
      )}

      {/* ── Activity Log Tab ──────────────────────────────────────────── */}
      {activeTab === "activity" && (
        <div>
          {activityEntries.length > 0 ? (
            <div className="border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900/50 p-5 sm:p-6">
              {activityEntries.map((entry) => (
                <ActivityItem
                  key={entry.id}
                  timestamp={entry.timestamp}
                  actor={entry.actor}
                  action={entry.action}
                />
              ))}
            </div>
          ) : (
            <EmptyActivity />
          )}
        </div>
      )}

      {/* ── Modals ────────────────────────────────────────────────────── */}
      {showCreateModal && (
        <CreateKeyModal
          onClose={() => setShowCreateModal(false)}
          onCreate={onCreate}
          projects={projects}
        />
      )}

      {revokeTarget && (
        <RevokeDialog
          apiKey={revokeTarget}
          onConfirm={() => {
            onRevoke?.(revokeTarget.id);
            setRevokeTarget(null);
          }}
          onCancel={() => setRevokeTarget(null)}
        />
      )}
    </div>
  );
}
