const express = require("express");
const taskRouter = require("./routes/task.route");
const authRouter = require("./routes/auth.route");
const db = require("./db");

const app = express()
app.use(express.json())

console.log(
    db.prepare("PRAGMA foreign_keys").get()
);

app.set("json spaces", 2);
app.use('/api', taskRouter);
app.use('/api/auth', authRouter)

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
})