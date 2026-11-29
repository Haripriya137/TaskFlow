
// Select HTML elements
const taskInput = document.getElementById("task-title");
const taskCategory = document.getElementById("task-category");
const taskDate = document.getElementById("task-date");
const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

// Select dashboard statistics
const statNumbers = document.querySelectorAll(".stat-card p");

// Store tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskInput.value.trim();
    const category = taskCategory.value;
    const date = taskDate.value;

    if (title === "" || category === "Select Category") {
        alert("Please enter a task title and select a category.");
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        category: category,
        date: date,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    displayTasks();
    updateStats();

    taskForm.reset();
});

// Save tasks in browser storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks on the webpage
function displayTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<p>No tasks added yet.</p>";
        return;
    }

    tasks.forEach(function(task) {
        const taskCard = document.createElement("div");
        taskCard.className = "task-card";

        const taskTitle = document.createElement("h3");
        taskTitle.textContent = task.title;

        const taskDetails = document.createElement("p");
        taskDetails.textContent =
            task.category + (task.date ? " | Due: " + task.date : "");

        const status = document.createElement("p");
        status.textContent = task.completed ? "Completed" : "Pending";

        if (task.completed) {
            taskTitle.style.textDecoration = "line-through";
        }

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.type = "button";

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
            updateStats();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
            updateStats();
        });

        taskCard.appendChild(taskTitle);
        taskCard.appendChild(taskDetails);
        taskCard.appendChild(status);
        taskCard.appendChild(completeButton);
        taskCard.appendChild(deleteButton);

        taskList.appendChild(taskCard);
    });
}

// Update dashboard statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    const today = new Date().toLocaleDateString("en-CA");

    const overdue = tasks.filter(function(task) {
        return task.date && task.date < today && !task.completed;
    }).length;

    statNumbers[0].textContent = total;
    statNumbers[1].textContent = completed;
    statNumbers[2].textContent = pending;
    statNumbers[3].textContent = overdue;
}

// Load saved tasks when the page opens
displayTasks();
updateStats();
