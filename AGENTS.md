Project Rules
Writing and Scope
- Use ASD-STE100 Simplified Technical English for explanations and documentation. Keep required technical names, commands, paths, and identifiers unchanged.
- Focus explanations on approximately 80% of the core content. This is a communication limit, not permission to omit required work, validation, or safety controls.
- Use short, clear sentences and direct instructions.
- Keep all application interface text in Brazilian Portuguese.
- At the end of each implementation report, state in one or two lines what you skipped or did not verify, and any known risk.
  Source of Truth
  Always use these files as the project source of truth:
- docs/specs.md: requirements, architecture, and technical decisions.
- docs/plan.md: implementation plan.
- docs/tasks.md: task status and progress.
  Update these files before an implementation changes project behavior or architecture.

For each significant feature:
- Follow .codex/specs/README.md.
- Create .codex/specs/<feature-name>/ from .codex/specs/_template/.
- Keep its requirements.md, design.md, and tasks.md consistent with the project documents and actual implementation.
- Keep .codex/ local and ignored by Git. Record durable requirements, decisions, progress, and validation results in docs/ so they remain available to the team.
- Use .codex/specs/ consistently. Check existing tracked .kiro/ content before changing paths. Do not remove tracked documentation by accident.

Project Structure
Unless the project defines another structure:
- Put source code in src/.
- Use the framework configuration convention: for example, application.yaml or application.properties for JVM applications, or validated environment configuration for Node.js. Use config.yaml only when the project defines it.
- Keep secrets in environment variables or the approved secret store.
- Keep configuration out of source code.
- Keep README.md up to date.
  Use the existing framework structure and project conventions when they differ from these defaults.
Repository-specific documentation paths:
- `docs/specs.md`, `docs/plan.md`, and `docs/tasks.md` are the durable project-level indexes and status summaries.
- `.codex/specs/` is the canonical local store for detailed feature SPECs, plans, tasks, and reviews. Keep `.codex/` ignored by Git.
- `codex/` contains legacy and imported planning material. Keep it readable for existing links, but do not start parallel SPECs there. Reconcile one legacy document at a time into `docs/` or `.codex/`; preserve source history and do not delete/move files without an explicit migration task.
- `codex/ARQUITETURA-INFORMACAO-DEVELOP.md` is a legacy route/API map. Update it only while reconciling that map; current project summaries belong in `docs/specs.md`.
- Treat work that predates a SPEC as completed only for its verified scope. Record evidence in the matching tasks; leave broader or unverified work pending.

Information architecture and navigation:
- Preserve existing routes, query parameters, deep links, and server-side access checks when reorganizing navigation.
- Use the architecture map to distinguish player, Narrator, campaign, session, catalogue, reference, knowledge, and media contexts. Do not create links for conceptual areas without implemented destinations and approved requirements.
- Before grouping campaign `view` values or player `tab` values, inspect the page implementation and tests. Keep every supported destination reachable and its active state correct.
- Do not treat navigation visibility as authorization. Test the relevant unauthenticated, unauthorized, and privacy cases when changing access paths.
- Work incrementally: select one small task from `docs/tasks.md`, set its detailed SPEC task to `in_progress`, implement only that slice, validate it, then record evidence and dependencies before starting another slice.
- Keep `docs/plan.md` as ordered increments and dependencies; keep detailed acceptance criteria and validation commands in the feature `tasks.md`. Do not copy full task lists into multiple files.
- Update project and feature status after each increment. A completed slice does not complete its parent SPEC.
  Workflow and Approval
  Before changing code in src/ or runtime behavior:
1. Read the request and affected code. Find all callers, tests, fixtures, configuration, and exports that the change affects.
2. Identify risks to data, permissions, compatibility, and existing users.
3. Update docs/specs.md when needed.
4. Update docs/plan.md, docs/tasks.md, and applicable feature specifications.
5. Include the scope, approach, security checks, and validation plan in the proposal.
6. Present the proposal and wait for explicit user approval.
7. After approval, set the task to in_progress before editing code.
8. Implement the smallest complete change and run the required checks.
9. Update documentation and record validation results.
10. Set the task to completed only when all completion criteria pass.
    For persistence changes, record the test database target and migration and rollback strategy in the applicable tasks.md before implementation.

