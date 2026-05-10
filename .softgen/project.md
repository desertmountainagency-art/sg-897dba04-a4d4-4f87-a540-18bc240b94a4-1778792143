# Wingmate — Fear of Flying Mental Health Platform

## Vision
Wingmate is a vertical mental health app treating aerophobia (fear of flying) through evidence-based CBT therapy and live AI coaching. Target users: anxious flyers preparing for upcoming trips or seeking ongoing support. Core value: clinical effectiveness delivered through a calm, trustworthy mobile experience.

## Design
Mobile-first prototype simulated within an iPhone frame (360×800px). Clinical calm meets aviation trust.

**Color system (HSL):**
- `--primary: 200 98% 39%` (sky-500 — trust, openness)
- `--primary-dark: 213 94% 28%` (indigo-600 — depth)
- `--background: 210 40% 98%` (slate-50 — light clinical)
- `--foreground: 215 25% 27%` (slate-700 — readable)
- `--accent: 142 76% 36%` (emerald-600 — progress)
- `--muted: 215 16% 47%` (slate-500 — secondary text)
- `--card: 0 0% 100%` (white)
- `--border: 214 32% 91%` (slate-100)

**Typography:**
- Headings: Sora (geometric, confident)
- Body: IBM Plex Sans (clinical clarity)

**Style direction:** Modern medical app — rounded-3xl cards, subtle shadows, sky gradients for primary CTAs, generous spacing. Bottom navigation for orientation. Phone frame reinforces mobile context.

## Features
1. **Phone Frame UI:** iPhone simulation with notch, status bar, bottom indicator, 360×800px canvas
2. **Bottom Navigation:** 4 tabs (Home, Course, Coach, Community)
3. **Home View:** Flight ticket card, SOS button, CBT progress, daily fact
4. **CBT Course View:** Sequential therapy modules with timeline, completion states
5. **AI Coach Chat:** Live chat with empathetic AI using @google/genai SDK
6. **Community Feed:** Social posts from fellow flyers, wins, support