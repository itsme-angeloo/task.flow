const express = require("express");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("taskflow.db");

db.exec(`PRAGMA foreign_keys = ON;`);

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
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
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);

    CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);

    CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);

    CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at);
`);

module.exports = db;