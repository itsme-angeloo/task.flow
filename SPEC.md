# TaskFlow --- Personal Task Manager

## Full Project Specification

**Project type:** Learning project / portfolio application\
**Primary focus:** Express.js backend engineering\
**Frontend approaches:** Vanilla JavaScript and React.js\
**Backend:** Node.js + Express.js\
**Database:** SQLite\
**API style:** REST, JSON\
**Database access:** Direct SQL queries (no ORM in Version 1)

------------------------------------------------------------------------

## 1. Project Overview

TaskFlow is a personal task management application that allows a user to
create, view, update, complete, filter, search, and delete tasks.

The project is intentionally designed to teach backend engineering
fundamentals while providing two frontend implementations:

-   **Frontend A --- Vanilla:** HTML, CSS, and Vanilla JavaScript.
-   **Frontend B --- React:** React.js consuming the exact same
    Express.js API.

Both frontends must use the same backend and SQLite database. The
backend must not depend on which frontend is being used.

### Main learning objectives

By completing this project, you should gain practical experience with:

-   Node.js and Express.js fundamentals.
-   REST API design and HTTP methods/status codes.
-   Routing, controllers, services, repositories, and middleware.
-   SQLite schema design and SQL queries.
-   Request validation and centralized error handling.
-   Filtering, searching, sorting, and pagination.
-   API integration using `fetch()`.
-   React components, props, state, and hooks.
-   Automated API/integration testing.
-   Debugging, Git workflows, and documentation.

------------------------------------------------------------------------

## 2. Scope and Versions

### Version 1 --- Single-user Task Manager

The first version is a single-user application. It does not require
registration, login, multi-user ownership, or role-based access.

Included:

1.  Create a task.
2.  List tasks.
3.  View a task.
4.  Edit a task.
5.  Delete a task.
6.  Change task status.
7.  Set task priority and due date.
8.  Search and filter tasks.
9.  Sort and paginate results.
10. View dashboard statistics.

Not included in Version 1:

-   User accounts or authentication.
-   Multi-user support.
-   Team collaboration.
-   Task comments or attachments.
-   Notifications or email reminders.
-   Recurring tasks.
-   AI features.

### Frontend implementation plan

Build both frontends, but do not build them simultaneously if doing so
makes backend learning harder.

1.  Implement and test the API independently.
2.  Build the Vanilla JavaScript frontend.
3.  Build a separate React frontend using the same API.
4.  Verify that both frontends behave consistently.

The two frontends are alternative clients. They must not have separate
databases or duplicate backend business logic.

------------------------------------------------------------------------

## 3. Technology Stack

  -----------------------------------------------------------------------
  Layer                   Technology              Responsibility
  ----------------------- ----------------------- -----------------------
  Runtime                 Node.js                 Run JavaScript on the
                                                  server

  Backend framework       Express.js              HTTP server, routing,
                                                  middleware

  Database                SQLite                  Persist task records

  Database driver         `better-sqlite3`,       Execute SQL
                          `sqlite3`, or           
                          `node:sqlite`           

  Vanilla frontend        HTML, CSS, JavaScript   First browser client

  React frontend          React.js                Second browser client

  API format              JSON                    Exchange data

  API testing             Postman or Bruno        Manual API testing

  Automated testing       Node test runner or     Test backend behavior
                          Jest + Supertest        

  Version control         Git                     Track changes
  -----------------------------------------------------------------------

**Database driver note:** Choose one SQLite driver and use it
consistently. Do not add an ORM in Version 1. The goal is to learn SQL
and understand how the backend interacts with the database.

------------------------------------------------------------------------

## 4. Functional Requirements

### FR-01 --- Create a task

A user can create a task with:

  -----------------------------------------------------------------------
  Field                   Required                Rules
  ----------------------- ----------------------- -----------------------
  `title`                 Yes                     Trimmed; 1--100
                                                  characters

  `description`           No                      String or `null`;
                                                  maximum 1,000
                                                  characters

  `priority`              Yes                     `low`, `medium`, or
                                                  `high`; default
                                                  `medium`

  `due_date`              No                      Valid calendar date in
                                                  `YYYY-MM-DD` format or
                                                  `null`

  `status`                No                      Defaults to `pending`;
                                                  creation should
                                                  normally start pending
  -----------------------------------------------------------------------

