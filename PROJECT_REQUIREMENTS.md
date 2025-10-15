# Project Requirements — Internal Video Streaming Platform Dashboard

## 1) Summary
A secure, role-aware dashboard for managing video content and operations for an internal streaming platform. The app has a React frontend and an Express.js/Node.js backend with MongoDB (Mongoose). Authentication uses JWT; UI and API access are governed by RBAC (admin, moderator, editor).

## 2) Tech Stack
- **Frontend**: React (JavaScript), React Router, Axios, MUI (Material UI) for styling
- **Backend**: Node.js, Express.js, Mongoose (MongoDB ODM)
- **Auth**: JWT (access + refresh), httpOnly cookies for refresh token, Authorization header (Bearer) for access token
- **Security/Infra**: CORS, Helmet, Rate limiting, Input validation (e.g., `express-validator` or `zod`), Winston/Pino logging
- **Database**: MongoDB (Atlas or self-hosted)

## 3) Architecture Overview
- **Repository strategy**: Single monorepo with `frontend/` and `backend/` to simplify shared scripts and synchronized versioning.
- **Frontend -> Backend communication**: Axios over RESTful endpoints under `/api/*`.
- **Auth strategy**:
  - Access token (short-lived, e.g., 15m) in-memory or local storage (access only), sent via `Authorization: Bearer <token>` header
  - Refresh token (longer-lived, e.g., 7d) stored in httpOnly, Secure, SameSite=Lax cookie
  - Rotation on refresh with invalidation on logout
- **RBAC**:
  - Roles: `admin`, `moderator`, `editor`
  - Route middleware checks role permissions server-side; UI conditionally renders features based on role

## 4) Target Folder Structure (Monorepo)
```
/ (repo root)
  PROJECT_REQUIREMENTS.md
  .env.example
  .gitignore
  package.json            # optional root-level scripts (e.g., dev:all)
  docker-compose.yml      # optional (MongoDB + services)
  /backend
    package.json
    /src
      /config             # env, database, logger
      /loaders            # express app, DB connection
      /middlewares        # auth, error, rbac, validators
      /models             # mongoose schemas
      /controllers        # route handlers
      /routes             # express routers (modular)
      /services           # business logic (auth, content, notifications)
      /utils              # helpers (jwt, pagination, etc.)
      /jobs               # script controls (admin-only)
      /types              # JSDoc typedefs (if needed)
      server.js           # entrypoint
    /tests
  /frontend
    package.json
    /src
      /api                # axios instances, API wrappers
      /components         # shared UI components
      /pages              # route components
      /routes             # route definitions and guards
      /context            # auth provider, RBAC
      /hooks              # custom hooks
      /styles             # theme and global styles
      /utils              # helpers
      index.js
      App.js
```

## 5) Core Features
1. **Authentication**: Login/logout; token refresh; protected routes; persistent sessions via refresh cookie
2. **RBAC**: Server-side middleware + client-side guards for `admin`, `moderator`, `editor`
3. **Pages**:
   - Dashboard home (stats, recent items)
   - Content upload form (title, description, video URL(s), type, season/episode, tags, status)
   - Content list (table with filtering, sorting, status updates: pending, uploaded, duplicate)
   - Notifications page (compose/send; later integrate Firebase)
   - Script controls page (admin-only)
4. **API**: RESTful endpoints for content, users, notifications, and operational controls

## 6) API Endpoints (Initial Plan)
- **Auth**
  - POST `/api/auth/login`
  - POST `/api/auth/logout`
  - POST `/api/auth/refresh`  # rotates access + refresh tokens
  - GET  `/api/auth/me`       # current user profile + roles

- **Users** (admin-only for management)
  - GET    `/api/users`                     # list with query params (role, status, search)
  - GET    `/api/users/:id`
  - POST   `/api/users`                     # create user
  - PATCH  `/api/users/:id`                 # update role, status
  - DELETE `/api/users/:id`                 # deactivate/soft-delete

- **Content**
  - GET    `/api/content`                   # list with filters (status, type, tags, date, search)
  - GET    `/api/content/:id`
  - POST   `/api/content`                   # create/upload metadata
  - PATCH  `/api/content/:id`               # edit metadata, update status
  - DELETE `/api/content/:id`               # soft delete/archive
  - POST   `/api/content/:id/duplicate-check` # checks for duplicates by title/url/hash

- **Notifications**
  - GET    `/api/notifications`             # history
  - POST   `/api/notifications`             # create/send (later integrate Firebase push)

- **Script Controls** (admin-only)
  - GET    `/api/scripts`                   # list jobs or scripts
  - POST   `/api/scripts/run`               # trigger a script/job by key
  - GET    `/api/scripts/:id/logs`          # view execution logs

- **Audit Logs** (admin/moderator)
  - GET    `/api/audit-logs`                # query by user, action, entity, date

