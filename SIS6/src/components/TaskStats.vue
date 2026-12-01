<script setup>
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()
</script>

<template>
  <a-card style="margin-bottom: 16px">
    <a-row :gutter="16">
      <a-col :span="8"><a-statistic title="Total" :value="store.totalCount" /></a-col>
      <a-col :span="8"><a-statistic title="Active" :value="store.totalCount - store.doneCount" /></a-col>
      <a-col :span="8"><a-statistic title="Completed" :value="store.doneCount" /></a-col>
    </a-row>
    <a-progress :percent="store.percent" style="margin-top: 12px" />
  </a-card>
</template>
