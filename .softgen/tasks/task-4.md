---
title: AI Coach chat view
status: todo
priority: high
type: feature
tags: [view, chat, ai]
created_by: agent
created_at: 2026-05-10T22:54:28Z
position: 4
---

## Notes
Live chat with empathetic AI coach using @google/genai SDK. User messages right-aligned, AI messages left-aligned with sparkle icon.

## Checklist
- [ ] Install @google/genai package
- [ ] Create ChatView component with message list
- [ ] Implement AI chat logic (system prompt: empathetic flight coach using CBT techniques)
- [ ] Message bubbles (user: dark slate right, AI: white left with sparkle icon)
- [ ] Fixed input bar at bottom with send button
- [ ] Typing indicator (bouncing dots) while waiting for AI response
- [ ] Header showing coach status ("In-Flight Support • Online")

## Acceptance
- User can type and send messages
- AI responds with CBT-appropriate guidance
- Typing indicator appears during AI response
- Messages scroll properly with newest at bottom