Backend-generated fields:

-   `id`
-   `created_at`
-   `updated_at`
-   `completed_at`

Clients must not supply or override these fields.

### FR-02 --- List tasks

The user can retrieve all tasks.

Requirements:

-   Return newest-created tasks first by default.
-   Support status and priority filters.
-   Support title search.
-   Support sorting.
-   Support pagination.
-   Return pagination metadata.
-   Return an empty array when no records match.

### FR-03 --- Retrieve one task

The user can retrieve a task using its numeric ID.

-   Return `200 OK` and the task if found.
-   Return `400 Bad Request` for a malformed ID.
-   Return `404 Not Found` if the ID is valid but no task exists.

### FR-04 --- Update a task

The user can partially update a task.

Editable fields:

-   `title`
-   `description`
-   `priority`
-   `due_date`

Use `PATCH`. Only supplied fields should change. Reject an empty object
and reject unknown or read-only fields.

Task status should be changed through the dedicated status endpoint.

### FR-05 --- Delete a task

The user can permanently delete a task.

-   Return `200 OK` with a success message when deleted.
-   Return `404 Not Found` if the task does not exist.
-   Do not report success if no record was deleted.

### FR-06 --- Change task status

The user can change a task's status to:

-   `pending`
-   `completed`

Rules:

-   When status becomes `completed`, set `completed_at` to the current
    UTC timestamp.
-   When status changes back to `pending`, set `completed_at` to `null`.
-   Update `updated_at` whenever a task changes.
-   Reject any other status.

### FR-07 --- Dashboard statistics

Provide:

-   `total`: all tasks.
-   `pending`: tasks with pending status.
-   `completed`: tasks with completed status.
-   `overdue`: pending tasks whose due date is earlier than today's
    date.

Statistics must be calculated by the backend from the database. They
must not be calculated from only the currently visible page of frontend
results.

------------------------------------------------------------------------

## 5. Data Model and SQLite Specification

Database file: `taskflow.db`

### 5.1 Tasks table

  Column           Type      Constraints / Meaning
  ---------------- --------- ------------------------------------
  `id`             INTEGER   Primary key, autoincrement
  `title`          TEXT      Required, 1--100 characters
  `description`    TEXT      Optional, maximum 1,000 characters
  `priority`       TEXT      Required; `low`, `medium`, `high`
  `status`         TEXT      Required; `pending`, `completed`
  `due_date`       TEXT      Optional; `YYYY-MM-DD`
  `completed_at`   TEXT      Nullable UTC timestamp
  `created_at`     TEXT      Required UTC timestamp
  `updated_at`     TEXT      Required UTC timestamp

Suggested schema:

``` sql
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL
        CHECK (length(trim(title)) BETWEEN 1 AND 100),
    description TEXT
        CHECK (description IS NULL OR length(description) <= 1000),
    priority TEXT NOT NULL DEFAULT 'medium'
        CHECK (priority IN ('low', 'medium', 'high')),
    status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'completed')),
    due_date TEXT,
    completed_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
```

Suggested indexes:

``` sql
CREATE INDEX IF NOT EXISTS idx_tasks_status
ON tasks(status);

CREATE INDEX IF NOT EXISTS idx_tasks_priority
ON tasks(priority);

CREATE INDEX IF NOT EXISTS idx_tasks_due_date
ON tasks(due_date);

CREATE INDEX IF NOT EXISTS idx_tasks_created_at
ON tasks(created_at);
```

### 5.2 Database rules

-   Store timestamps in UTC using ISO 8601, for example
    `2026-12-12T01:30:00.000Z`.
-   Store due dates as date-only values in `YYYY-MM-DD` format.
-   Use parameterized SQL for every query that includes user input.
-   Never concatenate user-provided values into SQL.
-   Validate date values in the backend; SQLite's `TEXT` type does not
    automatically guarantee a valid calendar date.
