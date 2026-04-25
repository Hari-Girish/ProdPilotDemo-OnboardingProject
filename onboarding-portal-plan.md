# ProdPilot Employee Onboarding Portal

## Project Overview

A self-service onboarding portal for ProdPilot that guides new hires through their first two weeks. New employees log in on day one and see a personalized checklist: sign documents, set up their dev environment, meet their team, complete compliance training, and schedule their first 1-on-1. Managers and HR get a dashboard showing onboarding progress across all new hires.

**One-liner:** A centralized portal that turns ProdPilot's chaotic onboarding emails into a guided, trackable experience.

---

## Target Users

- **New Hires** — Engineers, designers, PMs, and ops staff joining ProdPilot. They need a clear, stress-free first week with no guesswork about what to do next.
- **HR / People Ops** — Manages onboarding workflows, tracks completion rates, ensures compliance docs are signed. Currently uses spreadsheets and manual email follow-ups.
- **Hiring Managers** — Wants visibility into where their new hire is in the process. Needs to know when the new hire is ready for project assignment.

---

## Goals & Success Metrics

- Reduce onboarding completion time from 10 business days to 5
- Achieve 100% compliance document completion within 48 hours of start date
- Eliminate manual email follow-ups from HR (currently 8-12 per new hire)
- New hire satisfaction score of 4.5+ out of 5 on onboarding experience survey
- Manager visibility: time-to-first-check-in reduced from 3 days to same-day

---

## Feature Breakdown

### Epic 1: New Hire Dashboard
- Personal welcome page with name, role, team, and start date
- Onboarding checklist with progress bar (percentage complete)
- Task cards with status indicators (pending, in progress, completed)
- Notification center for upcoming deadlines and reminders

### Epic 2: Document Management
- Digital document signing (offer letter, NDA, tax forms, benefits enrollment)
- Upload portal for personal documents (ID, direct deposit form)
- Document status tracker (sent, viewed, signed, archived)
- Automatic reminders for unsigned documents at 24h and 48h

### Epic 3: Team Introduction
- Interactive team directory with photos, roles, and Slack handles
- Automated "Meet Your Team" email introductions on day one
- Buddy/mentor assignment with scheduled coffee chat
- Org chart showing where the new hire fits in the company structure

### Epic 4: Training & Compliance
- Security awareness training module (required)
- Company culture and values overview
- Tool setup guide (Slack, GitHub, Figma, ProdPilot itself)
- Role-specific training tracks (engineering, design, PM, ops)
- Quiz/acknowledgment checkpoint after each module

### Epic 5: Manager & HR Admin Panel
- Dashboard showing all active onboarding processes
- Per-hire progress view with completion percentages
- Bottleneck alerts (tasks overdue by 24+ hours)
- Bulk actions: send reminders, reassign buddies, extend deadlines
- Analytics: average completion time, drop-off points, satisfaction scores

---

## Constraints

- MVP budget: under $8,000
- Timeline: 8-week build, launch for Q3 hiring cohort
- Must integrate with existing Google Workspace (SSO via Google OAuth)
- Mobile-responsive (many new hires complete tasks from phone on day one)
- Compliance documents must meet e-signature legal requirements
- Team size: 2 developers, 1 designer, 1 PM (part-time)

---

## Tech Stack Recommendation

- **Frontend:** React + TypeScript + Tailwind CSS + shadcn/ui
- **Backend:** Supabase (Auth, Postgres, Storage for documents, Realtime for notifications)
- **Auth:** Google OAuth via Supabase Auth
- **File Storage:** Supabase Storage (signed document uploads)
- **Notifications:** Email via Resend, in-app via Supabase Realtime
- **Deployment:** Vercel (frontend), Supabase (backend)

---

## Team Roles

| Role | Name | Responsibilities |
|------|------|-----------------|
| Product Manager | Sarah Mitchell | Requirements, stakeholder alignment, timeline |
| Lead Engineer | Alex Chen | Architecture, backend, integrations |
| Frontend Developer | Jordan Park | UI components, dashboard, mobile responsiveness |
| UX Designer | Maya Torres | Wireframes, user flows, onboarding experience |

---

## Timeline

| Week | Milestone |
|------|-----------|
| 1-2 | Design: wireframes, user flows, data model |
| 3-4 | Epic 1 (New Hire Dashboard) + Epic 2 (Document Management) |
| 5-6 | Epic 3 (Team Intro) + Epic 4 (Training & Compliance) |
| 7 | Epic 5 (Admin Panel) + integrations |
| 8 | QA, bug fixes, soft launch with Q3 cohort |

---

## Form Data (Quick Paste for Demo)

**Project Name:** ProdPilot Employee Onboarding Portal

**Idea:** A self-service onboarding portal that guides new hires through their first two weeks at ProdPilot. Employees see a personalized checklist covering document signing, team introductions, environment setup, and compliance training. HR and managers get a dashboard tracking onboarding progress across all new hires in real time.

**Target Users:** New employees joining ProdPilot (engineers, designers, PMs, ops), HR/People Ops managing onboarding workflows and compliance, and hiring managers who need visibility into their new hire's readiness for project assignment.

**Goals:** Reduce onboarding time from 10 days to 5. Achieve 100% compliance doc completion within 48 hours. Eliminate manual HR follow-up emails. Hit 4.5/5 new hire satisfaction score. Give managers same-day visibility into onboarding progress.

**Constraints:** MVP budget under $8k. 8-week timeline for Q3 launch. Must support Google OAuth SSO. Mobile-responsive. E-signature compliance required. Team: 2 devs, 1 designer, 1 PM (part-time).

**Notes:** Current onboarding is email-based and tracked in spreadsheets. Average 12 manual follow-ups per hire. Three new hires reported missing compliance deadlines last quarter because reminders got buried in email. The portal should feel welcoming, not like a compliance checklist.
