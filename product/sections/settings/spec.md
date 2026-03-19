# Settings Specification

## Overview
Global settings page with two tabs: API Keys and Activity Log. API key management lets users generate, copy, and revoke bearer tokens used by REST and MCP clients. The activity log provides a read-only chronological record of actions across the instance. Authentication is handled externally by Authentik and is not part of this section.

## User Flows
- User navigates to Settings from the sidebar; the API Keys tab is shown by default
- User clicks "Create API Key", enters an optional name, and receives a newly generated key displayed once for copying
- User copies a key value to the clipboard via a copy button
- User revokes an existing key via a confirmation dialog
- User switches to the Activity Log tab to view a chronological list of recent actions
- User scrolls through activity entries showing who performed each action, what changed, and when

## UI Requirements
- Horizontal tab bar at the top of the page with two tabs: "API Keys" and "Activity Log"
- API Keys tab displays a table with columns: Name, Key (masked, e.g. `ph_****…abc`), Created, Last Used, and a Revoke action button
- "Create API Key" button above the table opens an inline form or modal with a name field and generate action
- Newly created key is shown in full exactly once with a prominent copy button and a warning that it won't be shown again
- Copy-to-clipboard button on each key row copies the masked version; full key only available at creation time
- Revoke button triggers a confirmation dialog before permanently disabling the key
- Activity Log tab shows a vertical timeline/list of entries, each with: timestamp, actor (user or agent name), and action description (e.g. "Created feature PRD-3")
- Activity log entries are sorted newest-first
- Empty states for both tabs when no keys or activity entries exist

## Configuration
- shell: true
