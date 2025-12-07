let taskList = document.getElementById("taskList");

// Load tasks on startup
window.onload = () => {
    let saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach(task => showTask(task));
};

function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value === "") return alert("Enter something!");

    showTask(input.value);
    saveTask(input.value);

    input.value = "";
}

function showTask(task) {
    let li = document.createElement("li");
    li.innerHTML = `${task} <span onclick="deleteTask(this)">❌</span>`;
    taskList.appendChild(li);
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function deleteTask(element) {
    let task = element.parentElement.textContent.replace("❌", "").trim();
    
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    element.parentElement.remove();
}