-   Keep the database file outside the publicly served frontend
    directory.
-   Enable SQLite foreign-key enforcement for future schema expansion.
-   Use database constraints as a second layer of data integrity.
-   Use transactions when an operation requires multiple database writes
    that must succeed or fail together.

------------------------------------------------------------------------

## 6. REST API Specification

Base URL:

``` text
http://localhost:3000/api
```

All request and response bodies use JSON unless otherwise specified.

### 6.1 Endpoint summary

  Method     Endpoint              Purpose                    Success status
  ---------- --------------------- -------------------------- ----------------
  `GET`      `/tasks`              List tasks                 200
  `GET`      `/tasks/:id`          Get one task               200
  `POST`     `/tasks`              Create task                201
  `PATCH`    `/tasks/:id`          Update task fields         200
  `DELETE`   `/tasks/:id`          Delete task                200
  `PATCH`    `/tasks/:id/status`   Change task status         200
  `GET`      `/tasks/stats`        Get dashboard statistics   200

Register the `/tasks/stats` route before `/tasks/:id` if your routing
setup could otherwise interpret `stats` as an ID.

### 6.2 GET `/api/tasks`

Retrieve a paginated list of tasks.

Supported query parameters:

  Parameter    Example        Default        Rules
  ------------ -------------- -------------- -------------------------------
  `status`     `pending`      None           `pending` or `completed`
  `priority`   `high`         None           `low`, `medium`, or `high`
  `search`     `meeting`      Empty          Search task title
  `page`       `1`            `1`            Positive integer
  `limit`      `10`           `10`           Positive integer, maximum 100
  `sort`       `created_at`   `created_at`   Allowlisted field
  `order`      `desc`         `desc`         `asc` or `desc`

Allowed sort fields:

-   `created_at`
-   `updated_at`
-   `due_date`
-   `title`
-   `priority`
-   `status`

Example:

``` http
GET /api/tasks?status=pending&priority=high&page=1&limit=10
```

Example response:

``` json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Learn Express.js",
      "description": "Practice REST API development",
      "priority": "high",
      "status": "pending",
      "due_date": "2026-12-20",
      "completed_at": null,
      "created_at": "2026-12-12T00:00:00.000Z",
      "updated_at": "2026-12-12T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalItems": 1,
    "totalPages": 1
  }
}
```

Rules:

-   Combine supplied filters using `AND`.
-   Search should match task titles and should be safely parameterized.
-   Escape SQL `LIKE` wildcard characters if literal substring search is
    intended.
-   SQL sort column names and sort directions cannot be safely treated
    as ordinary value parameters. Validate them against explicit
    allowlists before building the query.
-   Use a deterministic secondary sort, such as `id DESC`, to keep
    pagination stable when primary sort values are equal.
-   If there are no results, return `data: []`.
-   If there are no results, `totalPages` may be `0`; document and use
    this convention consistently.

### 6.3 GET `/api/tasks/:id`

Example:

``` http
GET /api/tasks/1
```

Success response:

``` json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Practice REST API development",
    "priority": "high",
    "status": "pending",
    "due_date": "2026-12-20",
    "completed_at": null,
    "created_at": "2026-12-12T00:00:00.000Z",
    "updated_at": "2026-12-12T00:00:00.000Z"
  }
}
```

### 6.4 POST `/api/tasks`

Example request:

``` http
POST /api/tasks
Content-Type: application/json
```

``` json
{
  "title": "Practice Express.js",
  "description": "Build a task management API",
  "priority": "high",
  "due_date": "2026-12-20"
}
```

Success:

-   HTTP `201 Created`.
-   Return the complete newly created task in `data`.

If optional fields are omitted:

-   `description` becomes `null`.
-   `priority` defaults to `medium`.
-   `due_date` becomes `null`.
-   `status` is always initialized to `pending`.
-   Timestamps are generated by the backend.

Reject client-supplied `id`, `status`, `completed_at`, `created_at`, and
`updated_at` in the creation payload.

### 6.5 PATCH `/api/tasks/:id`

Example:

