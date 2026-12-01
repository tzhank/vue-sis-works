# SIS 6 - Task Manager with authorization

SIS 5 task manager (Vue 3, Pinia, Ant Design Vue) with login added.

## Run
```
npm install
npm run dev
```

Demo account: `student@kbtu.kz` / `123456`

## What was added in SIS 6
- `src/stores/authStore.js` - auth store: token, login(), logout(), token is saved in localStorage
- `src/router/index.js` - Vue Router with protected routes (navigation guard)
- `src/views/LoginPage.vue` - login page (email, password, validation)
- `src/views/TasksPage.vue` - the old task manager page, now with Logout button
- `src/App.vue` - now only contains `<router-view />`

## How login works
There is no backend in this project, so the login is a demo. The store checks the
email and password and creates a token in the browser (`demo-token-...`).
It is not a real server token. With a real API, `login()` would send the data to the
server and save the token from the response.

## Routes
- `/` - tasks, only for logged in users
- `/login` - only for guests (logged in users are sent to `/`)
