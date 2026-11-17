import { reactive, ref } from 'vue'

export function useTaskForm() {
  const form = reactive({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: null
  })
  const titleError = ref('')

  function validate() {
    if (form.title.trim() === '') {
      titleError.value = 'Title is required'
      return false
    }
    titleError.value = ''
    return true
  }

  function resetForm() {
    form.title = ''
    form.description = ''
    form.priority = 'medium'
    form.dueDate = null
    titleError.value = ''
  }

  function setForm(task) {
    form.title = task.title
    form.description = task.description
    form.priority = task.priority
    form.dueDate = task.dueDate
    titleError.value = ''
  }

  return { form, titleError, validate, resetForm, setForm }
}