- **Health/Meta**
  - GET    `/api/health`                    # status, version, uptime

Notes:
- All mutating endpoints require authentication; role checks enforced by middleware.
- Use pagination (`page`, `limit`) and sorting (`sortBy`, `order`) for list endpoints.

## 7) MongoDB Schemas (Mongoose)
- **User**
  - `email: String` (unique, required)
  - `passwordHash: String` (bcrypt)
  - `roles: [String]` (enum: `admin|moderator|editor`, default: [`editor`])
  - `status: String` (enum: `active|inactive|suspended`, default: `active`)
  - `name: String`
  - `lastLoginAt: Date`
  - `createdAt: Date`, `updatedAt: Date`

- **Content**
  - `title: String` (required)
  - `description: String`
  - `videoUrls: [String]` (at least one URL)
  - `type: String` (enum: `movie|series|clip|other`)
  - `season: Number` (nullable)
  - `episode: Number` (nullable)
  - `tags: [String]`
  - `status: String` (enum: `pending|uploaded|duplicate`, default: `pending`)
  - `metadata: { durationSec?: Number, sizeBytes?: Number, source?: String }`
  - `hash: String` (optional content hash for dedupe)
  - `createdBy: ObjectId` (ref: `User`)
  - `createdAt: Date`, `updatedAt: Date`

- **Notification**
  - `title: String`
  - `message: String`
  - `channels: [String]` (e.g., `email|push|slack`; push later via Firebase)
  - `targetRoles: [String]`
  - `createdBy: ObjectId` (ref: `User`)
  - `sentAt: Date` (nullable)
  - `createdAt: Date`, `updatedAt: Date`

- **AuditLog**
  - `actor: ObjectId` (ref: `User`)
  - `action: String` (e.g., `CONTENT_CREATE`, `CONTENT_UPDATE_STATUS`, `USER_LOGIN`)
  - `entityType: String` (e.g., `Content`, `User`, `Notification`)
  - `entityId: ObjectId` (nullable)
  - `metadata: Mixed`
  - `ip: String`
  - `createdAt: Date`

- **ScriptJob** (optional, for admin scripts)
  - `key: String` (unique identifier of script)
  - `status: String` (enum: `queued|running|succeeded|failed`)
  - `logs: [String]`
  - `triggeredBy: ObjectId` (ref: `User`)
  - `startedAt: Date`, `finishedAt: Date`
  - `createdAt: Date`, `updatedAt: Date`

- **RefreshToken** (if stored server-side)
  - `userId: ObjectId`
  - `token: String` (hashed)
  - `expiresAt: Date`
  - `createdAt: Date`

## 8) RBAC Rules (High-level)
- **admin**: Full access to all CRUD, user management, script controls, audit logs
- **moderator**: Manage content and notifications; read-only users; view audit logs
- **editor**: Create/edit content they own; limited content status updates; cannot access script controls or user management

Server enforces with middleware; client hides/guards routes and actions.

## 9) Frontend Pages & Routes (Initial)
- `/login` — Login form
- `/` — Dashboard Home (protected)
- `/content` — Content list with filters/sort/table (protected)
- `/content/new` — Content upload form (protected; editor+)
- `/notifications` — Compose/send and view history (protected; moderator+)
- `/scripts` — Script controls (protected; admin only)
- `/settings/profile` — Optional profile page
- `*` — Not Found

## 10) Security & Compliance
- Use Helmet, CORS allowlist, rate limiter per IP
- Validate all inputs; sanitize descriptions; enforce URL validation
- Store refresh token in httpOnly cookies; do not expose in JavaScript
- Hash passwords with bcrypt; enforce password policy
- JWT contains minimal PII (user id, roles)
- Audit important actions

## 11) Observability & Quality
- Structured logging (request/response meta, user id)
- Error handling middleware with consistent error shape
- Unit tests for services and utils; integration tests for auth/content flows

## 12) Environments & Config
- `.env`: PORT, MONGO_URI, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET, CORS_ORIGIN, COOKIE_SECURE, NODE_ENV
- Separate dev/staging/prod configs; enable detailed logs only in non-prod

## 13) Acceptance Criteria (Phase 1)
- Users can login, stay authenticated, and logout
- Role-based UI and API access enforced
- Content can be created, edited, listed, filtered, and status updated
- Notifications can be composed and listed (sending mocked initially)
- Script controls page visible and callable only by admin
- All endpoints secured; audit log entries created for key actions

## 14) Out of Scope (Phase 1)
- Video transcoding/processing pipelines
- External storage management (S3, GCS)
- Real-time websockets; push via Firebase (planned later)

## 15) Next Steps
- Initialize backend and frontend scaffolds
- Implement auth, RBAC middleware, and initial models
- Build content list and upload forms on the frontend

