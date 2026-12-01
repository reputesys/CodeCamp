# Web App Engineering Learning Roadmap

## Purpose

This document is the learning map for progressing from front-end layout fundamentals to planning, structuring, building, testing, and shipping complete web applications.

The goal is not just to copy code or assemble screens. The goal is to understand why an application is structured the way it is, how its parts communicate, and how to make sound engineering decisions.

We will learn the foundations first, then apply them to different product types:

- E-learning platforms
- Banking and financial applications
- WordPress plugins
- Automation applications
- OTT (over-the-top streaming) content management systems
- Video players
- AI agent systems
- Chat and messaging applications
- The interfaces that connect these systems

We will work incrementally. Each lesson should have a clear concept, a small implementation task, a test, and a review of the committed code. The learner writes and commits the code; the tutor explains, guides, and reviews.

---

## 1. Current learning checkpoint

### Repository

`reputesys/CodeCamp`

### Current project

`ui-layouts/04-admin-dashboard/`

### Completed work

- Two-column layout
- Three-column responsive layout
- Dashboard shell with sidebar and top bar
- Mobile navigation toggle in the previous dashboard exercise
- Admin dashboard page structure
- Flexbox layout for the dashboard shell
- Four statistic cards in HTML
- CSS Grid for the statistics cards
- Responsive Grid using `repeat(auto-fit, minmax(220px, 1fr))`
- Card styling: background, padding, rounded corners, and shadow

### Current pause point

The next unfinished task in the admin dashboard is typography and visual hierarchy.

The next planned CSS rule is for the statistic-card headings:

```css
.stat-card h3 {
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
}
```

After that, we planned to style the metric values so they attract more visual attention than their labels.

When returning to the dashboard exercise, first fetch the latest committed files from GitHub. Do not assume that the local or remote code has stayed unchanged.

---

## 2. The mental model: what is a web application?

A web application is a system made of cooperating parts. A useful high-level model is:

1. **User interface (frontend):** what the user sees and interacts with.
2. **Application logic (backend):** rules and operations that process requests.
3. **Data layer:** where application data is stored and retrieved.
4. **Interfaces and protocols:** how parts communicate, commonly through HTTP APIs.
5. **Identity and access control:** who the user is and what they are allowed to do.
6. **Infrastructure and operations:** where the application runs, how it is configured, monitored, and maintained.

A browser-based application might look like this:

```text
User
 |
 v
Browser
 |
 v
Frontend application
 |
 | HTTP request / response
 v
Backend application
 |
 +------> Database
 |
 +------> File / object storage
 |
 +------> External services
```

This is a conceptual map, not a rule that every project must use separate servers. A small application can combine several responsibilities in one codebase. As it grows, those responsibilities may be separated.

### Important distinction

A **website** may primarily publish information. A **web application** usually also manages state, user actions, business rules, and data. Many real products do both.

---

## 3. Learning path: from idea to deployed application

We will study these stages in order. We may revisit earlier stages as projects become more complex.

### Stage 1 — Understand the product before coding

Learn to answer:

- Who will use the application?
- What problem does it solve?
- What are the main user journeys?
- What information does it need to store?
- What can each type of user do?
- What is included in the first usable version (MVP)?

**Practice:** describe one small product, its users, and its three most important user journeys before creating files.

### Stage 2 — Understand the architecture

Learn the responsibilities of:

- Frontend
- Backend
- Database
- API
- Authentication
- Authorization
- File storage
- Background jobs
- External integrations

Understand the difference between a component, a module, a service, an application, and an external dependency.

**Practice:** draw the major parts of a simple application and explain how a user action travels through them.

### Stage 3 — Learn project and file structure

Understand that folders should communicate responsibility, not merely contain files with similar extensions.

We will study:

- Entry points
- Pages or routes
- UI components
- Layouts
- Styles
- Assets
- Features or modules
- Shared utilities
- API clients
- Backend routes/controllers
- Business logic/services
- Data models
- Database migrations
- Tests
- Configuration
- Documentation

We will compare a simple static frontend structure with a larger frontend/backend application structure. We will also learn why folder structures differ between frameworks and teams.

**Practice:** create a small project structure, explain the purpose of each folder, and trace how the application starts.

### Stage 4 — Build the frontend

Learn:

- HTML semantics and accessibility
- CSS layout: normal flow, Flexbox, Grid, responsive design
- Design systems and reusable components
- JavaScript fundamentals
- DOM and browser behavior
- Component-based UI
- State and event handling
- Forms and validation
- Routing and navigation
- Loading, empty, error, and success states

**Practice:** build interfaces from simple components into complete pages, then connect them to realistic data.

### Stage 5 — Build the backend

Learn:

- Server and request/response lifecycle
- Routes and controllers
- Input validation
- Business rules
- Authentication and authorization
- Error handling
- Logging
- Background processing
- API design and versioning

**Practice:** build a small API that supports a real frontend feature.

### Stage 6 — Model and persist data

Learn:

- Entities and relationships
- Relational database concepts
- Tables, rows, columns, and constraints
- Primary and foreign keys
- Queries and indexes
- Transactions
- Migrations
- Data validation
- Backups and recovery

