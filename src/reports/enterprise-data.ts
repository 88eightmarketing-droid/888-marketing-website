
export type Stage = "live" | "in_progress" | "roadmap";
export type FilterStage = "all" | Stage;

export type Domain =
  | "Transport & Browser"
  | "Identity & Access"
  | "App & Data Integrity"
  | "Store Floor & Devices"
  | "Payments & Compliance"
  | "Redundancy & Recovery";

export interface ControlItem {
  id: string;
  control: string;
  domain: Domain;
  stage: Stage;
  scope: string;
  verification: string;
}

export const DOMAINS: Domain[] = [
  "Transport & Browser",
  "Identity & Access",
  "App & Data Integrity",
  "Store Floor & Devices",
  "Payments & Compliance",
  "Redundancy & Recovery",
];

export const CONTROLS: ControlItem[] = [
  // Transport & Browser
  {
    id: "tb-1",
    control: "TLS 1.3 + 2-year HSTS preload",
    domain: "Transport & Browser",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "`Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` enforced in production.",
  },
  {
    id: "tb-2",
    control: "Browser hardening header suite",
    domain: "Transport & Browser",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, and `Permissions-Policy` active.",
  },
  {
    id: "tb-3",
    control: "Strip broad wildcard CORS on HTML pages",
    domain: "Transport & Browser",
    stage: "in_progress",
    scope: "Angeles OS (Carnitas El Rincón)",
    verification: "Active hardening PR removing `Access-Control-Allow-Origin: *` from rendered HTML responses.",
  },

  // Identity & Access
  {
    id: "ia-1",
    control: "PostgreSQL Row-Level Security (RLS)",
    domain: "Identity & Access",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "Database-enforced tenant and role isolation on core tables; queries cannot bypass policy.",
  },
  {
    id: "ia-2",
    control: "Role-based route & handler guards",
    domain: "Identity & Access",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "`refuse()` guards verified across 30+ protected routes and 41 handlers with structural regression tests on Studio 8; session-gated staff and door endpoints on Angeles OS.",
  },
  {
    id: "ia-3",
    control: "5-attempt database-backed account lockout",
    domain: "Identity & Access",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "Password and PIN logins lock after 5 consecutive failures, persisted in the database rather than volatile memory.",
  },
  {
    id: "ia-4",
    control: "Timing-safe secret comparison",
    domain: "Identity & Access",
    stage: "live",
    scope: "Studio 8 & core auth paths",
    verification: "Uses `crypto.timingSafeEqual` to eliminate timing side-channels on token and secret checks.",
  },
  {
    id: "ia-5",
    control: "Zero secrets or PINs in client bundles",
    domain: "Identity & Access",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "Audited `NEXT_PUBLIC_*` variables confirm zero private keys, service tokens, or staff PINs ship to browsers.",
  },
  {
    id: "ia-6",
    control: "Lock down 6 legacy & inventory API routes",
    domain: "Identity & Access",
    stage: "in_progress",
    scope: "Angeles OS (Carnitas El Rincón)",
    verification: "Active hardening PR gating `sold-out`, `inventory/sheets`, `inventory/moves`, `inventory/photo`, `doc/[name]`, and `orders`.",
  },
  {
    id: "ia-7",
    control: "Timing-safe CRON_SECRET verification",
    domain: "Identity & Access",
    stage: "in_progress",
    scope: "Angeles OS cron routes",
    verification: "Active hardening PR upgrading `cron/os`, `cron/keepalive`, and `cron/missed-orders` to `crypto.timingSafeEqual`.",
  },
  {
    id: "ia-8",
    control: "Accessible show-password toggle across all logins",
    domain: "Identity & Access",
    stage: "in_progress",
    scope: "Owner iPad, store tablets, staff & admin",
    verification: "Active UX hardening PR: default masked, tap-to-reveal eye toggle, auto-hides on submit, autofill and paste safe (NIST SP 800-63B-4 aligned).",
  },
  {
    id: "ia-9",
    control: "Owner MFA, WebAuthn passkeys & hardware keys",
    domain: "Identity & Access",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Phishing-resistant FIDO2/WebAuthn and TOTP MFA for owner and corporate admin accounts per NIST SP 800-63B-4.",
  },
  {
    id: "ia-10",
    control: "Breached-password screening & NIST password policy",
    domain: "Identity & Access",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "15-char minimum single-factor (8-char with MFA) plus k-anonymity HIBP breach-list screening and no-reuse checks.",
  },
  {
    id: "ia-11",
    control: "Single-use time-limited resets & remote session logout",
    domain: "Identity & Access",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Verified-email reset tokens with short TTL, active device/session list, and one-click remote sign-out.",
  },

  // App & Data Integrity
  {
    id: "ad-1",
    control: "Parameterized queries & strict UUID validation",
    domain: "App & Data Integrity",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "Eliminates SQL injection vectors and rejects malformed resource identifiers before database access.",
  },
  {
    id: "ad-2",
    control: "Database-level idempotency constraints",
    domain: "App & Data Integrity",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "Unique keys and constraints prevent double-invoicing and duplicate order creation on network retries.",
  },
  {
    id: "ad-3",
    control: "CSV formula-injection neutralization",
    domain: "App & Data Integrity",
    stage: "live",
    scope: "Studio 8 & Angeles OS exports",
    verification: "Sanitizes leading formula characters (`=`, `+`, `-`, `@`) so exported spreadsheets cannot execute macros.",
  },
  {
    id: "ad-4",
    control: "Automated pre- and post-change QC gates",
    domain: "App & Data Integrity",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "Lint, strict TypeScript, 1,321/1,321 Studio 8 unit tests, 58/58 Angeles OS unit tests, and full production build before release.",
  },
  {
    id: "ad-5",
    control: "Sanitized 500 error responses & geocode rate limiting",
    domain: "App & Data Integrity",
    stage: "in_progress",
    scope: "Angeles OS (Carnitas El Rincón)",
    verification: "Active hardening PR removing raw error leaks in `os/sold-out` and adding rate limits to the geocode proxy.",
  },
  {
    id: "ad-6",
    control: "Automated CI SAST, dependency & secret scanning",
    domain: "App & Data Integrity",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Continuous pull-request checks blocking high-severity CVEs, leaked credentials, and unsafe code patterns.",
  },

  // Store Floor & Devices
  {
    id: "sf-1",
    control: "Offline-first walk-in order queue with recovery",
    domain: "Store Floor & Devices",
    stage: "live",
    scope: "Angeles OS store tablets",
    verification: "Local queue buffers orders during store internet blips with visible retry and discard controls so orders are never silently lost.",
  },
  {
    id: "sf-2",
    control: "Idle auto-lock on owner iPads & store tablets",
    domain: "Store Floor & Devices",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Configurable inactivity timeout automatically locks unattended owner and back-office screens.",
  },
  {
    id: "sf-3",
    control: "Apple Business Manager & MDM Single-App Kiosk Mode",
    domain: "Store Floor & Devices",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Supervised iPads locked to POS/OS app with separate per-store Managed Apple IDs — never shared iCloud with Photos or Messages sync.",
  },
  {
    id: "sf-4",
    control: "Vault-managed credential rotation (zero plain-text sharing)",
    domain: "Store Floor & Devices",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Centralized secret vault with scheduled rotation and immediate offboarding revocation for store managers and staff.",
  },

  // Payments & Compliance
  {
    id: "pc-1",
    control: "PCI-DSS v4.0.1 scope minimization via hosted tokenization",
    domain: "Payments & Compliance",
    stage: "roadmap",
    scope: "Enterprise QSR Tier (Stripe / Square)",
    verification: "All cardholder data (PAN) handled exclusively by PCI-validated processors (SAQ A / P2PE) — zero PAN storage on app servers.",
  },
  {
    id: "pc-2",
    control: "Immutable append-only audit logs",
    domain: "Payments & Compliance",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Tamper-evident trail recording every menu, price, refund, discount, and role change with actor, timestamp, and before/after values.",
  },
  {
    id: "pc-3",
    control: "SOC 2 Type II readiness controls & evidence collection",
    domain: "Payments & Compliance",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Formal policies, access reviews, change-management records, and continuous monitoring aligned to AICPA Trust Services Criteria.",
  },

  // Redundancy & Recovery
  {
    id: "rr-1",
    control: "Edge-distributed Vercel production hosting",
    domain: "Redundancy & Recovery",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "Global CDN edge routing, isolated immutable deployments, and instant rollback to last known-good build.",
  },
  {
    id: "rr-2",
    control: "Automated daily encrypted database backups",
    domain: "Redundancy & Recovery",
    stage: "live",
    scope: "Studio 8 & Angeles OS",
    verification: "Daily encrypted snapshots stored in private, access-controlled object buckets isolated from public traffic.",
  },
  {
    id: "rr-3",
    control: "Multi-region read/edge redundancy & synthetic monitors",
    domain: "Redundancy & Recovery",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Automated multi-region health probes with instant paging on elevated latency, 5xx spikes, or checkout failures.",
  },
  {
    id: "rr-4",
    control: "Quarterly backup-restore & failover drills",
    domain: "Redundancy & Recovery",
    stage: "roadmap",
    scope: "Enterprise QSR Tier",
    verification: "Scheduled restore tests into isolated staging environments measuring real Recovery Time (RTO) and Recovery Point (RPO).",
  },
];

