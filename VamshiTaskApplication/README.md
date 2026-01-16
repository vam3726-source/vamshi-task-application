# Focus Task Tracker

A small React to-do app built to show the fundamentals: components, props, state with `useState`, event handlers, list rendering with `map`, and conditional styling. Add tasks, mark them done, delete them, and watch the totals update.

## Running it locally

1) Install once: `npm install`  
2) Start dev server: `npm run dev`  
3) Open the URL Vite prints (typically `http://localhost:5173`).

## How it works

- Type a task and hit **Add Task**. Empty entries are ignored and the input clears after adding.
- Click the checkbox to toggle complete; completed items get a different look.
- Click **Delete** to remove a task right away.
- The footer shows total tasks, completed tasks, and a simple completion rate.

## Files to know

- `src/App.jsx` – holds task state and passes props to the UI pieces.
- `src/final-project/components/` – `Header`, `TaskInput`, `TaskList`, `TaskItem`, `Footer`.
- `src/App.css`, `src/index.css` – all styling (no CSS frameworks).

## Example

1. Add “Read chapter 3”.  
2. Add “Submit assignment”.  
3. Check off “Read chapter 3”.  
4. Stats now show 2 total, 1 completed, 1 left to do.
