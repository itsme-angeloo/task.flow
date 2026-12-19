const express = require("express");
const router = express.Router();
const db = require("../db")

const dateRegex = /^\d{4}-\d{2}-\d{2}$/
const allowedPriority = ["low", "medium", "high"];
const allowedStatus = ["pending", "completed"];
/*
 * POST /api/tasks
 * Creates a new task in SQLite.
 *
 * 1. REQUEST BODY (JSON)
 *    - title (string, required): 1-100 chars after .trim()
 *    - description (string | null, optional): default null, max 1000 chars
 *    - priority (string, optional): default 'medium', allowed: 'low' | 'medium' | 'high'
 *    - status (string, optional): default 'pending', allowed: 'pending' | 'completed'
 *    - due_date (string | null, optional): default null, format 'YYYY-MM-DD'
 *
 * 2. VALIDATION CHECKLIST (Return 400 { error: "..." } on failure)
 *    [ ] title: is a string AND trimmed length is between 1 and 100
 *    [ ] description: undefined/null OR (is a string AND length <= 1000)
 *    [ ] priority: undefined OR in ['low', 'medium', 'high'] (fallback: 'medium')
 *    [ ] status: undefined OR in ['pending', 'completed'] (fallback: 'pending')
 *    [ ] due_date: undefined/null/'' OR valid 'YYYY-MM-DD' calendar date (fallback: null)
 *
 * 3. DATABASE STEP
 *    [ ] INSERT INTO tasks (title, description, priority, status, due_date) VALUES (?, ?, ?, ?, ?)
 *    [ ] Fetch the newly inserted row using lastInsertRowid
 *
 * 4. RESPONSES
 *    - 201 Created: { task: { id, title, description, priority, status, due_date, ... } }
 *    - 400 Bad Request: { error: "Validation error message" }
 *    - 500 Internal Server Error: { error: "Database error message" }
 * 
    router.post('/tasks', (req, res) => {
    // TODO: 1. Extract fields from req.body
    // TODO: 2. Validate fields & apply defaults
    // TODO: 3. Insert into SQLite & fetch created task
    // TODO: 4. Return 201 with { task }
    });

*/

router.patch('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    if(!Number.isInteger(id) ||id <= 0){
        return res.status(400).json({error: `Invalid task ID`});
    }

    try{
        const result = updateTask(id, req.body ?? {});

        if(result.changes === 0){
            return res.status(404).json({error: `Task not found or invalid fields provided`});
        }

        const updated = getTask(id);

        return res.status(200).json(updated);

    }catch(err){
        if(String(err.message).includes(`CHECK constraint fields`)){
            return res.status(400).json({error: err.message});
        }

        return res.status(500).json({error: `Internal Server Error ${err.message}`});
    }

});

const ALLOWED_FIELDS = ['title', 'description', 'status', 'priority', 'due_date'];

function updateTask(id, body){
    const updates = [];
    const values = [];

    for (const field of ALLOWED_FIELDS){
        if(body[field] !== undefined){
            updates.push(`${field} = ?`);
            values.push(body[field]);
        }
    } 

    if(updates.length === 0){
        return {changes: 0};
    }

    updates.push(`updated_at= datetime('now')`);
    values.push(id);

    return db.prepare(`UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`).run(...values);
}


router.post('/tasks', (req, res) => {
    const rawTitle = req.body?.title;
    const title = rawTitle.trim();
    const description = req.body?.description === undefined ? null : req.body?.description;
    const priority = req.body?.priority === undefined ? "medium" : req.body?.priority;
    const status = req.body?.status === undefined ? "pending" : req.body?.status;
    const due_date = req.body?.due_date === undefined ? "null" : req.body?.due_date;

    const error = validateTaskData(req.body);

    if(error){
        return res.status(400).json({error: error})
    }

    const output = createTask(title, description, priority, status, due_date);

    res.status(201).json(output)
});

router.get('/tasks', (req, res) => {
    const data = getAllTask()

    res.status(200).json(data);
})

router.get('/tasks/:id', (req, res) => {
    const rawId = req.params.id;
    const id = Number(rawId);

    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({error: `Invalid task ID`});
    }

    const taskData = getTask(id)

    if(!taskData){
        return res.status(404).json({error: `Task not found`});
    }

    res.status(200).json(taskData)
});

router.delete('/tasks/:id', (req, res) => {
    const rawId = req.params.id;
    const id = Number(rawId);

    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({error: `Invalid task ID`})
    }

    try{
        const info = deleteTask(id);

        if(info.changes > 0){
            return res.status(404).json({error: `Task not found`});
        }

        return res.sendStatus(204);

    }catch(err){
        return res.status(500).json({error: err.message})
    }

});

function validateTaskData(data){
    const rawTitle = data?.title;
    const title = rawTitle.trim();
    const description = data?.description === undefined ? null : data?.description;
    const priority = data?.priority;
    const status = data?.status;
    const due_date = data?.due_date === undefined ? null : data?.due_date;

    if(title === undefined){
        return `Title must not be empty or undefined!`;
    }

    if(typeof title !== "string"){
        return `Title must be a type of string!`;
    }

    if(description !== null && typeof description !== "string"){
        return `Description must be a type of string!`;
    }

    if(title.length < 1 || title.length > 100){
        return `Title must be between 1 and 100 characters!`
    }

    if(description.length > 1000){
        return `Description must not exceeds 1000 characters!`
    }

    if(priority !== undefined && !allowedPriority.includes(priority.toLowerCase())){
        return `Priority must be either low, medium and high only!`;
    }

    if(status !== undefined && !allowedStatus.includes(status)){
        return `Status must be either pending and completed only!`;
    }

    if(due_date !== null && !dateRegex.test(due_date)){
        return `Due Date must be on YYYY-MM-DD!`;
    }

    return null;

}

function createTask(title, description, priority, status, due_date){
    const row = db.prepare("INSERT INTO tasks (title, description, priority, status, due_date) VALUES (?, ?, ?, ?, ?) RETURNING *").get(title, description, priority, status, due_date);

    return row;
}

function getAllTask(){
    const allTask = db.prepare(`SELECT * FROM tasks`).all();

    return allTask;
}

function getTask(id){
    const row = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(id)

    return row;
}

function deleteTask(id){
    return db.prepare(`DELETE FROM tasks WHERE ID = ?`).run(id);
}

module.exports = router;