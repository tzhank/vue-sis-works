import { Modal, message } from 'ant-design-vue'
import { useTaskStore } from '../stores/taskStore'

export function useTaskActions() {
  const store = useTaskStore()

  function addTask(data) {
    store.addTask(data)
    message.success('Task added')
  }

  function editTask(id, data) {
    store.editTask(id, data)
    message.success('Task updated')
  }

  function toggleTask(id) {
    store.toggleTask(id)
  }

  function deleteTask(task) {
    Modal.confirm({
      title: 'Delete this task?',
      content: task.title,
      okText: 'Delete',
      okType: 'danger',
      onOk() {
        store.deleteTask(task.id)
        message.info('Task deleted')
      }
    })
  }

  function clearDone() {
    if (store.doneCount === 0) {
      message.warning('No completed tasks')
      return
    }
    store.clearDone()
    message.success('Completed tasks removed')
  }

  return { addTask, editTask, toggleTask, deleteTask, clearDone }
}