export const STAGE_LABEL: Record<Stage, string> = {
  live: "Verified Live",
  in_progress: "In Progress",
  roadmap: "Enterprise Tier",
};

export const STUDIO_8_TESTS = 1321;
export const ANGELES_OS_TESTS = 58;
export const TOTAL_TESTS = STUDIO_8_TESTS + ANGELES_OS_TESTS;

export const ARCHITECTURE_NODES = [
  { id: "clients", label: "Store Tablets & Owner iPads", detail: "Offline queue · MDM kiosk (Tier)", kind: "terminal" as const },
  { id: "edge", label: "Vercel Edge + TLS 1.3", detail: "2-yr HSTS · Security headers", kind: "box" as const },
  { id: "auth", label: "Auth & RBAC Guard", detail: "refuse() · 5-try lockout · timing-safe", kind: "decision" as const },
  { id: "api", label: "Validated API Layer", detail: "UUID checks · Idempotency · Rate limits", kind: "box" as const },
  { id: "db", label: "PostgreSQL + RLS", detail: "Row-level tenant & role isolation", kind: "box" as const },
  { id: "vault", label: "Backups & Tokenized Pay", detail: "Private daily snapshots · Zero PAN", kind: "terminal" as const },
];

export const ARCHITECTURE_EDGES = [
  { from: "clients", to: "edge", label: "HTTPS" },
  { from: "edge", to: "auth", label: "Session" },
  { from: "auth", to: "api", label: "Verified" },
  { from: "api", to: "db", label: "Parameterized" },
  { from: "db", to: "vault", label: "Encrypted", dashed: true },
];

