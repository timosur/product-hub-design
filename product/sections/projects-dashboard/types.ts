// =============================================================================
// UI Data Shapes — These define the data the components expect to receive
// =============================================================================

export interface Project {
  id: string
  name: string
  prefix: string
  featureCount: number
  bugCount: number
  createdAt: string
  updatedAt: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface ProjectsDashboardProps {
  /** The list of projects to display */
  projects: Project[]
  /** Called when the user clicks a project card to view its detail */
  onNavigate?: (projectId: string) => void
  /** Called when the user submits the create-project modal */
  onCreate?: (data: { name: string; prefix: string }) => void
  /** Called when the user confirms deletion of a project */
  onDelete?: (projectId: string) => void
  /** Called when the search input value changes */
  onSearch?: (query: string) => void
}
