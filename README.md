# DSA Path — Personal DSA Learning Tracker

A web app I built to organise my data structures and algorithms practice:
topics, problems, a code editor, rich notes, a LeetCode profile view,
achievements and a Pomodoro timer — all in one place, synced to the cloud.

---

## Features

- **Topics and problems** — create DSA topics, add problems under each, and
  track progress; one-click seeding of a standard DSA topic list
- **LeetCode** — problem list with detail pages, custom problems, and a live
  LeetCode profile card (fetched through a Supabase Edge Function)
- **Code editor** — Monaco (the editor behind VS Code) on every problem page
- **Notes** — rich-text notes with code blocks, tables, images and links (Tiptap)
- **Roadmap** — the path through topics in order
- **Achievements** — bronze → legendary badges for topics completed, problems
  solved, notes written and streaks
- **Focus tools** — daily tasks, a Pomodoro timer and background music
- **Accounts** — sign-up / login; every user sees only their own data

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| UI | Tailwind CSS, shadcn/ui (Radix UI), lucide-react, Recharts |
| Editors | Monaco Editor, Tiptap (+ lowlight syntax highlighting) |
| Data fetching | TanStack Query |
| Backend | Supabase — Postgres, Auth, Edge Functions |
| Security | Row Level Security on every table |

## Architecture

```
React (Vite) ── supabase-js ──► Supabase
                                 ├── Auth          sign-up / login
                                 ├── Postgres      topics, problems, solutions, notes,
                                 │                 roadmap, achievements, custom problems
                                 │                 (Row Level Security: user sees own rows)
                                 └── Edge Function leetcode-profile
                                                   → LeetCode GraphQL (server-side, avoids CORS)
```

## Pages

| Route | Page |
|---|---|
| `/` | Dashboard — topics, daily tasks, consistency, achievements |
| `/topic/:topicId` | Topic with its problems |
| `/problem/:topicId/:problemId` | Problem + code editor |
| `/leetcode`, `/leetcode/:id` | LeetCode problems |
| `/leetcode/custom/:id` | Custom problem |
| `/notes` | Notes |
| `/roadmap` | Learning roadmap |
| `/auth` | Login / sign-up |

## Getting Started

```bash
git clone https://github.com/karthikeya-kompella/karthikeys-dsa-path.git
cd karthikeys-dsa-path
npm install
npm run dev
```

The app connects to Supabase using these variables in `.env`:

```env
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<anon key>
VITE_SUPABASE_PROJECT_ID=<project id>
```

To use your own Supabase project, apply the SQL in `supabase/migrations/` and
deploy `supabase/functions/leetcode-profile`.

The publishable (anon) key is safe in the browser because Row Level Security
restricts every query to the signed-in user's rows.

## Author

**Karthikeya Kompella** — [GitHub](https://github.com/karthikeya-kompella) ·
[LinkedIn](https://www.linkedin.com/in/karthikeyakompella/)
