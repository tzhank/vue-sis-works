import { storeToRefs } from 'pinia'
import { useTaskStore } from '../stores/tasks'

export const statusOptions = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' }
]

export const priorityOptions = [
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' }
]

export const priorityColors = { high: 'red', medium: 'orange', low: 'green' }

export function useTaskFilters() {
  const store = useTaskStore()
  const { filters } = storeToRefs(store)
  return {
    filters,
    statusOptions,
    priorityOptions: [{ label: 'All priorities', value: 'all' }, ...priorityOptions],
    reset: store.resetFilters
  }
}
