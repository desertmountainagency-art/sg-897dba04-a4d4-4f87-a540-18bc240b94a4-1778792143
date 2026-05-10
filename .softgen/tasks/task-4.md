---
title: AI Coach chat view
status: done
priority: high
type: feature
tags: [view, chat, ai]
created_by: agent
created_at: 2026-05-10T22:54:28Z
position: 4
---

## Notes
Live chat interface with AI coach. Uses mock responses (setTimeout) for prototype. Ready for @google/genai integration.

## Checklist
- [x] Create CoachView with chat interface
- [x] Add header with coach avatar and online status
- [x] Implement message bubbles (user right, AI left)
- [x] Add text input with send button
- [x] Show typing indicator during AI response
- [x] Auto-scroll to newest messages

## Acceptance
- Messages display correctly with proper alignment
- Input disabled during response
- Typing indicator appears during AI response
- Messages scroll properly with newest at bottom