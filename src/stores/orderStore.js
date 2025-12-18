import { defineStore } from 'pinia'

export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: [],
    loading: false
  }),

  actions: {
    addOrder(order) {
      this.orders.push(order)
    },
    
    updateOrderStatus(orderId, status) {
      const order = this.orders.find(o => o.id === orderId)
      if (order) {
        order.status = status
      }
    }
  },

  getters: {
    totalOrders: (state) => state.orders.length,
    
    pendingOrders: (state) => {
      return state.orders.filter(o => o.status === 'pending')
    }
  }
})