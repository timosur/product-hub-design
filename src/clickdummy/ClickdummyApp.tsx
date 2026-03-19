import { Suspense, useMemo, useState, useCallback, useEffect, lazy } from "react";
import { AppShell } from "@/shell/components/AppShell";
import type { NavigationItem } from "@/shell/components/AppShell";
import { loadProductData } from "@/lib/product-loader";
import {
  getSectionScreenDesigns,
  loadScreenDesignComponent,
} from "@/lib/section-loader";
import { FolderKanban, FileText, Settings } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "projects-dashboard": <FolderKanban className="w-5 h-5" strokeWidth={1.5} />,
  "project-detail": <FileText className="w-5 h-5" strokeWidth={1.5} />,
  settings: <Settings className="w-5 h-5" strokeWidth={1.5} />,
};

export default function ClickdummyApp() {
  const productData = useMemo(() => loadProductData(), []);
  const sections = productData.roadmap?.sections ?? [];

  const [activeSectionId, setActiveSectionId] = useState(
    () => sections[0]?.id ?? ""
  );

  // Theme detection for direct URL access
  useEffect(() => {
    const theme = localStorage.getItem("theme") || "system";
    if (theme === "system") {
      const systemDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      document.documentElement.classList.toggle("dark", systemDark);
    } else {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, []);

  const navigationItems: NavigationItem[] = sections.map((section) => ({
    label: section.title,
    href: `/${section.id}`,
    icon: iconMap[section.id] || <FolderKanban className="w-5 h-5" strokeWidth={1.5} />,
    isActive: section.id === activeSectionId,
  }));

  const handleNavigate = useCallback(
    (href: string) => {
      const sectionId = href.startsWith("/") ? href.slice(1) : href;
      const matched = sections.find((s) => s.id === sectionId);
      if (matched) setActiveSectionId(matched.id);
    },
    [sections]
  );

  // Lazily load the active section's first screen design
  const ActiveComponent = useMemo(() => {
    const screenDesigns = getSectionScreenDesigns(activeSectionId);
    if (screenDesigns.length === 0) return null;

    const loader = loadScreenDesignComponent(
      activeSectionId,
      screenDesigns[0].name
    );
    if (!loader) return null;

    return lazy(async () => {
      try {
        const mod = await loader();
        if (mod?.default) return mod;
        return {
          default: () => <FallbackContent sectionId={activeSectionId} />,
        };
      } catch {
        return {
          default: () => <FallbackContent sectionId={activeSectionId} />,
        };
      }
    });
  }, [activeSectionId]);

  return (
    <AppShell
      navigationItems={navigationItems}
      user={{ name: "Alex Morgan" }}
      onNavigate={handleNavigate}
      onLogout={() => console.log("Logout")}
    >
      <Suspense fallback={<LoadingSkeleton />}>
        {ActiveComponent ? (
          <ActiveComponent />
        ) : (
          <FallbackContent sectionId={activeSectionId} />
        )}
      </Suspense>
    </AppShell>
  );
}

function LoadingSkeleton() {
  return (
    <div className="p-8 animate-pulse space-y-4">
      <div className="h-8 bg-zinc-200 dark:bg-zinc-700 rounded w-1/3" />
      <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-2/3" />
      <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-1/2" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-32 bg-zinc-200 dark:bg-zinc-700 rounded-xl"
          />
        ))}
      </div>
    </div>
  );
}

function FallbackContent({ sectionId }: { sectionId: string }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] p-8">
      <div className="text-center">
        <p className="text-lg font-medium text-zinc-600 dark:text-zinc-400">
          No screen design found for &ldquo;{sectionId}&rdquo;
        </p>
        <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1">
          Use the <code className="text-cyan-500">@07-design-screen</code>{" "}
          agent to create one.
        </p>
      </div>
    </div>
  );
}
