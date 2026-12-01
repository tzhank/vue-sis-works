<script setup>
import { watch } from 'vue'
import { useTaskForm } from '../composables/useTaskForm'

const props = defineProps({
  task: { type: Object, default: null },
  buttonText: { type: String, default: 'Add task' }
})
const emit = defineEmits(['submit'])

const { form, titleError, validate, resetForm, setForm } = useTaskForm()

const priorities = [
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' }
]


watch(
  () => props.task,
  (task) => {
    if (task) setForm(task)
    else resetForm()
  },
  { immediate: true }
)

function onSubmit() {
  if (!validate()) return
  emit('submit', { ...form })
  if (!props.task) resetForm()
}
</script>

<template>
  <a-form :model="form" layout="vertical" @finish="onSubmit">
    <a-form-item label="Title" :validate-status="titleError ? 'error' : ''" :help="titleError">
      <a-input v-model:value="form.title" placeholder="What do you need to do?" />
    </a-form-item>

    <a-form-item label="Description">
      <a-textarea v-model:value="form.description" :rows="2" />
    </a-form-item>

    <a-row :gutter="12">
      <a-col :span="12">
        <a-form-item label="Priority">
          <a-select v-model:value="form.priority" :options="priorities" />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="Due date">
          <a-date-picker v-model:value="form.dueDate" value-format="YYYY-MM-DD" style="width: 100%" />
        </a-form-item>
      </a-col>
    </a-row>

    <a-button type="primary" html-type="submit" block>{{ buttonText }}</a-button>
  </a-form>
</template>
