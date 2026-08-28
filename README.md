# Fieldnote — Overseas Sales Agent

An evidence-backed autonomous B2B lead discovery, qualification, account intelligence, and sales preparation platform.

Fieldnote explores how an AI agent can make the changing decisions involved in overseas prospecting while keeping every important conclusion auditable. It is a full-stack sales intelligence workspace—not a chat wrapper.

> The bundled NovaCam workspace is explicitly labeled **Demo Research Dataset**. It demonstrates the product without API keys and is not represented as current live market research.

## Why an agent?

Traditional automation works when tasks follow predefined rules. Overseas prospecting does not. Researchers continually decide where to search next, whether a company is relevant, which sources to trust, what is missing, and when further research has stopped producing value.

```mermaid
flowchart LR
    P[Plan] --> A[Act]
    A --> O[Observe]
    O --> E[Evaluate]
    E --> R{Enough evidence?}
    R -- No: gap or conflict --> RP[Reflect & replan]
    RP --> A
    R -- Yes or budget reached --> F[Finalize]
```

Fieldnote's queue is dynamic: gaps add targeted searches, source conflicts receive priority, low marginal yield triggers a stop condition, and each research mode carries an explicit iteration/search/page budget.

## Product tour

- Research dashboard with runs, lead mix, priority accounts, and quality health.
- Agent activity showing concise decision summaries, tools, observations, replanning, queries, and budgets—never private chain-of-thought.
- Lead workspace with working search, filtering, sorting, status views, and CSV export.
- Lead detail separating fact, inference, and sales hypothesis, with source excerpts, confidence, explainable scoring, risks, feedback, strategy, and meeting preparation.
- Printable sales report and reproducible evaluation dashboard.
- Research intake that persists a run and opens the complete demo flow.
- Persistent English / Simplified Chinese interface switching from every primary screen.

## Architecture

```mermaid
flowchart TB
    U[Sales user] --> FE[Next.js application]
    FE --> API[Typed route handlers]
    API --> SUP[Supervisor / planner]
    SUP --> Q[Priority task queue]
    Q --> DISC[Discovery]
    Q --> VER[Verification]
    Q --> SCORE[Hybrid scoring]
    Q --> INTEL[Account intelligence]
    DISC --> TOOLS[Provider abstraction]
    VER --> TOOLS
    TOOLS --> SEARCH[Brave / demo search]
    TOOLS --> FETCH[Safe web fetch layer]
    TOOLS --> LLM[OpenAI-compatible LLM]
    VER --> EVID[Evidence & claims]
    API --> DB[(SQLite)]
    SUP --> DB
    EVAL[Evaluation runner] --> SCORE
    EVAL --> EVID
```

| Module | Responsibility |
|---|---|
| `lib/agent/engine.ts` | Typed plan, priority queue, observations, reflection, replanning, budgets, and stop conditions |
| `lib/domain.ts` | Zod schemas for runs, leads, evidence, claims, scores, and activity |
| `lib/scoring.ts` | Deterministic scoring, evidence coverage, and entity deduplication |
| `lib/providers/` | Search and LLM interfaces with provider adapters |
| `lib/security.ts` | HTTPS URL policy, private-host rejection, web-data wrapping, and injection signals |
| `lib/db.ts` | SQLite persistence for runs, leads, actions, and human feedback |
| `prompts/` | Versionable role-specific prompts |
| `evals/` | Dataset, metrics, runner, and timestamped reports |

## Evidence and hallucination controls

1. Facts require evidence identifiers; missing support appears as **Unknown** or **Unverified**.
2. Inferences and sales hypotheses are distinct claim kinds.
3. Sources preserve URL, title, domain, retrieval date, excerpt, quality, and confidence.
4. Webpage content is wrapped as untrusted data and instruction-like text is flagged.
5. Fetch targets must use HTTPS and cannot target obvious private/loopback hosts.
6. Usage and cost remain blank when a provider did not report them.

A production fetch worker should additionally resolve DNS before and after redirects to prevent rebinding, isolate jobs, and enforce provider/site acquisition policies.

## Hybrid scoring

The deterministic 100-point default is: Product Fit 25, Channel Fit 20, Market Reach 15, Competitive Presence 15, Customer Segment Match 10, Partnership Potential 10, and Evidence Confidence 5. LLM language can explain evidence-bound scores but cannot silently alter the numeric result. `Must Have`, `Prefer`, and `Exclude` criteria remain separate so hard qualification does not disappear inside an opaque score.

## Quick start

Requirements: Node.js 22+ and pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`. Demo mode works without credentials.

```bash
pnpm typecheck    # strict TypeScript
pnpm test         # unit tests
pnpm eval         # reproducible quality report
pnpm build        # production build
pnpm start        # production server
```

### Environment

| Variable | Purpose |
|---|---|
| `APP_MODE` | `demo` or live orchestration mode |
| `DATABASE_PATH` | SQLite database path |
| `SEARCH_PROVIDER` / `SEARCH_API_KEY` | `demo` or `brave` search |
| `LLM_BASE_URL` / `LLM_API_KEY` / `LLM_MODEL` | OpenAI-compatible API |

Never commit `.env.local` or credentials.

## Persistence and evaluation

Development uses Node's built-in SQLite driver, WAL journaling, indexed lead ranking, and idempotent demo seeding. The initial migration is retained in `data/migrations/001_initial.sql`; the repository boundary can move to Postgres for multi-worker deployments.

`pnpm eval` computes precision, recall, F1, company-type accuracy, evidence coverage, unsupported-claim rate, and duplicate rate from valid, invalid, and borderline cases. It writes timestamped JSON to `evals/results/`. The bundled dataset proves regression plumbing, not cross-market production quality; credible production evaluation requires blind-labeled regional gold sets and provider/cost/latency captures.

Unit tests cover hybrid weights, deduplication, evidence semantics, URL/SSRF checks, injection signals, structured planning, gap-driven replanning, conflict prioritization, and evaluation metrics.

## Design system

`design-system/overseas-sales-agent/MASTER.md` defines a dense enterprise layout, professional navy/blue palette, Plus Jakarta Sans, restrained motion, visible focus, high contrast, responsive behavior from 375px to 1440px, and reduced-motion support. It intentionally avoids generic purple-gradient/chat-bubble AI SaaS styling.

## Docker

```bash
docker build -t fieldnote .
docker run --rm -p 3000:3000 -v fieldnote-data:/app/data fieldnote
```

## Known limitations

- The end-to-end seeded experience is complete; live adapters need credentials and deployment-specific background jobs.
- Demo source snapshots may differ from current websites.
- Contact discovery is limited to public business channels and never fabricates personal details.
- SQLite suits a portfolio/demo deployment; production should use Postgres and a durable worker queue.
- Authentication and full CRM scope were intentionally kept below agent quality, evidence, evaluation, and UX.

## Roadmap

Postgres repository and durable task leases; additional search providers; DNS-rebinding-safe fetch worker; human approval for scoring-weight changes; regional evaluation packs; organization authentication; and CRM webhooks.

## Ethical boundary

Fieldnote only uses public business information. It does not bypass logins, paywalls, anti-bot controls, or privacy restrictions; scrape private contacts; or invent email addresses.
