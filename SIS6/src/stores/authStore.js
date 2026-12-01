import { defineStore } from 'pinia'

const demoUser = {
  email: 'student@kbtu.kz',
  password: '123456'
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    email: localStorage.getItem('email') || ''
  }),

  getters: {
    isLoggedIn(state) {
      return state.token !== ''
    }
  },

  actions: {
    login(email, password) {
      const cleanEmail = email.trim().toLowerCase()
      if (cleanEmail !== demoUser.email || password !== demoUser.password) {
        return false
      }
      this.token = 'demo-token-' + Date.now()
      this.email = cleanEmail
      localStorage.setItem('token', this.token)
      localStorage.setItem('email', this.email)
      return true
    },

    logout() {
      this.token = ''
      this.email = ''
      localStorage.removeItem('token')
      localStorage.removeItem('email')
    }
  }
})
