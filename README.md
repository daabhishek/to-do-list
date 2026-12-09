# Reminders — Apple Glassmorphism To-Do App

A sleek, macOS-inspired frosted glass (glassmorphism) to-do list web application built with vanilla HTML, CSS, and JavaScript. Tasks are saved automatically in the browser using `localStorage`, so your reminders persist across page reloads.

## Features

- **Apple Frosted-Glass UI:** Translucent `backdrop-filter: blur()` window with macOS traffic-light header controls and ambient gradient orbs.
- **Category Tags:** Organize reminders under **Work**, **Study**, or **Personal** color-coded badges.
- **Instant Filtering:** Switch seamlessly between **All**, **Pending**, and **Done** tasks.
- **Persistent Storage:** Automatically saves, updates, and deletes tasks in `localStorage`.
- **Live Task Counter & Date:** Displays today's date and tracks remaining pending tasks in real time.

## Project Structure

```text
apple-todo-app/
├── index.html      # Main HTML layout and structure
├── style.css       # Glassmorphism styling, blur effects, and responsive layout
├── script.js       # Task management logic, filters, and localStorage sync
└── README.md       # Project documentation