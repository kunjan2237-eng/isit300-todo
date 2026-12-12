# ISIT 300 Todo List

Week 6 Taskboard built from the class starter HTML, CSS and JavaScript scaffold.

## Run the app

1. Open the project folder in a terminal with Docker running.
2. Run `docker compose up -d`.
3. Open http://localhost:8080.
4. To stop the server, run `docker compose down`.

## Features

- Add tasks with a required title, optional notes and optional due date.
- Clear the form without deleting saved tasks.
- Mark tasks complete or incomplete and delete tasks.
- Update the item count and empty state when the list changes.
- Save tasks to LocalStorage so they remain after a page refresh.
- Sort tasks by due date, with undated tasks last in both directions.
- Click ASC/DESC to switch between earliest and latest due dates first. Completed tasks stay in date order.
- Save the selected sort direction in LocalStorage.

## How to test

1. Add three tasks with different due dates in mixed order, and one without a due date.
2. Check that ASC lists the earliest date first and the undated task last.
3. Click ASC; check that the button reads DESC and the latest date is first.
4. Mark a task complete and check that its date position stays the same.
5. Refresh the page; verify the tasks, completion status and sort direction are retained.
6. Delete a task and refresh again; verify it stays deleted.
7. Delete all remaining tasks; verify the empty message and 0 items appear.
8. Check the browser developer console for errors.

The app uses plain HTML, CSS and JavaScript. No API keys or database are needed.
