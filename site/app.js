/**
 * ISIT 300 - Week 6 Todo List
 * Class 1 and 2 baseline, plus due date sorting and ASC/DESC toggle.
 */

// 1) Select the DOM nodes.
const form = document.querySelector("#todo-form");
const titleInput = document.querySelector("#todo-title");
const notesInput = document.querySelector("#todo-notes");
const dueInput = document.querySelector("#todo-due");
const todoList = document.querySelector("#todo-list");
const emptyState = document.querySelector("#empty-state");
const todoCount = document.querySelector("#todo-count");
const sortButton = document.querySelector("#sort-button");

// 2) Load the saved state. Each todo is an object.
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let sortDirection = localStorage.getItem("sortDirection") || "ASC";

// 3) Update the empty state and count.
function updateListMeta() {
    emptyState.hidden = todos.length !== 0;
    if (todos.length === 1) {
        todoCount.textContent = "1 item";
    } else {
        todoCount.textContent = todos.length + " items";
    }
}

// Save the array and sort direction to LocalStorage.
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("sortDirection", sortDirection);
}

// B feature: sort the array of objects by due date only.
function sortTodos() {
    todos.sort(function (a, b) {
        // Tasks without due dates always go last.
        if (!a.dueDate && !b.dueDate) {
            return 0;
        }
        if (!a.dueDate) {
            return 1;
        }
        if (!b.dueDate) {
            return -1;
        }

        // Date inputs store dates as YYYY-MM-DD.
        if (sortDirection === "ASC") {
            return a.dueDate.localeCompare(b.dueDate);
        } else {
            return b.dueDate.localeCompare(a.dueDate);
        }
    });
}

// 4) Create one list item from a todo object.
function addTodoItem(todo, index) {
    const item = document.createElement("li");
    item.className = "todo-item";

    if (todo.completed) {
        item.classList.add("is-complete");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-check";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", "Complete " + todo.title);

    checkbox.addEventListener("change", function () {
        todo.completed = checkbox.checked;
        renderTodos();
    });

    const body = document.createElement("div");
    body.className = "todo-body";

    const title = document.createElement("p");
    title.className = "todo-title";
    title.textContent = todo.title;
    body.appendChild(title);

    if (todo.notes) {
        const notes = document.createElement("p");
        notes.className = "todo-notes";
        notes.textContent = todo.notes;
        body.appendChild(notes);
    }

    const dueDate = document.createElement("p");
    dueDate.className = "todo-meta";
    dueDate.textContent = todo.dueDate ? "Due: " + todo.dueDate : "No due date";
    body.appendChild(dueDate);

    const actions = document.createElement("div");
    actions.className = "todo-actions";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn icon";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete " + todo.title);
    deleteButton.addEventListener("click", function () {
        todos.splice(index, 1);
        renderTodos();
    });

    actions.appendChild(deleteButton);
    item.appendChild(checkbox);
    item.appendChild(body);
    item.appendChild(actions);
    todoList.appendChild(item);
}

// Sort, redraw and save whenever the array changes.
function renderTodos() {
    sortTodos();
    todoList.innerHTML = "";
    for (let i = 0; i < todos.length; i++) {
        addTodoItem(todos[i], i);
    }
    sortButton.textContent = sortDirection;
    updateListMeta();
    saveTodos();
}

// 5) Listen for the form submit event.
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const title = titleInput.value.trim();

    if (title === "") {
        console.warn("A task title is required.");
        titleInput.focus();
        return;
    }
    if (!form.reportValidity()) {
        return;
    }

    const todo = {
        title: title,
        notes: notesInput.value.trim(),
        dueDate: dueInput.value,
        completed: false
    };

    todos.push(todo);
    form.reset();
    renderTodos();
});

// A feature: reverse the sort direction and redraw the list.
sortButton.addEventListener("click", function () {
    if (sortDirection === "ASC") {
        sortDirection = "DESC";
    } else {
        sortDirection = "ASC";
    }
    renderTodos();
});

// 6) Initial UI state, including tasks saved on previous visits.
renderTodos();
