import { LogOut, ChevronUp } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface UserMenuProps {
  user?: { name: string; avatarUrl?: string };
  expanded: boolean;
  onLogout?: () => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function UserMenu({ user, expanded, onLogout }: UserMenuProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [dropdownOpen]);

  if (!user) return null;

  return (
    <div ref={menuRef} className="relative">
      {/* Dropdown (appears above) */}
      {dropdownOpen && (
        <div className="absolute bottom-full left-0 mb-1 w-48 bg-zinc-900 border border-zinc-700 shadow-lg py-1 z-50">
          <div className="px-3 py-2 border-b border-zinc-800">
            <p className="text-sm font-medium text-zinc-100 truncate">
              {user.name}
            </p>
          </div>
          <button
            onClick={() => {
              onLogout?.();
              setDropdownOpen(false);
            }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            Log out
          </button>
        </div>
      )}

      {/* Trigger */}
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="w-full flex items-center gap-3 px-2 py-2 hover:bg-zinc-800/50 transition-colors group"
      >
        {/* Avatar */}
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 object-cover shrink-0"
          />
        ) : (
          <div className="w-8 h-8 bg-zinc-700 flex items-center justify-center shrink-0">
            <span
              className="text-xs font-medium text-zinc-300"
              style={{ fontFamily: "'Fira Code', monospace" }}
            >
              {getInitials(user.name)}
            </span>
          </div>
        )}

        {/* Name + chevron */}
        <span
          className={`
            flex-1 text-left text-sm text-zinc-300 truncate
            transition-opacity duration-200
            ${expanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}
          `}
        >
          {user.name}
        </span>
        {expanded && (
          <ChevronUp
            className={`w-4 h-4 text-zinc-500 transition-transform ${dropdownOpen ? "rotate-180" : ""
              }`}
            strokeWidth={1.5}
          />
        )}
      </button>
    </div>
  );
}
