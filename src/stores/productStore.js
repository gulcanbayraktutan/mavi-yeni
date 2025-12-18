import { defineStore } from 'pinia'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [],
    loading: false
  }),

  actions: {
    addProduct(product) {
      this.products.push(product)
    },
    
    removeProduct(id) {
      this.products = this.products.filter(p => p.id !== id)
    }
  },

  getters: {
    totalProducts: (state) => state.products.length,
    
    getProductById: (state) => (id) => {
      return state.products.find(p => p.id === id)
    }
  }
})