const express = require("express");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("taskflow.db");

/*
    id INTEGER Primary key, autoincrement title TEXT Required, 1--100 characters description TEXT Optional, maximum 1,000 characters priority TEXT Required; low, medium, high status TEXT Required; pending, completed due_date TEXT Optional; YYYY-MM-DD completed_at TEXT Nullable UTC timestamp created_at TEXT Required UTC timestamp updated_at TEXT Required UTC timestamp

    - Store timestamps in UTC using ISO 8601, for example 2026-12-12T01:30:00.000Z.
    - Store due dates as date-only values in YYYY-MM-DD format.
    - Use parameterized SQL for every query that includes user input.
    - Never concatenate user-provided values into SQL.
    - Validate date values in the backend; SQLite's TEXT type does not automatically guarantee a valid calendar date.
    - Keep the database file outside the publicly served frontend directory.
    - Enable SQLite foreign-key enforcement for future schema expansion.
    - Use database constraints as a second layer of data integrity.
    - Use transactions when an operation requires multiple database writes that must succeed or fail together.
*/
db.exec(`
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
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);

    CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);

    CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);

    CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at);
`);

module.exports = db;