import { AppShell } from "./components/AppShell";
import { FolderKanban, Settings } from "lucide-react";

export default function ShellPreview() {
  const navigationItems = [
    {
      label: "Projects",
      href: "/projects",
      icon: <FolderKanban className="w-5 h-5" strokeWidth={1.5} />,
      isActive: true,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: <Settings className="w-5 h-5" strokeWidth={1.5} />,
    },
  ];

  const user = {
    name: "Alex Morgan",
    avatarUrl: undefined,
  };

  return (
    <AppShell
      navigationItems={navigationItems}
      user={user}
      onNavigate={(href) => console.log("Navigate to:", href)}
      onLogout={() => console.log("Logout")}
    >
      <div className="p-8">
        <h1
          className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          Projects
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          Manage your product specs and implementation plans.
        </p>

        {/* Sample project cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "BudgetWise",
              prefix: "BW",
              features: 12,
              status: "Active",
            },
            {
              name: "DevNotes",
              prefix: "DN",
              features: 8,
              status: "Active",
            },
            {
              name: "HomeLab Ops",
              prefix: "HL",
              features: 5,
              status: "Planning",
            },
          ].map((project) => (
            <div
              key={project.prefix}
              className="border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 p-5 hover:border-cyan-400/50 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center">
                  <span
                    className="text-xs font-bold text-zinc-500 dark:text-zinc-300"
                    style={{ fontFamily: "'Fira Code', monospace" }}
                  >
                    {project.prefix}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    {project.name}
                  </h3>
                  <span className="text-xs text-zinc-400">
                    {project.features} features
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className={`w-1.5 h-1.5 ${project.status === "Active"
                      ? "bg-cyan-400"
                      : "bg-amber-400"
                    }`}
                />
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {project.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