**Practice:** model the data for a small feature before implementing its database operations.

### Stage 7 — Connect the system

Learn how the frontend, backend, and database work together:

1. A user performs an action.
2. The frontend validates what it reasonably can.
3. The frontend sends a request to an API.
4. The backend validates the request and checks permissions.
5. Application logic performs the operation.
6. The data layer reads or writes data when needed.
7. The backend returns a response.
8. The frontend updates the interface and handles errors.

We will learn HTTP methods, status codes, JSON, request headers, cookies, CORS, and API contracts as they become relevant.

### Stage 8 — Security and reliability

Learn security as a foundation, not as a final decoration:

- Password handling and secure authentication
- Authorization and least privilege
- Server-side validation
- Session and token handling
- Secure secrets and environment configuration
- Protection against common web vulnerabilities
- Rate limiting and abuse prevention
- Safe file uploads
- Audit trails for sensitive actions
- Data privacy and secure error messages

Financial applications and systems handling sensitive data require especially careful threat modelling, review, and compliance work. Practice projects are not production banking systems.

### Stage 9 — Test, deploy, and operate

Learn:

- Unit tests
- Integration tests
- End-to-end tests
- Accessibility checks
- Browser and responsive testing
- Build tools
- Environment variables
- Deployment
- Domains and HTTPS
- CI/CD
- Monitoring, logs, and error reporting
- Performance and caching
- Rollbacks and backups

**Practice:** deploy a small application, verify its critical user journeys, and diagnose a deliberately introduced failure.

---

## 4. How we will approach different application types

The same engineering foundations apply across products, but each domain introduces different requirements.

| Application type | Important concepts we will eventually study |
|---|---|
| E-learning app | Courses, lessons, enrolments, progress, assessments, roles, media |
| Banking app | Accounts, ledger concepts, transactions, permissions, auditability, security, reconciliation |
| WordPress plugin | WordPress hooks, actions, filters, plugin lifecycle, admin screens, database APIs, security, compatibility |
| Automation app | Triggers, actions, workflows, queues, retries, schedules, execution history |
| OTT CMS | Content catalogue, metadata, media assets, publishing workflows, entitlements, encoding pipeline integrations |
| Video player | Playback state, media formats, streaming protocols, captions, controls, accessibility |
| AI agent system | Model interfaces, tools, permissions, orchestration, state, memory, evaluations, observability |
| Chat app | Conversations, messages, delivery state, real-time communication, presence, notifications, moderation |

These are future application tracks, not eight projects to build simultaneously. We will first learn reusable foundations, then choose one small project at a time and expand it.

---

## 5. A practical project structure to learn from

There is no single correct folder structure for every web app. The structure depends on the language, framework, deployment model, team size, and product complexity.

A simple frontend-only project could begin like this:

```text
my-web-app/
├── index.html
├── styles/
│   └── main.css
├── scripts/
│   └── main.js
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

As the frontend grows, responsibilities can be grouped:

```text
my-web-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   └── main.js
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── features/
│   ├── services/
│   ├── styles/
│   └── utils/
├── tests/
├── package.json
└── README.md
```

A full-stack application might eventually have separate frontend and backend areas:

```text
my-fullstack-app/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   └── middleware/
│   └── package.json
├── database/
│   └── migrations/
├── docs/
├── tests/
└── README.md
```

These are teaching examples, not mandatory templates. For example, some frameworks use file-based routing, some colocate tests beside features, and some full-stack frameworks intentionally combine frontend and backend code. We will learn the conventions of a chosen stack before deciding on a structure.

---

## 6. Our teaching and implementation workflow

For each lesson:

1. **Concept:** understand the problem and the reason for a technique.
2. **Map:** identify which part of the application is responsible.
3. **Small task:** implement one focused change.
4. **Test:** inspect the result and try realistic edge cases.
5. **Commit:** save the learner's work to GitHub.
6. **Review:** fetch the committed files and explain what is correct and what needs improvement.
7. **Reflect:** explain the concept in the learner's own words before moving on.

The learner writes the implementation. The tutor should not replace the learning process by generating entire projects or silently making commits.

---

## 7. Immediate next learning module

The next module begins with **how a web app is structured and how it starts**.

Planned sequence:

1. What files make up a web app, and what is each responsible for?
2. What is the application entry point?
3. How does the browser load HTML, CSS, and JavaScript?
4. What is the difference between source files, public/static files, and generated build files?
5. What belongs in components, pages, layouts, features, services, and utilities?
6. How do frontend and backend folders differ?
7. How do we choose a structure that can grow without overengineering?

We will begin with a small plain HTML/CSS/JavaScript project so the fundamentals are visible. Frameworks and full-stack tooling will be introduced only after the underlying ideas make sense.

---

## Guiding principle

**Understand the system, define its responsibilities, structure it clearly, build one vertical slice at a time, test it, and improve it.**

A vertical slice means one small feature working across the necessary layers—for example, a user submitting a sign-in form, the backend validating the request, and the interface responding correctly. This helps us learn how complete applications actually work rather than learning isolated folders or technologies without context.
