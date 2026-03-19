# Application Shell Specification

## Overview

Product Hub uses a collapsible sidebar rail navigation — an icon-only vertical bar on the left that expands on hover to reveal labels. The design evokes a command-center aesthetic: sharp corners, cyan accents on active states, zinc neutral backgrounds, and Space Grotesk typography throughout.

## Navigation Structure

- Projects → Projects Dashboard (project list, default view)
- Settings → Settings (API keys, activity log, auth config)

## User Menu

Bottom of sidebar. Shows user avatar (initials fallback) and name when expanded. Dropdown with logout action.

## Layout Pattern

Collapsible sidebar rail:
- **Collapsed state:** 64px wide, icon-only, always visible on desktop
- **Expanded state:** 240px wide on hover, shows icons + labels + section header
- Content area fills the remaining width

## Responsive Behavior

- **Desktop (lg+):** Sidebar rail always visible, expands on hover
- **Tablet (md):** Sidebar rail always visible, same as desktop
- **Mobile (<md):** Sidebar hidden, hamburger icon in top-left reveals a slide-in drawer overlay

## Design Notes

- Active nav item: cyan-400 icon + left border indicator, zinc-800 background
- Hover: zinc-800/50 background
- Sidebar background: zinc-950 (always dark regardless of theme)
- Content area follows system light/dark theme
- Transition: 200ms ease for expand/collapse
- App title "Product Hub" shown at top of sidebar when expanded, icon-only when collapsed
