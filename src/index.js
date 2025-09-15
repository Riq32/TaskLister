document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("create-task-form");
  const taskList = document.getElementById("tasks");
  const sortSelect = document.getElementById("sort");

  const priorityOrder = { low: 1, medium: 2, high: 3 };

  let tasks = [];

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const description = document.getElementById("new-task-description").value.trim();
    const user = document.getElementById("user").value.trim();
    const dueDate = document.getElementById("due-date").value;
    const duration = document.getElementById("duration").value;
    const priority = document.getElementById("priority").value;

    if (!description) return;

    const task = {
      description,
      user,
      dueDate,
      duration,
      priority
    };

    tasks.push(task);
    renderTasks();
    form.reset();
  });

  function renderTasks() {
    taskList.innerHTML = "";

    const sortValue = sortSelect.value;
    let sortedTasks = [...tasks];

    if (sortValue === "asc") {
      sortedTasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    } else if (sortValue === "desc") {
      sortedTasks.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
    }

    for (let task of sortedTasks) {
      const li = document.createElement("li");
      li.classList.add("task-item", `priority-${task.priority}`);

      const content = document.createElement("div");
      content.classList.add("task-content");

      content.innerHTML = `
        <strong>${task.description}</strong><br/>
        ${task.user ? `<small>User: ${task.user}</small><br/>` : ""}
        ${task.dueDate ? `<small>Due: ${task.dueDate}</small><br/>` : ""}
        ${task.duration ? `<small>Duration: ${task.duration} hrs</small><br/>` : ""}
        <small>Priority: ${task.priority}</small>
      `;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("delete-btn");
      deleteBtn.addEventListener("click", () => {
        tasks = tasks.filter(t => t !== task);
        renderTasks();
      });

      li.appendChild(content);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);
    }
  }

  sortSelect.addEventListener("change", renderTasks);
});