``` http
PATCH /api/tasks/1
Content-Type: application/json
```

``` json
{
  "title": "Master Express.js",
  "priority": "medium"
}
```

Rules:

-   Update only supplied editable fields.
-   Preserve fields not included in the request.
-   Reject an empty update object.
-   Reject unknown fields.
-   Reject attempts to modify read-only fields or status through this
    endpoint.
-   Validate all supplied values.
-   Update `updated_at`.
-   Return the complete updated task.

### 6.6 DELETE `/api/tasks/:id`

Example:

``` http
DELETE /api/tasks/1
```

Success response:

``` json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

Use HTTP `200 OK`. Return `404` if the task does not exist.

### 6.7 PATCH `/api/tasks/:id/status`

Request:

``` json
{
  "status": "completed"
}
```

Rules:

-   Accept only `pending` or `completed`.
-   Set `completed_at` when completing.
-   Clear `completed_at` when reopening.
-   Update `updated_at`.
-   Return the updated task.
-   Return `404` if the task does not exist.

### 6.8 GET `/api/tasks/stats`

Example response:

``` json
{
  "success": true,
  "data": {
    "total": 20,
    "pending": 12,
    "completed": 8,
    "overdue": 3
  }
}
```

Define the overdue calculation consistently using the server's chosen
business timezone. For this learning project, use the server's
configured timezone or UTC consistently and document it. A due date is
overdue when it is before today's date and the task is pending.

------------------------------------------------------------------------

## 7. Validation Specification

All validation must happen on the backend, even if the frontend also
validates fields.

### Task title

-   Required when creating.
-   Must be a string.
-   Trim leading and trailing whitespace.
-   Must contain at least one non-whitespace character.
-   Maximum 100 characters.

### Description

-   Optional.
-   Must be a string or `null`.
-   Maximum 1,000 characters.

### Priority

Allowed values:

``` text
low
medium
high
```

### Status

Allowed values:

``` text
pending
completed
```

Status changes are only accepted by the dedicated status endpoint.

### Due date

-   Optional.
-   Must be `null` or a real calendar date in `YYYY-MM-DD` format.
-   Reject impossible dates such as `2026-02-30`.
-   Do not silently convert malformed dates.

### ID

-   Must be a positive integer.
-   Reject empty, negative, decimal, or non-numeric IDs.

### Query parameters

-   `page` and `limit` must be valid positive integers.
-   `limit` must not exceed 100.
-   `sort` must match the allowlist.
-   `order` must be `asc` or `desc`.
-   Filter values must match the allowed enums.

------------------------------------------------------------------------

## 8. Response and Error Format

Use a consistent response structure.

### Successful response

``` json
{
  "success": true,
  "data": {}
}
```

### Successful message response

``` json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

### Validation error

``` json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "title",
      "message": "Title is required"
    }
  ]
}
```

### Not found

``` json
{
  "success": false,
  "message": "Task not found"
}
```

### Internal server error

``` json
{
  "success": false,
  "message": "Internal server error"
}
```

Do not return stack traces, SQL statements, filesystem paths, or
sensitive implementation details to the client.

### HTTP status codes

  -----------------------------------------------------------------------
  Status                  Meaning                 Usage
  ----------------------- ----------------------- -----------------------
  200                     OK                      Successful read,
                                                  update, or delete

  201                     Created                 Successful task
                                                  creation

  400                     Bad Request             Invalid ID, query, or
                                                  request data

  404                     Not Found               Unknown endpoint or
                                                  missing task

  405                     Method Not Allowed      Unsupported method, if
                                                  explicitly implemented

  415                     Unsupported Media Type  Unsupported request
                                                  content type

  500                     Internal Server Error   Unexpected server-side
                                                  failure
  -----------------------------------------------------------------------

For malformed JSON, return `400 Bad Request`. For unsupported content
types on endpoints that require JSON, return
`415 Unsupported Media Type`.

------------------------------------------------------------------------

## 9. Backend Architecture

Use a layered structure so HTTP handling, business logic, and database
access are not mixed together.

### Suggested folder structure