export const QSR_BENCHMARK_ROWS = [
  [
    "Payment Card Security (PCI-DSS v4.0.1)",
    "Zero PAN on store or app servers; P2PE terminals and hosted tokenization (51 future-dated v4.0.1 controls mandatory since March 31, 2025).",
    "Hosted payment separation; no raw card storage.",
    "Full SAQ A / P2PE scope-minimized Stripe & Square architecture with annual attestation package.",
  ],
  [
    "Authentication & Passwords (NIST SP 800-63B-4)",
    "Phishing-resistant MFA for corporate/owner logins, breached-password screening, 15-char single-factor or 8-char + MFA, paste & reveal support.",
    "5-attempt DB lockout, timing-safe checks, show-password PR in review.",
    "WebAuthn passkeys/hardware keys, HIBP k-anonymity blocklist, device list & remote logout.",
  ],
  [
    "Store Tablet & Kiosk Lockdown (ABM / MDM)",
    "Supervised iPads locked in Single-App Mode via Apple Business Manager; zero personal iCloud accounts or cross-store photo/message sync.",
    "Session-gated staff/door endpoints & offline order queue.",
    "Managed Apple IDs per store, Autonomous Single-App Mode, idle auto-lock, vault credential rotation.",
  ],
  [
    "Auditability & Compliance (SOC 2 Type II)",
    "Immutable audit trail for menu, pricing, refund, and permission changes; continuous control evidence for enterprise vendor reviews.",
    "Structural RBAC regression tests & pre/post-change QC gates.",
    "Append-only audit logs + formal SOC 2 Type II readiness controls and vendor security packet.",
  ],
  [
    "Multi-Unit Redundancy & Resilience",
    "Edge-distributed cloud hosting, offline store continuity during ISP outages, Failure Mode analysis, and tested backup restores.",
    "Vercel global edge, daily encrypted backups, offline walk-in order queue.",
    "Multi-region read/edge failover, synthetic uptime alerting, and quarterly timed restore drills.",
  ],
];

