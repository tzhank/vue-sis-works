import { defineStore } from 'pinia'

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    tasks: JSON.parse(localStorage.getItem('tasks')) || [],
    filterStatus: 'all',
    filterPriority: 'all',
    search: ''
  }),

  getters: {
    filteredTasks(state) {
      return state.tasks.filter((task) => {
        if (state.filterStatus === 'active' && task.done) return false
        if (state.filterStatus === 'completed' && !task.done) return false
        if (state.filterPriority !== 'all' && task.priority !== state.filterPriority) return false
        if (state.search && !task.title.toLowerCase().includes(state.search.toLowerCase())) return false
        return true
      })
    },
    totalCount(state) {
      return state.tasks.length
    },
    doneCount(state) {
      return state.tasks.filter((task) => task.done).length
    },
    percent() {
      if (this.totalCount === 0) return 0
      return Math.round((this.doneCount / this.totalCount) * 100)
    }
  },

  actions: {
    saveToStorage() {
      localStorage.setItem('tasks', JSON.stringify(this.tasks))
    },
    addTask(data) {
      this.tasks.unshift({
        id: Date.now(),
        title: data.title.trim(),
        description: data.description,
        priority: data.priority,
        dueDate: data.dueDate,
        done: false
      })
      this.saveToStorage()
    },
    editTask(id, data) {
      const task = this.tasks.find((t) => t.id === id)
      if (!task) return
      task.title = data.title.trim()
      task.description = data.description
      task.priority = data.priority
      task.dueDate = data.dueDate
      this.saveToStorage()
    },
    toggleTask(id) {
      const task = this.tasks.find((t) => t.id === id)
      if (task) {
        task.done = !task.done
        this.saveToStorage()
      }
    },
    deleteTask(id) {
      this.tasks = this.tasks.filter((t) => t.id !== id)
      this.saveToStorage()
    },
    clearDone() {
      this.tasks = this.tasks.filter((t) => !t.done)
      this.saveToStorage()
    },
    resetFilters() {
      this.filterStatus = 'all'
      this.filterPriority = 'all'
      this.search = ''
    }
  }
})
