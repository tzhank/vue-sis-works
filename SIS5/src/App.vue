<script setup>
import { useTaskActions } from './composables/useTaskActions'
import TaskForm from './components/TaskForm.vue'
import TaskStats from './components/TaskStats.vue'
import TaskFilters from './components/TaskFilters.vue'
import TaskList from './components/TaskList.vue'

const { addTask, clearDone } = useTaskActions()
</script>

<template>
  <div class="container">
    <h1>Task Manager</h1>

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
.container {
  max-width: 760px;
  margin: 0 auto;
  padding: 24px 16px 48px;
}
</style>
