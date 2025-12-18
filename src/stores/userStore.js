import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    users: [],
    currentUser: null
  }),

  actions: {
    addUser(user) {
      this.users.push(user)
    },
    
    login(email) {
      const user = this.users.find(u => u.email === email)
      this.currentUser = user || null
      return user
    },
    
    logout() {
      this.currentUser = null
    }
  },

  getters: {
    isLoggedIn: (state) => !!state.currentUser
  }
})