export const VERIFIED_CHECKLIST = [
  {
    text: "TLS 1.3 with 2-year HSTS preload and full browser security header suite",
    done: true,
    meta: "Studio 8 & Angeles OS",
  },
  {
    text: "PostgreSQL Row-Level Security (RLS) and verified RBAC route guards (30+ routes, 41 handlers)",
    done: true,
    meta: "Structural tests passing",
  },
  {
    text: "5-attempt database-backed account lockout on password and PIN logins",
    done: true,
    meta: "Persistent across restarts",
  },
  {
    text: "Zero secrets, private keys, or PINs exposed in NEXT_PUBLIC_* client bundles",
    done: true,
    meta: "Bundle audited",
  },
  {
    text: "Parameterized queries, UUID validation, DB idempotency, and CSV formula neutralization",
    done: true,
    meta: "Injection & duplicate safe",
  },
  {
    text: "Pre- and post-change QC gates: 1,321/1,321 Studio 8 tests and 58/58 Angeles OS tests",
    done: true,
    meta: "Lint, TS & build verified",
  },
  {
    text: "Automated daily encrypted database backups stored in private buckets",
    done: true,
    meta: "Isolated from public access",
  },
  {
    text: "Offline-first walk-in order queueing with explicit retry/discard recovery on store tablets",
    done: true,
    meta: "Store ISP resilience",
  },
];

export const FAILURE_SCENARIOS = [
  {
    title: "Store internet drops during peak lunch rush",
    detail: "Store tablets buffer walk-in orders locally in an offline-first queue with visible retry and discard controls so cashiers never lose a ticket or double-charge when connectivity returns.",
  },
  {
    title: "Brute-force or credential-stuffing attack on staff or owner login",
    detail: "Database-backed 5-attempt lockout halts repeated guesses across sessions, paired with timing-safe secret verification and upcoming WebAuthn MFA plus breached-password screening.",
  },
  {
    title: "Double-tap or network retry triggers duplicate order or invoice",
    detail: "Database-level idempotency constraints and strict UUID validation guarantee that retried requests resolve cleanly without duplicate billing or kitchen tickets.",
  },
  {
    title: "Code change risks breaking production checkout or permissions",
    detail: "Every fix runs mandatory pre- and post-change QC gates — lint, strict TypeScript, 1,379 automated tests, and full production build verification — with instant Vercel rollback if needed.",
  },
  {
    title: "Accidental data deletion or regional database incident",
    detail: "Automated daily encrypted backups sit in private buckets today, with quarterly timed restore drills on the Enterprise QSR roadmap to prove real RTO and RPO numbers.",
  },
];

