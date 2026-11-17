# SIS 5 - Task Manager

Task management app made with Vue 3, Pinia and Ant Design Vue.

## Project structure
- `src/stores/taskStore.js` - Pinia store (tasks, filters, actions)
- `src/composables/useTaskForm.js` - form state and validation
- `src/composables/useTaskActions.js` - add / edit / delete with messages
- `src/components/` - TaskForm, TaskFilters, TaskStats, TaskList

## Features
- add, edit, delete tasks
- mark task as done
- priority and due date
- search and filters
- statistics with progress bar
- tasks are saved in localStorage
