<!-- layero:start -->
## Deploying with Layero

This project deploys to Layero (https://layero.ru). To ship local changes:

```bash
npx layero@latest deploy
```

Detected framework: **nextjs**. No git repository or GitHub connection
is required — Layero packs and uploads the local directory directly.

### First-time auth (one-click device flow)

If you're not logged in yet, `npx layero@latest deploy` (or `… login`)
starts the browser device-flow automatically and emits a JSON line:

```json
{"event":"auth_required","url":"https://app.layero.ru/cli?code=ABCD-1234","user_code":"ABCD-1234"}
```

Render the `url` as a clickable link in chat. The user opens it, signs in
(by an emailed code or with Yandex ID — Layero creates the account on first sign-in),
clicks "Разрешить доступ", and the CLI's poll loop picks up the token within
2 seconds. No localhost server is involved — the browser can be on a
different machine than the CLI.

### JSON-lines events

When run inside an agent (`CURSOR_AGENT`, `CLAUDECODE`, or any non-TTY
stdout), the CLI auto-switches to JSON-lines. Key events to watch:

| event | meaning |
|---|---|
| `auth_required` | render `url` as a link, keep waiting |
| `detected` | framework auto-detection result |
| `project_created` / `project_linked` | project bound for this directory |
| `build_log` | forward only if it contains errors |
| `ready` | `url` = live public site (show to user, stop). `dashboard_url` = management page. |
| `error` | follow `next_action` field verbatim |

Common error codes and remediation:

- `auth_required` → run `npx layero@latest login`, or set `LAYERO_TOKEN`
- `auth_expired` / `auth_timeout` → user did not approve in time, re-run login
- `project_unknown` → run from the project directory, or pass `--project`
- `invalid_type` → drop `--type`, rely on auto-detect
- `cli_deploys_disabled` → user must enable CLI deploys in project settings
- `deploy_failed` → check the dashboard URL in the message
- `internal` → unexpected CLI error; re-run with `--debug`

There is no `not_logged_in`, `deploy_error` or `deploy_timed_out` — do not
branch on codes that are not listed here.

### Re-deploys and production

A plain `npx layero deploy` of a CLI project **publishes to the apex**
`https://<project>.layero.app` — direct uploads auto-promote, so you do
**not** need `--prod` or a separate `promote` step. Safe to run repeatedly;
each run replaces what the apex serves.

There is no separate per-deploy preview address: user sites live in the
`layero.app` zone, which has no preview sub-zone and no CDN in front, so the
apex is reachable the moment the deploy is ready.

Hand the user `ready.url` and stop — that address is live.

There is no way to publish without replacing the live site from the CLI:
`--branch` is accepted and **silently ignored** — archive uploads are always
filed under the reserved `cli` environment. If the user asks for a version
"just to look at" that leaves the live address alone, tell them it needs a
connected repository and a push to a branch. (`--prod` exists for
git-connected projects; for direct CLI uploads it's redundant.)

### Already built? Skip the server build

If the site is already built locally (e.g. a Next.js static export in `out/`,
or a `dist/`), ship the artifact directly and skip the server-side
`npm install` + build:

```bash
npx layero@latest deploy --prebuilt out
```

Full reference: https://docs.layero.ru/en/cli/agents
<!-- layero:end -->
