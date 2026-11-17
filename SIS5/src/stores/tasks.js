import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'sis5-tasks'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

//Pinia
export const useTaskStore = defineStore('tasks', () => {
  //state
  const tasks = ref(load())
  const filters = ref({ status: 'all', priority: 'all', search: '' })

  //getters
  const filteredTasks = computed(() => {
    const { status, priority, search } = filters.value
    const q = search.trim().toLowerCase()
    return tasks.value.filter((t) => {
      if (status === 'active' && t.done) return false
      if (status === 'completed' && !t.done) return false
      if (priority !== 'all' && t.priority !== priority) return false
      if (q && !t.title.toLowerCase().includes(q)) return false
      return true
    })
  })

  const stats = computed(() => {
    const total = tasks.value.length
    const completed = tasks.value.filter((t) => t.done).length
    return {
      total,
      completed,
      active: total - completed,
      percent: total ? Math.round((completed / total) * 100) : 0
    }
  })

  //actions 
  function addTask(data) {
    tasks.value.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      title: data.title.trim(),
      description: data.description || '',
      priority: data.priority || 'medium',
      dueDate: data.dueDate || null,
      done: false,
      createdAt: new Date().toISOString()
    })
  }

  function updateTask(id, data) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) Object.assign(task, data, { title: data.title.trim() })
  }

  function toggleTask(id) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.done = !task.done
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter((t) => t.id !== id)
  }

  function clearCompleted() {
    tasks.value = tasks.value.filter((t) => !t.done)
  }

  function resetFilters() {
    filters.value = { status: 'all', priority: 'all', search: '' }
  }

  // persist to localStorage
  watch(tasks, (v) => localStorage.setItem(STORAGE_KEY, JSON.stringify(v)), { deep: true })

  return {
    tasks, filters,
    filteredTasks, stats,
    addTask, updateTask, toggleTask, removeTask, clearCompleted, resetFilters
  }
})
