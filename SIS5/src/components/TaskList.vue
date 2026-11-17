<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../stores/taskStore'
import { useTaskActions } from '../composables/useTaskActions'
import TaskForm from './TaskForm.vue'

const store = useTaskStore()
const { toggleTask, deleteTask, editTask } = useTaskActions()

const editingTask = ref(null)
const showModal = ref(false)

const colors = { high: 'red', medium: 'orange', low: 'green' }

function openEdit(task) {
  editingTask.value = task
  showModal.value = true
}

function saveEdit(data) {
  editTask(editingTask.value.id, data)
  showModal.value = false
}
</script>

<template>
  <a-list bordered :data-source="store.filteredTasks">
    <template #header>
      <b>Tasks ({{ store.filteredTasks.length }})</b>
    </template>

    <template #renderItem="{ item }">
      <a-list-item>
        <template #actions>
          <a @click="openEdit(item)">Edit</a>
          <a style="color: #ff4d4f" @click="deleteTask(item)">Delete</a>
        </template>

        <a-list-item-meta>
          <template #avatar>
            <a-checkbox :checked="item.done" @change="toggleTask(item.id)" />
          </template>
          <template #title>
            <span :style="{ textDecoration: item.done ? 'line-through' : 'none' }">{{ item.title }}</span>
            <a-tag :color="colors[item.priority]" style="margin-left: 8px">{{ item.priority }}</a-tag>
            <a-tag v-if="item.dueDate">Due {{ item.dueDate }}</a-tag>
          </template>
          <template #description>{{ item.description }}</template>
        </a-list-item-meta>
      </a-list-item>
    </template>
  </a-list>

  <a-modal v-model:open="showModal" title="Edit task" :footer="null" destroy-on-close>
    <TaskForm :task="editingTask" button-text="Save" @submit="saveEdit" />
  </a-modal>
</template>