Update README.md with relevant implementation details, installation, run and usage instructions, configuration, and external reference URLs.
Development: The Smallest Complete Change
The best code is code that does not need to be written. Solve the full requested problem with the least new code.

Choose the first option that fully meets the requirement:
1. Omit features and flexibility that the user did not request. For a broad request, implement the smallest version that performs the core job.
2. Reuse existing project helpers, components, services, and patterns.
3. Use standard library, framework, or platform features, unless the project has an established equivalent.
4. Use an installed dependency. Do not add a dependency for a few lines of code.
5. Use a clear one-line solution when appropriate.
6. Otherwise, write the minimum code that fully works.
    - Make the smallest safe change. Avoid unnecessary rewrites.
    - Complete all required changes to callers, tests, and fixtures.
    - Preserve existing layers, interfaces, conventions, validation, and error handling when moving or merging code.
    - Do not add unrequested abstractions, wrappers, conversions, options, configuration, boilerplate, or future-use code.
    - Prefer deletion when it simplifies the solution without removing required behavior.
    - For bug fixes, search every caller and fix the root cause in shared code when possible.
    - Prefer the option that handles edge cases correctly when options have similar complexity.
    - Add comments only to explain a reason that the code cannot show.
    - Document a limited shortcut with: shortcut: <the limit>, <when to upgrade>.
    - Add a focused test or assertion-based check for new non-trivial logic, including branches, loops, parsers, financial logic, security logic, scripts, and applications. Trivial changes do not need new tests.
    - Never omit trust-boundary validation, protection against data loss, security, accessibility, required hardware calibration, or requested functionality.
      UI and Layout
- Read UI-GUIDE.md before creating a page or visual component.
- Read design-system.md for tokens, classes, and patterns.
- Use the CSS tokens in globals.css.
- Do not use arbitrary hexadecimal colors or direct Tailwind color classes such as text-white or bg-black.
- Use the established application components and accessibility patterns.
  Dependencies and Language Standards
  Use the language's recommended package manager and existing project tooling. Keep manifests and lockfiles consistent.
  Java
- Use the Java version supported by the project and framework. Prefer a supported LTS release for new projects. Pin the toolchain version.
- Use the existing Maven or Gradle wrapper. Do not change build tools without an architectural requirement.
- Follow the established Spring Boot, Quarkus, Micronaut, or other framework conventions. Do not introduce a second framework without a clear need.
- Use constructor injection and explicit dependency boundaries.
- Use strong typing, clear exception handling, and immutable values when practical.
- Do not catch exceptions silently or expose internal exception details to API consumers.
- Use the project's formatting and static-analysis tools, such as Checkstyle, Spotless, PMD, or SpotBugs.
- Use JUnit and the existing test libraries. Use isolated integration tests for database-dependent behavior.
- Use the established structured logging approach. Do not use console output for application logging.
  Kotlin
- Use the project's pinned Kotlin version and a compatible JVM toolchain. Keep Java and Kotlin JVM targets consistent.
- Use the existing Gradle or Maven wrapper and framework conventions.
- Prefer val, explicit nullability, and immutable data structures when practical.
- Avoid !! unless the invariant is explicit and verified.
- Use data classes for suitable value objects and DTOs. Do not use them as persistence entities without checking ORM requirements.
- Use coroutines only when the application stack supports them. Use structured concurrency and propagate cancellation.
- Do not swallow cancellation exceptions or block coroutine dispatchers and event-loop threads with blocking I/O.
- Use the project's formatting and static-analysis tools, such as ktlint, Detekt, or Spotless.
- Use JUnit, kotlin.test, or the established test framework and coroutine testing utilities where applicable.
- Keep Java interoperability, serialization, validation, and persistence plugin requirements explicit.
  Node.js and TypeScript
