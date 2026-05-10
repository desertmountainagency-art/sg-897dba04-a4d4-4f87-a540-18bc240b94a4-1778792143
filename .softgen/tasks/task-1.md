---
title: Phone frame, navigation, and design system
status: in_progress
priority: urgent
type: feature
tags: [foundation, ui]
created_by: agent
created_at: 2026-05-10T22:54:28Z
position: 1
---

## Notes
Foundation layer for the mobile app prototype. Phone frame provides the visual container, bottom nav enables view switching, design system ensures consistency across all views.

## Checklist
- [x] Set up design system in globals.css (sky/slate/emerald palette, Sora + IBM Plex Sans fonts)
- [x] Create PhoneFrame component (360×800px max, dark background, notch, status bar, home indicator)
- [x] Create BottomNav component (4 tabs: Home, Course, Coach, Community)
- [x] Create cn utility in lib/utils.ts
- [x] Wire up tab state in index.tsx

## Acceptance
- Phone frame visible with iPhone-style UI chrome
- Clicking bottom nav tabs switches active state
- Custom fonts and colors applied throughout