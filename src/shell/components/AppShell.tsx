import { useState, useCallback, useEffect, useRef } from "react";
import { MainNav } from "./MainNav";
import { UserMenu } from "./UserMenu";
import { Menu, X } from "lucide-react";

export interface NavigationItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  isActive?: boolean;
}

export interface AppShellProps {
  children: React.ReactNode;
  navigationItems: NavigationItem[];
  user?: { name: string; avatarUrl?: string };
  onNavigate?: (href: string) => void;
  onLogout?: () => void;
}

export function AppShell({
  children,
  navigationItems,
  user,
  onNavigate,
  onLogout,
}: AppShellProps) {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  const handleNavigate = useCallback(
    (href: string) => {
      onNavigate?.(href);
      setMobileOpen(false);
    },
    [onNavigate]
  );

  // Close mobile menu on escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setSidebarExpanded(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setSidebarExpanded(false);
    }, 150);
  };

  return (
    <div
      className="h-screen flex overflow-hidden bg-zinc-50 dark:bg-zinc-900"
      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
    >
      {/* Desktop sidebar rail */}
      <aside
        ref={sidebarRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`
          hidden md:flex flex-col shrink-0 bg-zinc-950 border-r border-zinc-800
          transition-all duration-200 ease-out relative z-30
          ${sidebarExpanded ? "w-60" : "w-16"}
        `}
      >
        {/* Logo / App title */}
        <div className="h-14 flex items-center px-4 border-b border-zinc-800/50 shrink-0">
          <div className="w-8 h-8 bg-cyan-500 flex items-center justify-center shrink-0">
            <span
              className="text-zinc-950 font-bold text-sm"
              style={{ fontFamily: "'Fira Code', monospace" }}
            >
              PH
            </span>
          </div>
          <span
            className={`
              ml-3 text-sm font-semibold text-zinc-100 whitespace-nowrap overflow-hidden
              transition-opacity duration-200
              ${sidebarExpanded ? "opacity-100" : "opacity-0 w-0"}
            `}
          >
            Product Hub
          </span>
        </div>

        {/* Navigation */}
        <div className="flex-1 py-3 overflow-hidden">
          <MainNav
            items={navigationItems}
            expanded={sidebarExpanded}
            onNavigate={handleNavigate}
          />
        </div>

        {/* User menu */}
        <div className="border-t border-zinc-800/50 p-2">
          <UserMenu
            user={user}
            expanded={sidebarExpanded}
            onLogout={onLogout}
          />
        </div>
      </aside>

      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile slide-in drawer */}
      <aside
        className={`
          md:hidden fixed inset-y-0 left-0 w-64 bg-zinc-950 z-50
          flex flex-col transition-transform duration-200 ease-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Mobile header */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-zinc-800/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-cyan-500 flex items-center justify-center">
              <span
                className="text-zinc-950 font-bold text-sm"
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                PH
              </span>
            </div>
            <span className="text-sm font-semibold text-zinc-100">
              Product Hub
            </span>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Mobile navigation */}
        <div className="flex-1 py-3 overflow-y-auto">
          <MainNav
            items={navigationItems}
            expanded={true}
            onNavigate={handleNavigate}
          />
        </div>

        {/* Mobile user menu */}
        <div className="border-t border-zinc-800/50 p-2">
          <UserMenu user={user} expanded={true} onLogout={onLogout} />
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="md:hidden h-14 flex items-center px-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shrink-0">
          <button
            onClick={() => setMobileOpen(true)}
            className="w-9 h-9 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors -ml-1"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <div className="ml-3 flex items-center gap-2">
            <div className="w-6 h-6 bg-cyan-500 flex items-center justify-center">
              <span
                className="text-zinc-950 font-bold text-[10px]"
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                PH
              </span>
            </div>
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Product Hub
            </span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

export default AppShell;
