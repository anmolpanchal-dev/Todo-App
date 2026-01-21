# My Smart TODO App

A simple and elegant to-do application built with vanilla JavaScript, HTML, and CSS. Manage your daily tasks with ease and persistence using browser local storage.

## Features

- ✅ **Add Tasks**: Create new tasks with a due date
- 📅 **Date Selection**: Set deadlines for each task using a date picker
- 🗑️ **Delete Tasks**: Remove completed or unwanted tasks
- 💾 **Local Storage**: All tasks are automatically saved in your browser's local storage
- 🎨 **Beautiful UI**: Modern gradient design with smooth animations
- 📱 **Responsive Design**: Clean and intuitive interface

## Project Structure

```
├── index.html      # Main HTML structure
├── style.css       # Styling and animations
├── script.js       # JavaScript functionality
└── README.md       # Project documentation
```

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies or installations required

### Installation

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start managing your tasks!

## Usage

1. **Enter a Task**: Type your task in the input field
2. **Select a Date**: Pick a due date from the date picker
3. **Add Task**: Click the "Add" button to add the task to your list
4. **View Tasks**: All tasks appear in the display area below
5. **Delete Task**: Click the "Delete" button next to any task to remove it

## How It Works

### Local Storage
All your tasks are automatically saved to your browser's local storage, so your tasks persist even after you close the browser.

### Key Functions

- **`addTodo()`**: Adds a new task to the list with validation
- **`displayItems()`**: Renders all tasks from the todoList array
- **`deleteTodo(index)`**: Removes a task by index and updates storage

## Styling Highlights

- **Gradient Background**: Purple gradient (from #667eea to #764ba2)
- **Card Design**: White container with shadow and border-radius
- **Smooth Animations**: Pop-in animation for the app and slide animation for tasks
- **Interactive Elements**: Hover effects on buttons for better UX

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Edit existing tasks
- Mark tasks as complete/incomplete
- Task categories or tags
- Local time zone support
- Import/export functionality
- Dark mode theme

## License

This project is free to use and modify for personal and educational purposes.

---

**Enjoy organizing your tasks!** 📝
