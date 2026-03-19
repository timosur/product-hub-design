// =============================================================================
// UI Data Shapes — These define the data the components expect to receive
// =============================================================================

export interface ApiKey {
  id: string
  name: string
  maskedKey: string
  projectName: string
  createdAt: string
  lastUsedAt: string | null
  status: 'active' | 'revoked'
}

export interface ActivityEntry {
  id: string
  timestamp: string
  actor: string
  action: string
}

export interface Project {
  id: string
  name: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface SettingsProps {
  /** API keys to display in the keys table */
  apiKeys: ApiKey[]
  /** Activity log entries sorted newest-first */
  activityEntries: ActivityEntry[]
  /** Available projects for scoping new keys */
  projects: Project[]
  /** Called when user creates a new API key */
  onCreate?: (name: string, projectId: string) => void
  /** Called when user revokes an existing API key */
  onRevoke?: (id: string) => void
  /** Called when user copies a key value to clipboard */
  onCopy?: (id: string) => void
}
