<script setup>
import { priorityColors } from '../composables/useTaskFilters'

defineProps({ task: { type: Object, required: true } })
defineEmits(['toggle', 'edit', 'remove'])
</script>

<template>
  <a-list-item>
    <template #actions>
      <a @click="$emit('edit', task)">Edit</a>
      <a style="color: #ff4d4f" @click="$emit('remove', task)">Delete</a>
    </template>
    <a-list-item-meta>
      <template #avatar>
        <a-checkbox :checked="task.done" @change="$emit('toggle', task.id)" />
      </template>
      <template #title>
        <span :style="{ textDecoration: task.done ? 'line-through' : 'none', opacity: task.done ? 0.5 : 1 }">
          {{ task.title }}
        </span>
        <a-tag :color="priorityColors[task.priority]" style="margin-left: 8px">{{ task.priority }}</a-tag>
        <a-tag v-if="task.dueDate">Due {{ task.dueDate }}</a-tag>
      </template>
      <template #description>{{ task.description }}</template>
    </a-list-item-meta>
  </a-list-item>
</template>