``` text
taskflow/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── task.controller.js
│   ├── services/
│   │   └── task.service.js
│   ├── repositories/
│   │   └── task.repository.js
│   ├── routes/
│   │   └── task.routes.js
│   ├── middleware/
│   │   ├── error.middleware.js
│   │   ├── not-found.middleware.js
│   │   └── validate-content-type.middleware.js
│   ├── validators/
│   │   └── task.validator.js
│   ├── utils/
│   │   └── response.js
│   ├── app.js
│   └── server.js
├── database/
│   └── taskflow.db
├── public/
│   └── vanilla/
│       ├── index.html
│       ├── css/
│       │   └── style.css
│       └── js/
│           └── app.js
├── client-react/
│   ├── src/
│   ├── public/
│   └── package.json
├── tests/
│   ├── tasks.test.js
│   └── helpers/
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

### Layer responsibilities

  Layer          Responsibility
  -------------- ------------------------------------------------------
  Routes         Map HTTP methods and paths to middleware/controllers
  Controllers    Read request data and produce HTTP responses
  Services       Apply business rules and coordinate operations
  Repositories   Execute SQL queries and return database results
  Validators     Validate request bodies and query parameters
  Middleware     Handle cross-cutting request/response behavior
  Config         Set up database and application configuration

### Request lifecycle

Example: `POST /api/tasks`

1.  Express receives the HTTP request.
2.  JSON parsing middleware parses the request body.
3.  Router matches the endpoint.
4.  Validation middleware or validator checks the payload.
5.  Controller calls the service.
6.  Service applies business rules.
7.  Repository executes a parameterized SQL query.
8.  The result returns through the layers.
9.  Controller sends a JSON response.

Do not put all application logic inside route handlers or `app.js`.

------------------------------------------------------------------------

## 10. Frontend A --- Vanilla JavaScript Requirements

Purpose: Learn how a browser communicates with a backend without a
frontend framework.

### UI sections

#### Dashboard summary

Display:

-   Total tasks.
-   Pending tasks.
-   Completed tasks.
-   Overdue tasks.

Load these values from `GET /api/tasks/stats`.

#### Task creation form

Fields:

-   Title.
-   Description.
-   Priority dropdown.
-   Due date.
-   Create button.

On submission:

1.  Validate basic user input for usability.
2.  Send a `POST /api/tasks` request.
3.  Display API validation errors if the request fails.
4.  Refresh the task list and dashboard if successful.
5.  Reset the form after successful creation.

#### Task list

Each task should show:

-   Title.
-   Description.
-   Priority.
-   Status.
-   Due date.
-   Created date, if useful.
-   Edit action.
-   Delete action.
-   Complete/reopen action.

#### Filters and search

Provide:

-   Status filter.
-   Priority filter.
-   Title search.
-   Sort control.
-   Pagination controls.

When filter values change, request the corresponding API results. Reset
to page 1 when a filter or search term changes.

#### Edit task

Allow the user to edit:

-   Title.
-   Description.
-   Priority.
-   Due date.

Use `PATCH /api/tasks/:id`.

#### Delete task

-   Ask for confirmation before deleting.
-   Call `DELETE /api/tasks/:id`.
-   Refresh the list and dashboard after success.

#### Status toggle

-   Call `PATCH /api/tasks/:id/status`.
-   Update the displayed status after a successful response.

### Vanilla frontend requirements

-   Use `fetch()` for API calls.
-   Do not access SQLite from browser code.
-   Do not hardcode task records.
-   Show loading, empty, success, and error states.
-   Prevent accidental duplicate form submissions while a request is in
    progress.
-   Render user-provided text safely. Prefer `textContent` over
    inserting untrusted strings with `innerHTML`.
-   Keep API request logic separate from DOM rendering where practical.

------------------------------------------------------------------------

## 11. Frontend B --- React.js Requirements

Purpose: Rebuild the client using React while keeping the Express API
unchanged.

The React app must use the same endpoints and response contracts as the
Vanilla frontend.

### Suggested component structure

``` text
client-react/
└── src/
    ├── components/
    │   ├── DashboardStats.jsx
    │   ├── TaskForm.jsx
    │   ├── TaskList.jsx
    │   ├── TaskItem.jsx
    │   ├── TaskFilters.jsx
    │   ├── Pagination.jsx
    │   └── ConfirmDialog.jsx
    ├── pages/
    │   └── Dashboard.jsx
    ├── services/
    │   └── taskApi.js
    ├── hooks/
    │   └── useTasks.js
    ├── App.jsx
    └── main.jsx
