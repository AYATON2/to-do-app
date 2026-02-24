function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    // Toggle complete
    span.addEventListener("click", function () {
        span.classList.toggle("completed");
        updateTaskStats();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateTaskStats();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateTaskStats();
}

// 🔥 New function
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