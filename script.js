
document.addEventListener("DOMContentLoaded", function () {

    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");
    const resetBtn = document.getElementById("resetBtn");

    let tasks = [];

    function displayTasks() {
        taskList.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");

            const span = document.createElement("span");
            span.textContent = task + " ";

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";

            editBtn.onclick = function () {
                const updated = prompt("Edit task:", task);

                if (updated !== null && updated.trim() !== "") {
                    tasks[index] = updated.trim();
                    displayTasks();
                }
            };

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.onclick = function () {
                tasks.splice(index, 1);
                displayTasks();
            };

            li.appendChild(span);
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);

            taskList.appendChild(li);
        });
    }

    addBtn.addEventListener("click", function () {
        const task = taskInput.value.trim();

        if (task === "") {
            alert("Please enter a task!");
            return;
        }

        tasks.push(task);
        taskInput.value = "";
        displayTasks();
    });

    resetBtn.addEventListener("click", function () {
        tasks = [];
        displayTasks();
    });

});
