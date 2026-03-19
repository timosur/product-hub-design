// =============================================================================
// UI Data Shapes — These define the data the components expect to receive
// =============================================================================

export type TicketType = 'Feature' | 'Bug'

export type TicketStatus =
  | 'Open'
  | 'Ready'
  | 'In Progress'
  | 'In Review'
  | 'Done'
  | 'Deployed'

export type DeveloperRole =
  | 'Human'
  | 'Requirements'
  | 'Architect'
  | 'Frontend'
  | 'Backend'
  | 'QA'

export interface Developer {
  id: string
  name: string
  role: DeveloperRole
  avatarUrl: string | null
}

export interface Ticket {
  id: string
  title: string
  type: TicketType
  status: TicketStatus
  assigneeId: string | null
  content: string
  createdAt: string
  updatedAt: string
}

export interface Plan {
  id: string
  ticketId: string
  name: string
  content: string
}

export interface ActivityEntry {
  id: string
  ticketId: string
  action: 'created' | 'status_changed' | 'assigned' | 'plan_updated' | 'content_updated'
  description: string
  performedBy: string
  createdAt: string
}

export type CommentType = 'message' | 'status_update' | 'decision_request'

export interface Comment {
  id: string
  ticketId: string
  authorId: string
  content: string
  type: CommentType
  createdAt: string
}

export interface PRD {
  content: string
}

export interface ProjectContext {
  id: string
  name: string
  prefix: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface ProjectDetailProps {
  /** The current project context (name, prefix) */
  project: ProjectContext
  /** The project's PRD markdown content */
  prd: PRD
  /** All tickets for this project */
  tickets: Ticket[]
  /** Implementation plans keyed by ticket ID */
  plans: Plan[]
  /** All developers available for assignment */
  developers: Developer[]
  /** Activity log entries across all tickets */
  activityEntries: ActivityEntry[]
  /** Comments / conversations on tickets */
  comments: Comment[]
  /** Called when a ticket is moved to a new status (e.g. via drag-and-drop) */
  onStatusChange?: (ticketId: string, newStatus: TicketStatus) => void
  /** Called when the user opens a ticket detail */
  onViewTicket?: (ticketId: string) => void
  /** Called when the user creates a new ticket */
  onCreateTicket?: (data: { title: string; type: TicketType; content: string }) => void
  /** Called when the user updates a ticket's content or assignee */
  onUpdateTicket?: (ticketId: string, updates: Partial<Pick<Ticket, 'content' | 'assigneeId' | 'title'>>) => void
  /** Called when a ticket is deleted */
  onDeleteTicket?: (ticketId: string) => void
  /** Called when the PRD content is updated */
  onUpdatePRD?: (content: string) => void
  /** Called when the plan content is updated */
  onUpdatePlan?: (ticketId: string, content: string) => void
  /** Called when the search/filter changes */
  onFilter?: (query: string, type: TicketType | 'All') => void
  /** Called when the user posts a comment on a ticket */
  onAddComment?: (ticketId: string, content: string) => void
}
