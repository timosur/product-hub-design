# Product Hub

## Description
Product Hub is a lightweight, self-hosted product management service that stores PRDs, feature specs, and implementation plans for software projects. It exposes a REST API and an MCP (Model Context Protocol) server so that AI coding agents in VS Code can read and write product data natively — replacing local markdown files with a centralized, multi-project source of truth.

## Problems & Solutions

### Problem 1: Scattered Product Data Across Repos
Each project keeps its own markdown files for PRDs, feature specs, and plans, leading to duplication, inconsistency, and no single source of truth. Product Hub centralizes all product data in one service, accessible from any repo via API or MCP tools.

### Problem 2: AI Agents Can't Access Product Context Natively
Coding agents in VS Code rely on local files or copy-pasted context to understand what to build. Product Hub exposes MCP tools over SSE so agents can read feature specs, update plan progress, and track status in real-time — no manual file management needed.

### Problem 3: No Structured Workflow for Agent-Driven Development
Moving from product idea → spec → architecture → implementation → QA lacks a shared data layer that agents and humans can both update. Product Hub provides the persistence layer with projects, features, and plans that map directly to the agentic coding workflow.

### Problem 4: Multi-Project Isolation
Running multiple private projects from a single development setup risks data leaking between contexts. Product Hub isolates each project's data completely, with API key scoping to ensure agents only access the project they're working on.

## Key Features
- **Project management** — Create, list, and manage projects; each project is an isolated container for one repo's product data
- **PRD storage** — Store and retrieve a single PRD (markdown) per project with full-replace updates
- **Feature specs** — Full CRUD for feature specs with auto-assigned sequential IDs (`{PREFIX}-1`, `{PREFIX}-2`, etc.)
- **Implementation plans** — CRUD for plans linked to features, with markdown task checklists and status tracking
- **MCP server** — All data operations exposed as MCP tools via SSE transport for native VS Code Copilot agent access
- **API key authentication** — Simple bearer token auth for both REST and MCP endpoints, scoped to projects
- **Feature status tracking** — Status lifecycle (Planned → In Progress → In Review → Deployed) with filtered listing
- **Search & filter** — List features and plans with status filters and text search across content
- **Webhook notifications** — Optional webhooks on data changes for CI/CD integration
- **Activity log** — Audit trail tracking who changed what and when
