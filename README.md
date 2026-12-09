# Reminders — Apple Glassmorphism To-Do App

A sleek, macOS-inspired frosted glass (glassmorphism) to-do list web application built with vanilla HTML, CSS, and JavaScript. Tasks are saved automatically in the browser using `localStorage`, so your reminders persist across page reloads.

## Preview

<!-- ![App Screenshot](https://img.magnific.com/free-vector/trendy-glassmorphism-background-with-glossy-frosted-efect_1017-55317.jpg?semt=ais_hybrid&w=740&q=80) -->


![Reminders & Focus App Preview](./preview.png)

## Features

- **Apple Frosted-Glass UI:** Translucent `backdrop-filter: blur()` window with macOS traffic-light header controls and ambient gradient orbs.
- **Category Tags:** Organize reminders under **Work**, **Study**, or **Personal** color-coded badges.
- **Instant Filtering:** Switch seamlessly between **All**, **Pending**, and **Done** tasks.
- **Persistent Storage:** Automatically saves, updates, and deletes tasks in `localStorage`.
- **Live Task Counter & Date:** Displays today's date and tracks remaining pending tasks in real time.

## Project Structure

```text
apple-todo-app/
├── index.html       # Main HTML layout and structure
├── style.css        # Glassmorphism styling, blur effects, and responsive layout
├── script.js        # Task management logic, filters, and localStorage sync
├── screenshot.png   # App preview image displayed in README
└── README.md        # Project documentation