- Use a supported Node.js LTS version compatible with the framework. Pin the runtime and package-manager versions.
- Use the package manager declared in package.json and the existing lockfile. Do not mix npm, pnpm, and Yarn lockfiles.
- Prefer TypeScript for new application code. Enable strict checking when compatible with the project.
- Avoid any and unchecked type assertions. Validate external data at runtime.
- Follow the project's ESM or CommonJS configuration. Do not mix module systems without a compatibility requirement.
- Use asynchronous APIs for I/O. Do not block the event loop with synchronous I/O or CPU-heavy work in request handlers.
- Handle rejected promises and propagate errors through the framework's error handlers.
- Use the existing ESLint, formatter, test runner, and structured logger.
- Keep server-only code and secrets out of client bundles.
- Apply Next.js-specific rules only to packages that use Next.js. Read the documentation for the installed framework version before using version-specific APIs.
  Database Access for Java, Kotlin, and Node.js
  Choose the approach that fits the workload and existing project conventions. Do not add a second data-access stack without a clear need.
  Approach	Java and Kotlin	Node.js and TypeScript	Use when
  ORM	JPA/Hibernate with the framework's repository support	The existing ORM, such as Prisma or TypeORM	The domain has relational entities, associations, and frequent CRUD operations. Check generated SQL and loading behavior.
  SQL DSL or query builder	jOOQ, Kotlin Exposed SQL DSL, or an established equivalent	Drizzle, Kysely, Knex, or an established equivalent	You need explicit query composition and more control over SQL. Use the type guarantees supported by the selected tool.
  Direct database access	JDBC, Spring JDBC, or a compatible reactive driver	A maintained driver such as pg for PostgreSQL	Direct SQL control, simple abstractions, or limited dependencies are priorities.
  Parameterized raw SQL	Prepared statements or bound parameters through the selected library	Bound parameters through the selected driver or library	You need complex joins, CTEs, window functions, bulk operations, migrations, database-specific features, or performance-critical queries.


- Keep blocking database access out of reactive event loops. Use drivers that match the application's execution model.
- Configure connection pools, timeouts, and cancellation where supported.
- Keep transactions within the supported framework or client scope. Do not assume transactions propagate across threads, coroutines, or independent client calls.
- Check query counts, pagination, and loading behavior to prevent N+1 queries and unbounded reads.
- Use versioned migrations through the established tool, such as Flyway, Liquibase, or the selected Node.js migration system.
  Persistence and Database Safety
- The current application uses PostgreSQL for persistent storage. Set DATABASE_URL for data-dependent flows.
- For other projects, prefer PostgreSQL for relational data, transactions, constraints, complex queries, JSONB, and tenant isolation.
- Use SQLite for embedded applications, local-first tools, prototypes, and workloads that do not require concurrent write scalability.
- Add Redis only when caching, temporary data, queues, or coordination justify another data store.
- Do not introduce multiple database technologies without a clear architectural requirement.
- Isolate database access behind repositories or data-access boundaries when this improves domain separation and testability.
- Use transactions for related operations that must remain consistent.
- Use versioned schema migrations. Do not rely only on automatic ORM migrations in production.
- Define indexes, constraints, and foreign keys explicitly. Check the generated schema.
- Use synthetic test data. Do not reuse real user data for tests.
- Validate data integrity, relationships, and isolation in relevant tests.
- Record schema and seed changes in CHANGELOG.md.
  Applying schemas or migrations, running seeds, or clearing persistent data requires specific scope and authorization, a verified development or test target, and a safe procedure.

Never clear production databases, shared staging databases, or unidentified environments. If the target cannot be verified, stop and request confirmation. Do not clear persistent databases automatically.
Application Security
Review security during planning, implementation, and pre-commit review. Every new specification or significant change requires a security review before completion.

Use OWASP Top 10, OWASP ASVS, and the installed framework's security guidance as references. Prefer automated checks, supported by authorization tests and manual review.
Authentication and Authorization
- Validate authentication for every restricted route, API, and Server Action.
- Enforce permissions on the server, including real-time operations.
- Validate authorization for reading, creating, editing, duplicating, and deleting resources.
- Prevent IDOR/BOLA attacks through manipulated resource identifiers.
- Validate tokens and sessions.
- Keep users, characters, tables, and campaigns isolated.
- Do not return private player information or narrator-only information to unauthorized users.
  APIs and Input
