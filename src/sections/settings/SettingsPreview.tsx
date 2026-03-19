import data from "@/../product/sections/settings/data.json";
import { Settings } from "./components/Settings";

export default function SettingsPreview() {
  return (
    <Settings
      apiKeys={data.apiKeys}
      activityEntries={data.activityEntries}
      projects={data.projects}
      onCreate={(name, projectId) => console.log("Create API key:", name, "for project:", projectId)}
      onRevoke={(id) => console.log("Revoke key:", id)}
      onCopy={(id) => console.log("Copy key:", id)}
    />
  );
}
