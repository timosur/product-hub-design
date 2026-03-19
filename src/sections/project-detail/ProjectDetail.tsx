import data from "@/../product/sections/project-detail/data.json";
import { ProjectDetail } from "./components/ProjectDetail";

export default function ProjectDetailPreview() {
  return (
    <ProjectDetail
      project={data.project}
      prd={data.prd}
      tickets={data.tickets as import("@/../product/sections/project-detail/types").Ticket[]}
      plans={data.plans}
      developers={data.developers as import("@/../product/sections/project-detail/types").Developer[]}
      activityEntries={data.activityEntries as import("@/../product/sections/project-detail/types").ActivityEntry[]}
      comments={data.comments as import("@/../product/sections/project-detail/types").Comment[]}
      onStatusChange={(ticketId, newStatus) =>
        console.log("Status change:", ticketId, "→", newStatus)
      }
      onViewTicket={(id) => console.log("View ticket:", id)}
      onCreateTicket={(data) => console.log("Create ticket:", data)}
      onUpdateTicket={(id, updates) =>
        console.log("Update ticket:", id, updates)
      }
      onDeleteTicket={(id) => console.log("Delete ticket:", id)}
      onUpdatePRD={(content) => console.log("Update PRD:", content.slice(0, 50))}
      onUpdatePlan={(id, content) =>
        console.log("Update plan:", id, content.slice(0, 50))
      }
      onFilter={(query, type) => console.log("Filter:", query, type)}
      onAddComment={(ticketId, content) => console.log("Add comment:", ticketId, content)}
    />
  );
}