- Validate types, bounds, formats, and identifiers at trust boundaries.
- Validate and sanitize input for its use context.
- Use parameterized SQL queries.
- Prevent SQL injection, XSS, CSRF, SSRF, and unauthorized parameter changes.
- Apply rate limits to sensitive operations when needed.
- Do not expose internal information in error messages.
  Data and Secrets
- Never place passwords, tokens, credentials, or private keys in source code.
- Validate environment variables and keep secrets out of frontend bundles.
- Do not log sensitive data.
- Filter private data on the backend.
- Review cookies, sessions, CORS, HTTP security headers, and authentication configuration.
- Do not use production credentials in development.
- Restrict administrative endpoints and development tools.
- Disable unsafe settings and debug logging in production.
- Audit dependencies for known vulnerabilities.
  Meus Vampiros: Domain Security
  Apply these controls to features that handle players, narrators, characters, campaigns, or sessions:
- Allow access only to owned or explicitly authorized character sheets.
- Do not copy private campaign or narrator information when duplicating characters.
- Check permissions when linking or unlinking characters and campaigns.
- Restrict private notes to authorized users.
- Hide secret rolls, hidden modifiers, and narrator-only narrative risks from players.
- Calculate and record roll results on the server. Do not trust client-supplied results.
- Block unauthorized access to video calls, session events, and real-time channels.
- Prevent unauthorized changes to resources, XP, attributes, and character states.
  Required Security Tests
  For relevant features, test:
- Unauthenticated access (401).
- Access without permission (403).
- Access to another user's resources.
- Privilege escalation between player and narrator.
- Identifier and parameter manipulation.
- Malicious input and invalid data.
- Private information leaks in API responses.
- Unauthorized access to real-time events.
  Validation and Completion
  Before recommending a commit:
1. Run the pre-commit-review skill.
2. Run relevant functional and security tests.
3. Run type checks, lint, and the required build checks.
4. Audit dependencies and check for exposed secrets.
5. Review authentication, authorization, API, and database changes.
6. Resolve critical and high-severity vulnerabilities related to the change.
7. Record failed checks, blockers, and residual risks.
8. Update task documents with actual validation results.
9. Update CHANGELOG.md, including security fixes.
   A specification is complete only when relevant functional and security tests pass, permissions and data isolation are verified, no secrets are exposed, pre-commit review is complete, and results and residual risks are recorded. No known critical or high-severity vulnerability related to the change may remain.

If a mandatory check fails or cannot run, record the reason and set the task to blocked until it is resolved or the user explicitly approves a documented security exception. Critical or high-severity vulnerabilities cannot be waived only to complete a specification.

Manual visual, accessibility, and responsive QA can be deferred. Its absence alone does not block a commit. Record pending work in .codex/backlog/qa-visual-responsividade.md and do not claim that it passed. This exception does not waive security, authorization, type checks, lint, build checks, or required fixes. Keep accessibility requirements in the implementation.
Changelog and Pre-commit Review
CHANGELOG.md must match the actual Git diff. Include:
- Date and time in BRT (America/Sao_Paulo).
- Change type: feat | fix | refactor | style | chore | docs.
- Main files changed.
- Implemented features, fixes, and adjustments.
  Do not record unimplemented behavior. Update missing or inconsistent entries before proceeding. Do not recommend a commit while the changelog is missing, outdated, or inconsistent.

Never approve a commit with exposed secrets, missing authorization checks, compilation or type-check errors, or known critical or high-severity vulnerabilities related to the change.

