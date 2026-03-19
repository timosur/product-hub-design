# Data Shape

## Entities

### Project

An isolated container for one software project's product data. Has a display name and a short prefix used to generate ticket IDs (e.g. "APP", "BW").

### PRD

A single product requirements document per project, stored as markdown. Created implicitly when first written and replaced in full on updates.

### Ticket

A work item on the project's Kanban board. Has a type (Feature or Bug), a status that determines its Kanban lane (Open, Ready, In Progress, In Review, Done, Deployed), a sequential ID based on the project prefix (e.g. "APP-1"), and markdown content describing the spec or bug report. Can be assigned to a Member.

### Plan

An implementation plan linked 1:1 to a Ticket. Contains markdown with phased task checklists using checkboxes and status metadata. Describes how a ticket will be built.

### Developer

A person or agent that can be assigned to tickets. Has a name, role (e.g. Human, Requirements, Architect, Frontend, Backend, QA), and an optional avatar. Represents both the human user and the various AI coding agents that work on the project.

### ApiKey

An authentication token scoped to a single Project. Used by both the REST API and MCP endpoints to authorize access. Each key grants access to exactly one project.

### ActivityEntry

A log record tracking a change to project data. Records what entity changed, what the action was, who performed it, and when. Provides an audit trail for product decisions.

## Relationships

- Project has one PRD
- Project has many Ticket
- Project has many Developer
- Project has many ApiKey
- Project has many ActivityEntry
- Ticket belongs to Project
- Ticket has one Plan
- Ticket can be assigned to one Developer
- Plan belongs to Ticket
- Developer belongs to Project
- ApiKey belongs to Project
- ActivityEntry belongs to Project
