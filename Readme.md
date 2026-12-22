# Task Manager

A small browser-based app for keeping track of tasks.

## Features
- Add, edit and delete tasks (Enter saves an edit, Escape cancels)
- Mark tasks as complete
- Filter by All, Active or Completed
- Tasks persist after a page refresh
- Responsive layout

## Tech stack
HTML, CSS and vanilla JavaScript. Data is stored in the browser's `localStorage`. No dependencies or build step.

## How to run
1. Clone or download this repository.
2. Open `index.html` in a modern browser.

## Project structure
- `index.html`: page markup
- `style.css`: styling
- `script.js`: task state, rendering and event handling

## How it works
Tasks are held in an array. Each change updates the array, saves it to `localStorage` and redraws the list. User text is inserted as plain text, never as HTML.