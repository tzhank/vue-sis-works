<script setup>
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()

const statuses = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' }
]

const priorities = [
  { label: 'All priorities', value: 'all' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' }
]
</script>

<template>
  <a-space wrap style="margin-bottom: 16px">
    <a-input-search v-model:value="store.search" placeholder="Search" allow-clear style="width: 200px" />
    <a-radio-group v-model:value="store.filterStatus" :options="statuses" option-type="button" />
    <a-select v-model:value="store.filterPriority" :options="priorities" style="width: 150px" />
    <a-button @click="store.resetFilters()">Reset</a-button>
  </a-space>
</template>
