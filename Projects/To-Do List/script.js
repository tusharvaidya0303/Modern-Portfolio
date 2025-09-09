const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const listContainer = document.getElementById("list");

// Function to save tasks to local storage
function saveData() {
    localStorage.setItem("tasks", listContainer.innerHTML);
}

// Function to show tasks from local storage
function showTasks() {
    listContainer.innerHTML = localStorage.getItem("tasks");
}

// Add a new task
addButton.addEventListener("click", () => {
    if (taskInput.value === '') {
        // Display a simple message instead of an alert
        taskInput.placeholder = "You must write something!";
    } else {
        let li = document.createElement("li");
        li.innerHTML = taskInput.value;
        listContainer.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; // Unicode for the 'x' character
        li.appendChild(span);
        
        // Clear the input field and reset placeholder
        taskInput.value = "";
        taskInput.placeholder = "Add your task";

        saveData();
    }
});

// Handle clicks on list items (check or delete)
listContainer.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
});

// Load tasks when the page loads
showTasks();