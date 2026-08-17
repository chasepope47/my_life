# Recovery App — Project Structure & Routing

## Directory Organization

```
recovery-app/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Public auth routes
│   │   ├── login/
│   │   │   └── page.tsx          # Login/signup page
│   │   └── layout.tsx            # Auth layout (no sidebar)
│   │
│   ├── (app)/                    # Authenticated app routes
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Main hub: Daily Tracker
│   │   │
│   │   ├── pt/
│   │   │   ├── page.tsx          # PT module (tabs: exercises, pain, milestones, photos)
│   │   │   └── layout.tsx        # PT section layout
│   │   │
│   │   ├── nutrition/
│   │   │   ├── page.tsx          # Nutrition module (tabs: meals, hydration, supplements)
│   │   │   └── layout.tsx        # Nutrition section layout
│   │   │
│   │   ├── settings/
│   │   │   └── page.tsx          # Settings: reminders, integrations
│   │   │
│   │   ├── layout.tsx            # App layout (sidebar, header, main)
│   │   └── _components/          # App-wide shared components
│   │       ├── Header.tsx
│   │       ├── Sidebar.tsx
│   │       ├── PhaseIndicator.tsx # Signature component
│   │       └── Navigation.tsx
│   │
│   ├── api/                      # API routes
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   ├── signup/route.ts
│   │   │   └── logout/route.ts
│   │   │
│   │   ├── pt/
│   │   │   ├── sessions/route.ts       # GET/POST PT sessions
│   │   │   ├── pain/route.ts           # GET/POST pain logs
│   │   │   ├── milestones/route.ts     # GET/POST milestones
│   │   │   └── photos/route.ts         # POST photos
│   │   │
│   │   ├── nutrition/
│   │   │   ├── meals/route.ts          # GET/POST meals
│   │   │   ├── hydration/route.ts      # GET/POST hydration
│   │   │   ├── supplements/route.ts    # GET/POST supplements
│   │   │   └── energy/route.ts         # GET/POST energy logs
│   │   │
│   │   ├── tasks/
│   │   │   └── route.ts                # GET/POST daily tasks
│   │   │
│   │   └── reminders/
│   │       └── route.ts                # GET/POST/PUT reminders
│   │
│   └── layout.tsx                # Root layout (providers)
│
├── lib/
│   ├── supabase.ts              # Supabase client initialization
│   ├── auth.ts                  # Auth utilities
│   └── hooks/                   # Custom React hooks
│       ├── usePTSessions.ts
│       ├── useNutrition.ts
│       ├── useTasks.ts
│       └── useReminders.ts
│
├── components/                   # Reusable components
│   ├── UI/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Toast.tsx
│   │   ├── Tabs.tsx
│   │   ├── Progress.tsx
│   │   └── Pill.tsx
│   │
│   ├── Forms/
│   │   ├── ExerciseForm.tsx
│   │   ├── PainForm.tsx
│   │   ├── MealForm.tsx
│   │   ├── HydrationLogger.tsx
│   │   ├── SupplementForm.tsx
│   │   ├── MilestoneForm.tsx
│   │   └── ReminderForm.tsx
│   │
│   └── Data/
│       ├── ExerciseList.tsx
│       ├── PainChart.tsx
│       ├── MealList.tsx
│       ├── HydrationTracker.tsx
│       └── TaskCheckbox.tsx
│
├── types/                        # TypeScript types
│   ├── database.ts              # Supabase schema types
│   ├── api.ts                   # API request/response types
│   └── ui.ts                    # UI component prop types
│
├── styles/
│   └── globals.css              # Global styles + design tokens
│
├── public/                       # Static assets
│   └── icons/
│
├── .env.local                   # Environment variables (DO NOT COMMIT)
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## Route Map

| Route | Purpose | Auth | Layout |
|-------|---------|------|--------|
| `/` | Redirect to `/dashboard` | Required | — |
| `/auth/login` | Login/signup form | Public | Auth (no sidebar) |
| `/dashboard` | Daily Tracker hub | Required | App (sidebar) |
| `/pt` | PT module (all tabs) | Required | App (sidebar) |
| `/nutrition` | Nutrition module (all tabs) | Required | App (sidebar) |
| `/settings` | Reminders, integrations | Required | App (sidebar) |

## Data Flow Architecture

### Page Structure (Authenticated)

```
Root Layout
  ↓
(app) Layout (with Sidebar)
  ├── Header
  ├── Sidebar (with Phase Indicator)
  └── Main Content
      └── Page (dashboard, pt, nutrition, etc.)