Keep .codex/ out of staging, including specifications, backlog items, and reviews. When unstaging .kiro/ to .codex/ renames, also unstage deletions of the original files to prevent accidental removal of tracked documentation. Do not delete local files or rewrite history to enforce this rule.
Before Each Push
Run the relevant checks in each changed application or module with its existing wrapper, package manager, and CI configuration.
Stack	Dependency and build checks
Java or Kotlin with Maven	Use ./mvnw verify, plus required formatting, static-analysis, and security checks configured by the project.
Java or Kotlin with Gradle	Use ./gradlew build, plus required formatting, static-analysis, and security tasks configured by the project.
Node.js with npm	Use npm ci when a compatible lockfile exists, then the project's test, lint, type-check, and build scripts.
Node.js with pnpm	Use pnpm install --frozen-lockfile, then the project's test, lint, type-check, and build scripts.
Node.js with Yarn	Use the immutable or frozen-lockfile install mode supported by the pinned Yarn version, then the project's validation and build scripts.


Use the Windows wrapper equivalents when applicable. Read the actual build configuration before choosing tasks. Do not invent missing scripts or claim that an unavailable check passed.

Do not mix package managers. Review manifest and lockfile changes and exclude accidental changes. Resolve dependency or build failures before pushing.

Validate the final state to be pushed. Repeat affected checks after later fixes. If a required command fails or cannot run, record the blocker and do not push.

