// Show toast message
function showToast(message) {
    const toastContainer = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.classList.add("toast");
    toast.textContent = message;
    toastContainer.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    const actionBtn = document.createElement("button");
    actionBtn.textContent = "Complete";
    actionBtn.classList.add("delete-btn");

    actionBtn.addEventListener("click", function () {
        if (!span.classList.contains("completed")) {
            span.classList.add("completed");
            actionBtn.textContent = "Delete";

            // Modern toast
            showToast(`Task "${taskText}" completed ✅`);
        } else {
            li.remove();
            showToast(`Task "${taskText}" deleted 🗑️`);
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
        if (task.classList.contains("completed")) completed++;
    });

    const total = tasks.length;
    const pending = total - completed;

    document.getElementById("completedCount").textContent = completed;
    document.getElementById("pendingCount").textContent = pending;
}