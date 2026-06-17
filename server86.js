const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Background Task Function
function processTask(taskName) {

    console.log(`Starting Task: ${taskName}`);

    setTimeout(() => {

        console.log(
            `Task Completed: ${taskName}`
        );

    }, 5000); // 5 seconds
}

// API to Start Task
app.post("/start-task", (req, res) => {

    const { taskName } = req.body;

    processTask(taskName);

    res.json({
        success: true,
        message: "Background Task Started"
    });
});

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );
});