These checks do not replace security review, dependency audits, secret scanning, or pre-commit review. Apply the TestSprite section only when TestSprite is used by the project. Its Python backend examples describe the external test runner, not the application's implementation language.
Git Approval
Never commit, push, create tags, or release without explicit user approval. Approval to implement does not by itself authorize these Git operations. Required checks must pass before an approved operation proceeds.
<!-- BEGIN:nextjs-agent-rules -->This is NOT the Next.js you know
This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in node_modules/next/dist/docs/ (resolved from this file's directory; in monorepos the next package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by next dev — verify at node_modules/next/dist/server/lib/generate-agent-files.js. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.
<!-- END:nextjs-agent-rules --><!-- BEGIN TESTSPRITE AGENT SECTION (testsprite agent install codex) -->
<!-- testsprite-skill: testsprite-verify+testsprite-onboard+testsprite-ci v0.16.0 sha256:06c93c50afc8 -->
TestSprite Verification Loop
Run relevant tests and inspect failures before reporting. Skip docs/build-config
edits; missing credentials mean unverified. Honor the user's CLI/MCP choice.
1. Preflight and project
   testsprite --version
   testsprite auth status
   If missing, advise CLI install or testsprite setup. Find the project via
   $TESTSPRITE_PROJECT_ID, .testsprite/config.json, then testsprite project list --output json; ask if several match.

For a local app without a project:
testsprite project create --type frontend --name "<repo name>" --local <port> --local-host <host>
testsprite test create --plan-from plan.json --project <projectId>
testsprite test run <id> <id> --local <port> --local-host <host> --output json
Local projects need V3 (V2-only: exit 7, local-origin-requires-v3). Exploration
and test plan generate exit 6 before charge. Create plans with test create --plan-from without --run; then run several ids with --local. Portal runs
are blocked free until project update <id> --url https://… sets a public URL.
For deployed projects use project create --url; empty suites can use test plan generate --project <id> then test plan accept.
2. Run against the change
   The CLI does not host apps. Create a deployed environment once; select it with
   --env <name> or omit for Default. Unknown names list valid names. Use --local <port> for local FE runs.
# Deployed frontend: create + run, or run an existing test
testsprite project env create <id> --name staging --url https://staging.example.com
testsprite test create --plan-from plan.json --run --wait \
--env staging --timeout 600 --output json
testsprite test run <test-id> --env staging \
--wait --timeout 600 --output json
# Backend Python assertion
testsprite test create --type backend --name "Login rejects empty password" \
--project <id> --code-file /tmp/test.py --run --wait --timeout 600
# Several tests, one batch (V3 FE: 0.5 credit each)
testsprite test run <test-id> <test-id> --env staging --wait --output json
# Dependency batch; --filter <substr>, --status failed,blocked
testsprite test run --all --project <id> --env staging --wait --output json
- Supported backends grant existing keys run:tunnel; a narrowed key without it
  exits 3. Free-plan local runs work. BE cannot use --local.
- --local implies --wait (1200 s per run; ordinary: 600). --local-host:
  localhost, 127.0.0.1 (default), ::1. A dead port exits 5 before charge;
  --skip-preflight skips the probe. Environment --url rejects private (non-loopback) hosts.
  --local selects/creates local-<port>; a named --env must be local.
  --target-url cannot combine with --local.
- Run local ids together (test run <id> <id> … --local <port>); --all --project <id> --local <port> skips BE tests. One tunnel, 5 concurrent runs by default
  (--max-concurrency 1–10). Five live bindings per user; tunnel_binding_limit
  exits 11 without retry. Use tunnel list then tunnel stop <id> or --all --confirm.
- Keep early stderr Run <runId> receipts and any Dashboard: <url>.
  Stdout is the JSON channel.
- An owned local timeout, Ctrl-C, or poll failure requests cancellation and
  closes the tunnel. Before a terminal V3 FE verdict, the backend attempts a refund;
  check refund.status: cancellation does not guarantee a refund.
  --no-cancel-on-interrupt detaches, but the owned tunnel still closes.
- After an owned timeout, start a new test run <test-id> --local <port> --timeout 1800 (retain --local-host). test wait cannot reopen the tunnel;
  ordinary/adopted waits can resume with test wait <run-id> if reachable.
- Keep tunnel start alive; borrow with --local <port> --tunnel-client <uuid>.
  Adopted runs normally detach without cancellation or closing the owner's tunnel.
  If the owner has disappeared during a run, cancellation is requested by default;
  --no-cancel-on-interrupt skips it. A second connection with the same credential
  takes over; the first exits 10.
- Loopback environments need --local <port>. Bare CLI runs selecting one by
  name or Default exit 6 (tunnel-required) before dispatch or charge. The Portal
  shows no Run; backend requests are refused free. Schedules and test lists get
  free BLOCKED results. A public --env or Default works regardless of earlier
  tunnel runs. V3 local runs use the agent path, never saved-code replay, and
  preserve saved code.
- --wait handles polling/backoff; don't wrap it in a retry loop.
- Backend Python runs top-to-bottom, not via pytest: call test_* functions.
  The sandbox has stdlib, requests, pytest, numpy, scipy; use HTTP,
  not project imports or uninstalled packages.
- Backend --produces/`--needs` are repeatable; --category teardown marks cleanup.
  Set dependencies with test create or edit with test update; do not delete
  and recreate. Use test run --all for producer → consumer → teardown ordering
  and variable passing. A BE run includes that closure and its side effects;
  --skip-dependencies selects only the named test. Triage failed producers before
  blaming consumers starved of their token/fixture.
3. Inspect and report
   testsprite test artifact get <run-id> --out ./.testsprite/runs/<run-id>/
   testsprite test steps <test-id> --run-id <run-id> --output json
   Read failing steps, screenshots and root cause. Bare test steps <test-id>
   shows the latest run; pin the receipt's id. For empty latest steps, choose an
   earlier run from test result <test-id> --history. Report verdict and dashboard.

Exits: 0 passed; 1 failed/blocked/cancelled; 3 auth/scope; 4 not found;
5 validation; 6 conflict/precondition; 7 timeout/unsupported; 10 unavailable;
11 rate limited; 12 insufficient credits.
Dry-run and setup
--dry-run works without credentials:
testsprite test run <test-id> --dry-run --output json
testsprite test create --plan-from plan.json --dry-run --output json
Setup: npm install -g @testsprite/testsprite-cli; testsprite setup.

First-time setup: if this repo has no TestSprite tests yet, seed a broad first suite across its main user flows — not just one test — each with a concrete, observable assertion, before reporting setup as done. Try testsprite test plan generate --project <id> then test plan accept first; author plans by hand only if generation is unavailable.

CI gate: to run TestSprite on every pull request, use testsprite ci init github --project <id> --env <name>, finish the REPLACE ME step for how PRs deploy (platform-deployed previews → on: deployment_status; the workflow deploys → keep pull_request), set the TESTSPRITE_API_KEY secret, then prove it on one real, non-draft pull request. If the GitHub App already gates the project, ask before adding a second gate.
<!-- END TESTSPRITE AGENT SECTION -->
