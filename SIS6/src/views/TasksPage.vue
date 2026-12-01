<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useTaskActions } from '../composables/useTaskActions'
import TaskForm from '../components/TaskForm.vue'
import TaskStats from '../components/TaskStats.vue'
import TaskFilters from '../components/TaskFilters.vue'
import TaskList from '../components/TaskList.vue'

const router = useRouter()
const auth = useAuthStore()
const { addTask, clearDone } = useTaskActions()

function onLogout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <div>
    <div class="top-bar">
      <h1>Task Manager</h1>
      <div>
        <span class="user-email">{{ auth.email }}</span>
        <a-button @click="onLogout">Logout</a-button>
      </div>
    </div>

    <TaskStats />

    <a-card title="New task" style="margin-bottom: 16px">
      <TaskForm @submit="addTask" />
    </a-card>

    <TaskFilters />
    <TaskList />

    <a-button style="margin-top: 16px" @click="clearDone">Clear completed</a-button>
  </div>
</template>

<style>
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.user-email {
  margin-right: 12px;
  color: #666;
}
</style>