```

### Component Hierarchy

**`app/(app)/layout.tsx`** (Main app shell)
```
<RootLayout>
  <Providers> (Supabase, Toast, etc.)
    <AppLayout>
      <Header />
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          {children}
        </main>
      </div>
    </AppLayout>
  </Providers>
</RootLayout>
```

**`app/(app)/dashboard/page.tsx`** (Daily Tracker hub)
```
<Dashboard>
  <PhaseIndicator /> (signature element)
  <QuickStats /> (PT sessions today, meals logged, hydration %)
  <Section title="PT Exercises">
    <ExerciseList exercises={today's exercises} />
  </Section>
  <Section title="Nutrition Goals">
    <MealChecklist meals={daily goals} />
    <HydrationTracker progress={oz logged} target={64 oz} />
  </Section>
  <Section title="Daily Tasks">
    <TaskList tasks={all tasks} />
  </Section>
</Dashboard>
```

**`app/(app)/pt/page.tsx`** (PT module)
```
<PTModule>
  <PhaseIndicator />
  <Tabs active="exercises">
    <Tab name="Exercises">
      <ExerciseForm />
      <ExerciseList sessions={all sessions} />
    </Tab>
    <Tab name="Pain">
      <PainForm />
      <PainChart data={7-day trend} />
    </Tab>
    <Tab name="Milestones">
      <MilestoneForm />
      <MilestoneList milestones={all} />
    </Tab>
    <Tab name="Photos">
      <PhotoUpload />
      <PhotoGallery photos={all} />
    </Tab>
  </Tabs>
</PTModule>
```

## API Structure

All API endpoints return `{ success: boolean, data?: T, error?: string }`.

### PT Endpoints
- `GET /api/pt/sessions` → List PT sessions
- `POST /api/pt/sessions` → Create session
- `GET /api/pt/pain` → List pain logs
- `POST /api/pt/pain` → Create pain log
- `GET /api/pt/milestones` → List milestones
- `POST /api/pt/milestones` → Create milestone
- `POST /api/pt/photos` → Upload photo

### Nutrition Endpoints
- `GET /api/nutrition/meals` → List meals
- `POST /api/nutrition/meals` → Create meal
- `GET /api/nutrition/hydration` → List hydration logs
- `POST /api/nutrition/hydration` → Create hydration log
- `GET /api/nutrition/supplements` → List supplements
- `POST /api/nutrition/supplements` → Create supplement

### Task/Reminder Endpoints
- `GET /api/tasks` → List tasks (filtered by date)
- `POST /api/tasks` → Create task
- `PUT /api/tasks/:id` → Update task (mark complete)
- `GET /api/reminders` → List reminders
- `POST /api/reminders` → Create reminder
- `PUT /api/reminders/:id` → Update reminder (toggle active)

## Environment Variables

**`.env.local`** (create this file locally, never commit):
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here (for server-side operations)
```

## Phase Indicator (Signature)

The `PhaseIndicator` component appears in:
1. **Sidebar** — Always visible as reference
2. **Dashboard** — Top of main content
3. **PT Module** — Top of page
4. **Nutrition Module** — Top of page (optional)

Props:
```typescript
<PhaseIndicator
  phaseName="Phase 2: Strength Building"
  startDate="2026-09-01"
  targetEndDate="2026-10-27"
  currentDate="2026-09-22"
/>
```

Displays:
- Phase name and goal
- Progress bar (% of days completed)
- Days remaining
- Visual indication if milestone is on track, behind, or ahead

## Key Decisions

1. **Single-column responsive**: Desktop has sidebar; mobile stacks vertically
2. **Tabs over sub-pages**: PT and Nutrition modules use tabs (Exercises, Pain, Milestones, etc.) to keep related content together
3. **Server Actions for mutations**: Use Next.js Server Actions for form submissions (simpler than separate API routes)
4. **Supabase RLS**: All tables have row-level security — users only see their own data
5. **Real-time sync (optional)**: Use Supabase subscriptions to sync data across tabs/devices (Phase 2)

## Setup Checklist

- [ ] Create Next.js project (`create-next-app`)
- [ ] Install dependencies (`pnpm install`)
- [ ] Create `.env.local` with Supabase credentials
- [ ] Create Supabase project and tables (Task 2)
- [ ] Set up auth layout (Task 1)
- [ ] Build PT module (Task 3)
- [ ] Build Nutrition module (Task 4)
- [ ] Build Daily Tracker (Task 5)
- [ ] Add Reminders (Task 6)
- [ ] Deploy (Task 7)

---

**Next**: Start with [Task_1_Repo_Setup.md](../Task_1_Repo_Setup.md)
