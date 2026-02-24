function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    // Create single button
    const actionBtn = document.createElement("button");
    actionBtn.textContent = "Complete";
    actionBtn.classList.add("delete-btn"); // reuse CSS

    // Button click
    actionBtn.addEventListener("click", function () {
        if (!span.classList.contains("completed")) {
            // Mark as complete
            span.classList.add("completed");
            actionBtn.textContent = "Delete";
        } else {
            // Delete task
            li.remove();
        }
        updateTaskStats();
    });

    li.appendChild(span);
    li.appendChild(actionBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateTaskStats();
}

// Task counter
function updateTaskStats() {
    const tasks = document.querySelectorAll("#taskList li span");
    let completed = 0;

    tasks.forEach(task => {
        if (task.classList.contains("completed")) {
            completed++;
        }
    });

    const total = tasks.length;
    const pending = total - completed;

    document.getElementById("completedCount").textContent = completed;
    document.getElementById("pendingCount").textContent = pending;
}