export const ACTIVE_AND_ROADMAP_ROWS = [
  {
    lead: "PR 1",
    title: "Enterprise Login UX Standard (Show-Password Toggle)",
    detail: "Accessible eye toggle on every password field across owner iPad, store tablet, staff, and admin logins — default masked, auto-hides on submit, autofill and paste safe.",
    meta: "All login surfaces",
    status: { label: "In Progress" },
  },
  {
    lead: "PR 2",
    title: "Carnitas API, Cron & Header Hardening",
    detail: "Auth-gating 6 legacy/inventory API routes, timing-safe CRON_SECRET checks across all 3 cron jobs, stripping broad CORS from HTML pages, sanitizing 500 errors, and rate-limiting the geocode proxy.",
    meta: "Angeles OS",
    status: { label: "In Progress" },
  },
  {
    lead: "Phase 1",
    title: "Identity & Session Hardening (NIST SP 800-63B-4)",
    detail: "Optional MFA / WebAuthn passkeys and hardware keys for owner accounts, breached-password screening, single-use time-limited email resets, active device list with remote logout, and tablet idle auto-lock.",
    meta: "Enterprise QSR Tier",
    status: { label: "Enterprise Tier" },
  },
  {
    lead: "Phase 2",
    title: "Store Fleet MDM & Vault-Managed Secrets",
    detail: "Apple Business Manager enrollment, Autonomous Single-App Kiosk Mode on store iPads, dedicated per-store Managed Apple IDs (never shared iCloud), and zero plain-text credential sharing.",
    meta: "Enterprise QSR Tier",
    status: { label: "Enterprise Tier" },
  },
  {
    lead: "Phase 3",
    title: "Compliance & Verified Failover Drills (PCI-DSS v4.0.1 / SOC 2)",
    detail: "Tokenized zero-PAN payment scope documentation, immutable append-only audit logs, SOC 2 Type II readiness controls, multi-region redundancy, synthetic uptime monitors, CI SAST, and quarterly backup-restore drills.",
    meta: "Enterprise QSR Tier",
    status: { label: "Enterprise Tier" },
  },
];

export const REFERENCE_LINKS = [
  {
    title: "PCI DSS v4.0.1 E-Commerce & Scope Reduction Guidance",
    site: "PCI Security Standards Council",
    date: "2025",
    href: "https://blog.pcisecuritystandards.org/coffee-with-the-council-podcast-guidance-for-pci-dss-e-commerce-requirements-effective-after-31-march-2025",
    mark: "PCI",
  },
  {
    title: "NIST SP 800-63B-4: Digital Identity Guidelines — Authentication & Authenticator Management",
    site: "NIST",
    date: "Aug 2025",
    href: "https://www.nist.gov/publications/nist-sp-800-63b-4digital-identity-guidelines-authentication-and-authenticator",
    mark: "NIST",
  },
  {
    title: "Autonomous Single-App Mode & Supervised Device Management",
    site: "Apple Developer",
    href: "https://developer.apple.com/documentation/devicemanagement/autonomoussingleappmode",
    mark: "MDM",
  },
  {
    title: "Advancing Cloud Resiliency & Failure Mode Analysis in QSR Operations",
    site: "McDonald's Technical Blog",
    href: "https://medium.com/mcdonalds-technical-blog/improve-system-resiliency-using-failure-mode-and-effects-analysis-b1642fc1eb67",
    mark: "QSR",
  },
];

export const TOC_ITEMS = [
  { label: "Executive Posture", id: "overview" },
  { label: "Security Coverage by Domain", id: "coverage" },
  { label: "Interactive Control Matrix", id: "controls" },
  { label: "Defense-in-Depth Architecture", id: "architecture" },
  { label: "Enterprise QSR Benchmark Comparison", id: "qsr-benchmarks" },
  { label: "Redundancy, Offline Resilience & QC", id: "redundancy" },
  { label: "Active PRs & Enterprise Rollout", id: "rollout" },
];

