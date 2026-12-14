const express = require("express");
const app = express()

const taskRouter = require("./routes/task.route")
const db = require("./db");

app.use(express.json())

app.set("json spaces", 2);

app.use('/api', taskRouter);

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
})