const express = require("express");
const app = express()

const taskRouter = require("./routes/task")

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
})