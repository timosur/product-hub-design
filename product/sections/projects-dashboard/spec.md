# Projects Dashboard Specification

## Overview
The Projects Dashboard is the main entry point into Product Hub. It displays all projects as a card grid, letting users search, create new projects, and delete existing ones. Each project card surfaces key stats at a glance.

## User Flows
- Browse all projects as a responsive card grid
- Search/filter projects by name using a search bar
- Create a new project via a modal dialog with name and prefix fields
- Click a project card to navigate to the Project Detail view
- Delete a project via a confirmation dialog ("Delete X and all its data?")
- See an empty state with illustration and "Create your first project" CTA when no projects exist

## UI Requirements
- Card grid layout, responsive (1 column mobile, 2 tablet, 3 desktop)
- Each card shows: project name, prefix badge, last updated timestamp, ticket counts (by status or total)
- Search bar at the top of the project list for filtering by name
- "New Project" button in the header area opens a modal with name and prefix input fields
- Delete action accessible from each project card (e.g. dropdown or icon button) with a confirmation dialog
- Empty state with a visual illustration/icon and a prominent "Create your first project" call-to-action button

## Configuration
- shell: true
