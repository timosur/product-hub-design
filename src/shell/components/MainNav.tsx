import type { NavigationItem } from "./AppShell";

interface MainNavProps {
  items: NavigationItem[];
  expanded: boolean;
  onNavigate?: (href: string) => void;
}

export function MainNav({ items, expanded, onNavigate }: MainNavProps) {
  return (
    <nav className="flex flex-col gap-1 px-2">
      {items.map((item) => (
        <button
          key={item.href}
          onClick={() => onNavigate?.(item.href)}
          className={`
            relative flex items-center gap-3 h-10 px-2 transition-colors duration-150 group
            ${item.isActive
              ? "bg-zinc-800 text-cyan-400"
              : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50"
            }
          `}
          title={!expanded ? item.label : undefined}
        >
          {/* Active indicator bar */}
          {item.isActive && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-cyan-400" />
          )}

          {/* Icon */}
          <span className="w-8 h-8 flex items-center justify-center shrink-0">
            {item.icon}
          </span>

          {/* Label */}
          <span
            className={`
              text-sm font-medium whitespace-nowrap overflow-hidden
              transition-opacity duration-200
              ${expanded ? "opacity-100" : "opacity-0 w-0"}
            `}
          >
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