```

### React learning requirements

Implement and understand:

-   Functional components.
-   Props.
-   `useState`.
-   `useEffect`.
-   Controlled form inputs.
-   Event handling.
-   Conditional rendering.
-   Rendering lists with stable keys.
-   Loading and error states.
-   Separating API calls from presentation components.

React Router is optional for this project because Version 1 can be a
single-page dashboard.

### React frontend behavior

It must support all the same features as the Vanilla frontend:

-   Display dashboard statistics.
-   List tasks.
-   Create tasks.
-   Edit tasks.
-   Delete tasks.
-   Change task status.
-   Search and filter.
-   Sort and paginate.

Do not add a second backend or duplicate business rules in React. The
backend remains the source of truth.

------------------------------------------------------------------------

## 12. Non-functional Requirements

### Security

-   Use parameterized SQL queries.
-   Validate all incoming data on the server.
-   Allowlist SQL sort columns and sort directions.
-   Do not expose the SQLite database file through static serving.
-   Do not expose stack traces or secrets.
-   Keep secrets and environment-specific configuration in environment
    variables.
-   Avoid unsafe HTML insertion of user-controlled text.
-   If frontends are served from a different origin, configure CORS for
    the specific allowed origin rather than allowing every origin
    unnecessarily.

### Reliability

-   Handle database errors.
-   Handle malformed JSON.
-   Handle unknown routes.
-   Use centralized error middleware.
-   Ensure task updates do not partially apply if a multi-step database
    operation fails.

### Maintainability

-   Keep controllers thin.
-   Put business rules in services.
-   Put SQL operations in repositories.
-   Avoid duplicated validation and response logic.
-   Use consistent naming conventions.
-   Document non-obvious decisions.

### Performance

-   Add indexes for commonly filtered/sorted fields.
-   Use pagination.
-   Avoid loading the entire task table for dashboard statistics.
-   Use SQL aggregation for statistics.

------------------------------------------------------------------------

## 13. Testing Requirements

Test the API independently of either frontend.

### Manual testing

Use Postman or Bruno to test every endpoint.

Test:

-   Valid requests.
-   Missing required fields.
-   Invalid enum values.
-   Invalid dates.
-   Malformed IDs.
-   Non-existent task IDs.
-   Empty update payload.
-   Unknown request fields.
-   Pagination boundaries.
-   Combined filters.
-   Search with special characters.
-   Database persistence after server restart.

### Automated testing

Use a test runner and an HTTP testing library such as Supertest.

At minimum, test:

1.  Health check or server availability, if implemented.
2.  Listing tasks when the database is empty.
3.  Creating a valid task.
4.  Rejecting an invalid task.
5.  Retrieving an existing task.
6.  Returning 404 for a missing task.
7.  Updating only supplied fields.
8.  Rejecting an empty update.
9.  Deleting a task.
10. Rejecting a second deletion of the same task.
11. Changing status to completed.
12. Reopening a completed task.
13. Filtering and searching.
14. Pagination metadata.
15. Dashboard statistics.
16. Unknown API routes.
17. Malformed JSON.
18. SQL injection resistance.

Use a separate temporary test database. Tests must not modify your
development database.

------------------------------------------------------------------------

## 14. Development Milestones

Complete the milestones in order. Do not move forward just because the
code runs; make sure you understand what you implemented.

### Milestone 1 --- Project setup

-   [ ] Initialize the Node.js project.
-   [ ] Configure npm scripts.
-   [ ] Install Express.js and one SQLite driver.
-   [ ] Create the Express application.
-   [ ] Create the server entry point.
-   [ ] Configure JSON parsing.
-   [ ] Connect to SQLite.
-   [ ] Create the tasks table and indexes.
-   [ ] Add a basic health endpoint.
-   [ ] Serve the Vanilla frontend.

**Exit criteria:** The server starts, connects to SQLite, and can serve
the frontend.

### Milestone 2 --- Basic REST API

-   [ ] Implement `GET /api/tasks`.
-   [ ] Implement `GET /api/tasks/:id`.
-   [ ] Implement `POST /api/tasks`.
-   [ ] Implement `PATCH /api/tasks/:id`.
-   [ ] Implement `DELETE /api/tasks/:id`.
-   [ ] Test all endpoints manually.

**Exit criteria:** CRUD operations work and data persists after restart.

### Milestone 3 --- Validation and errors

-   [ ] Validate task creation.
-   [ ] Validate task updates.
-   [ ] Validate IDs.
-   [ ] Validate dates and enum values.
-   [ ] Implement centralized error handling.
-   [ ] Implement unknown-route handling.
-   [ ] Handle malformed JSON.
-   [ ] Test failure scenarios.

**Exit criteria:** Invalid requests fail predictably with consistent
JSON errors.

### Milestone 4 --- Additional API features

-   [ ] Implement task status endpoint.
-   [ ] Implement status filtering.
-   [ ] Implement priority filtering.
-   [ ] Implement title search.
-   [ ] Implement pagination.
-   [ ] Implement sorting.
-   [ ] Implement dashboard statistics.

**Exit criteria:** All seven required endpoints work and combined
filters return correct results.

### Milestone 5 --- Vanilla frontend

-   [ ] Build dashboard summary.
-   [ ] Build task creation form.
-   [ ] Display tasks from the API.
-   [ ] Implement edit behavior.
-   [ ] Implement delete behavior.
-   [ ] Implement status toggle.
-   [ ] Implement filters and search.
-   [ ] Implement pagination.
-   [ ] Add loading, empty, and error states.

**Exit criteria:** The application is usable through the Vanilla
frontend.

### Milestone 6 --- React frontend

-   [ ] Set up the React application.
-   [ ] Configure the API base URL.
-   [ ] Build reusable components.
-   [ ] Implement task listing.
-   [ ] Implement task creation and editing.
-   [ ] Implement deletion and status changes.
-   [ ] Implement filters and pagination.
-   [ ] Implement dashboard statistics.
-   [ ] Add loading, empty, and error states.

**Exit criteria:** The React frontend supports the same features and
uses the same API.

### Milestone 7 --- Testing and hardening

-   [ ] Add automated API tests.
-   [ ] Use a separate test database.
-   [ ] Test success and failure cases.
-   [ ] Test persistence.
-   [ ] Test SQL injection resistance.
-   [ ] Review input validation.
-   [ ] Review error handling.
-   [ ] Review frontend output safety.
-   [ ] Verify both frontends against the same backend.

**Exit criteria:** Tests pass and both frontends behave consistently.

### Milestone 8 --- Documentation and release

-   [ ] Write project overview in README.
-   [ ] Document prerequisites and installation.
-   [ ] Document environment variables.
-   [ ] Document database setup.
-   [ ] Document all API endpoints.
-   [ ] Include example request and response bodies.
-   [ ] Document how to run each frontend.
-   [ ] Document how to run tests.
-   [ ] Add screenshots of both frontends.
-   [ ] Review Git history and remove accidental secrets.

**Exit criteria:** Another developer can clone the repository, run the
project, and understand the API without asking you for instructions.

------------------------------------------------------------------------

## 15. Acceptance Criteria

TaskFlow Version 1 is complete when:

-   [ ] The Express server starts without errors.
-   [ ] SQLite stores tasks persistently.
-   [ ] All seven required endpoints work.
-   [ ] CRUD operations work correctly.
-   [ ] Server-side validation rejects invalid input.
-   [ ] Missing records return correct 404 responses.
-   [ ] Status changes correctly manage `completed_at`.
-   [ ] Filtering and search can be combined.
-   [ ] Pagination metadata is accurate.
-   [ ] Sorting is restricted to allowed fields.
-   [ ] Dashboard statistics are calculated by the backend.
-   [ ] Errors follow a consistent JSON structure.
-   [ ] SQL queries use parameterized values.
-   [ ] The Vanilla frontend supports all required features.
-   [ ] The React frontend supports all required features.
-   [ ] Both frontends use the same API and database.
-   [ ] Automated tests use a separate test database.
-   [ ] README contains setup and API documentation.

------------------------------------------------------------------------

## 16. Git and Development Workflow

Use Git from the beginning.

Suggested milestone commits:

``` text
chore: initialize project structure
feat: configure express server and sqlite database
feat: implement task CRUD endpoints
feat: add request validation and error handling
feat: add task filtering and pagination
feat: add task statistics endpoint
feat: build vanilla javascript frontend
feat: build react frontend
test: add task API integration tests
docs: document setup and API endpoints
```

Recommended habits:

-   Commit after meaningful, working milestones.
-   Keep changes focused.
-   Do not commit `.env`, database files containing personal data, or
    `node_modules`.
-   Keep `.env.example` with placeholder values.
-   Run tests before committing.
-   Read diffs before committing.
-   Avoid large, unrelated refactors while implementing a feature.

------------------------------------------------------------------------

## 17. Suggested Environment Configuration

Example `.env.example`:

``` env
PORT=3000
NODE_ENV=development
DATABASE_PATH=./database/taskflow.db
```

Requirements:

-   Load environment variables at application startup.
-   Validate required configuration.
-   Do not commit real secrets.
-   Ensure the database directory exists before opening the database.
-   Use a separate database path for tests.

------------------------------------------------------------------------

## 18. Future Enhancements --- Version 2

Do not implement these until Version 1 is complete.

Potential additions:

-   User registration and login.
-   Password hashing.
-   Session-based authentication or token-based authentication.
-   User-owned tasks.
-   Role-based authorization, if roles become necessary.
-   Task categories and tags.
-   Task comments.
-   Recurring tasks.
-   Email reminders.
-   Soft deletion and restore.
-   Activity history.
-   Rate limiting.
-   API documentation using OpenAPI/Swagger.
-   Database migrations.
-   Deployment and monitoring.

When adding authentication, update the data model so each task belongs
to a user. Enforce ownership in the backend, not merely in the frontend.

------------------------------------------------------------------------

## 19. Rules for Using AI as a Learning Mentor

Use AI to accelerate learning without outsourcing the thinking.

Good uses:

-   Ask for explanations of unfamiliar Express.js concepts.
-   Share an error and ask for help understanding its cause.
-   Ask for a code review after implementing a feature.
-   Ask for edge cases you may have missed.
-   Ask for test scenarios.
-   Ask for architectural feedback.
-   Ask AI to explain trade-offs between two approaches.

Avoid:

-   Asking AI to generate the entire project.
-   Copying code you cannot explain.
-   Accepting architectural changes without understanding them.
-   Asking AI to fix everything before investigating the error yourself.

### Suggested workflow for each feature

1.  Read the requirement.
2.  Write down the expected request and response.
3.  Identify the route, controller, service, repository, and validation
    involved.
4.  Implement the smallest working version.
5.  Test the happy path.
6.  Test failure cases.
7.  Review the code and explain it in your own words.
8.  Commit the completed work.

------------------------------------------------------------------------

## 20. Definition of Success

The goal is not simply to finish a task manager.

By the end, you should be able to explain and demonstrate:

-   How an HTTP request enters an Express application.
-   How middleware works and why its order matters.
-   How routes connect to controllers.
-   Why business logic belongs in services.
-   Why database access belongs in repositories.
-   How SQL queries retrieve and modify records.
-   How to validate untrusted input.
-   How to handle errors consistently.
-   How to design and test REST endpoints.
-   How a frontend consumes an API.
-   Why the same backend can serve multiple frontend frameworks.

**Final principle:** Build it, understand it, test it, and be able to
explain it. A working application is the deliverable; the engineering
knowledge you gain is the real achievement.
