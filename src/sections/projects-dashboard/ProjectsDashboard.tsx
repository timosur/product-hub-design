import data from "@/../product/sections/projects-dashboard/data.json";
import { ProjectsDashboard } from "./components/ProjectsDashboard";

export default function ProjectsDashboardPreview() {
  return (
    <ProjectsDashboard
      projects={data.projects}
      onNavigate={(id) => console.log("Navigate to project:", id)}
      onCreate={(data) => console.log("Create project:", data)}
      onDelete={(id) => console.log("Delete project:", id)}
      onSearch={(query) => console.log("Search:", query)}
    />
  );
}
