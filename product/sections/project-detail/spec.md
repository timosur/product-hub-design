# Project Detail Specification

## Overview
The Project Detail view is the core workspace for a single project. It presents the PRD in a collapsible panel at the top, followed by a full-width Kanban board where Feature and Bug tickets are organized by status. Users can drag tickets between lanes, create new tickets, and drill into ticket details via a modal with tabbed content.

## User Flows
- View the project's PRD in a collapsible panel at the top of the page
- Browse tickets on a 6-lane Kanban board (Open, Ready, In Progress, In Review, Done, Deployed)
- Drag and drop tickets between lanes to change their status
- Click a ticket card to open a detail modal with tabs for Spec, Plan, Comments, and Activity
- Create a new ticket via a modal dialog with title, type (Feature/Bug), and description fields
- Filter tickets by type (Feature/Bug) and search by title or content
- Edit ticket spec and plan content within the detail modal

## UI Requirements
- Collapsible PRD panel at the top showing the project's markdown PRD content; collapsed by default, expandable with a toggle
- Full-width horizontal Kanban board with 6 columns: Open, Ready, In Progress, In Review, Done, Deployed
- Each ticket card shows: ticket ID (e.g. "APP-1"), title, type badge (Feature or Bug), and assignee avatar
- Drag-and-drop support for moving tickets between Kanban lanes
- Ticket detail modal with four tabs: Spec (markdown content), Plan (task checklists), Comments (conversation thread with agents), Activity (change log)
- Comments tab shows a threaded conversation where users and agents can exchange messages; each comment displays the author avatar, name, timestamp, and a type badge for status updates and decision requests; a compose input at the bottom lets the user post new messages
- "New Ticket" button opens a creation modal with fields for title, type selector (Feature/Bug), and description
- Filter bar above the Kanban with type filter (All/Features/Bugs) and a search input for title/content matching
- Column headers show the lane name and a ticket count badge

## Configuration
- shell: true
