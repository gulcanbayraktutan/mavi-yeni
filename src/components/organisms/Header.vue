<template>
  <header class="header">
    <div class="container">
      <div class="logo">
        <router-link to="/" class="logo-link">Mavi</router-link>
      </div>
      
      <nav class="nav">
        <router-link to="/products/women" class="nav-link">Kadın</router-link>
        <router-link to="/products/men" class="nav-link">Erkek</router-link>
        <router-link to="/products/kids" class="nav-link">Çocuk</router-link>
        <router-link to="/outlet" class="nav-link">Outlet</router-link>
      </nav>
      
      <div class="search-bar" v-if="showSearch">
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Ürün ara..." 
          @keyup.enter="searchProducts"
          class="search-input"
        >
        <button @click="searchProducts" class="search-btn">🔍</button>
      </div>
      
      <div class="user-actions">
        <button class="icon-btn" @click="toggleSearch" :title="showSearch ? 'Aramayı kapat' : 'Ürün ara'">
          <i class="search-icon">🔍</i>
        </button>
        
        <div class="user-menu" v-if="currentUser">
          <span class="user-greeting">Merhaba, {{ currentUser.name }}</span>
          <button @click="logout" class="logout-btn">Çıkış</button>
        </div>
        
        <button v-else class="icon-btn" @click="goToLogin" title="Giriş Yap">
          <i class="user-icon">👤</i>
        </button>
        
        <button class="icon-btn cart-btn" @click="goToCart" title="Sepetim">
          <i class="cart-icon">🛒</i>
          <span v-if="cartItemCount > 0" class="cart-badge">{{ cartItemCount }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script>
// TypeScript desteği için
import { defineComponent } from 'vue'
import { mapState, mapActions } from 'pinia'
import { useCartStore } from '@/stores/cartStore'
import { useUserStore } from '@/stores/userStore'
import { useProductStore } from '@/stores/productStore'

export default defineComponent({
  name: 'Header',
  
  data() {
    return {
      showSearch: false,
      searchQuery: ''
    }
  },
  
  computed: {
    // Pinia store'dan cart bilgilerini al
    ...mapState(useCartStore, ['totalItems', 'items']),
    
    // Pinia store'dan user bilgilerini al
    ...mapState(useUserStore, ['currentUser']),
    
    cartItemCount() {
      return this.totalItems || 0
    }
  },
  
  methods: {
    // Pinia actions'larını bağla
    ...mapActions(useCartStore, ['fetchCart']),
    ...mapActions(useUserStore, ['logoutUser']),
    ...mapActions(useProductStore, ['searchProducts']),
    
    toggleSearch() {
      this.showSearch = !this.showSearch
      if (!this.showSearch) {
        this.searchQuery = ''
      }
    },
    
    goToLogin() {
      this.$router.push('/login')
    },
    
    goToCart() {
      this.$router.push('/cart')
    },
    
    async searchProducts() {
      if (this.searchQuery.trim()) {
        await this.searchProducts(this.searchQuery)
        this.$router.push(`/search?q=${encodeURIComponent(this.searchQuery)}`)
        this.showSearch = false
        this.searchQuery = ''
      }
    },
    
    async logout() {
      try {
        await this.logoutUser()
        this.$router.push('/')
      } catch (error) {
        console.error('Çıkış hatası:', error)
      }
    },
    
    // Firebase'den sepet verilerini getir
    async fetchCartData() {
      if (this.currentUser) {
        await this.fetchCart(this.currentUser.id)
      }
    }
  },
  
  mounted() {
    // Component yüklendiğinde sepet verilerini getir
    this.fetchCartData()
  },
  
  watch: {
    // Kullanıcı değiştiğinde sepeti yenile
    currentUser() {
      this.fetchCartData()
    }
  }
})
</script>

<style scoped>
.header {
  background: white;
  border-bottom: 1px solid #eee;
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.logo-link {
  font-size: 28px;
  font-weight: bold;
  color: #0066cc;
  text-decoration: none;
}

.nav {
  display: flex;
  gap: 30px;
}

.nav-link {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: color 0.3s;
  padding: 5px 0;
  position: relative;
}

.nav-link:hover {
  color: #0066cc;
}

.nav-link.router-link-active {
  color: #0066cc;
  border-bottom: 2px solid #0066cc;
}

.search-bar {
  display: flex;
  gap: 10px;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  padding: 5px;
  border-radius: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.search-input {
  border: 1px solid #ddd;
  border-radius: 15px;
  padding: 8px 15px;
  width: 300px;
  outline: none;
}

.search-btn {
  background: #0066cc;
  color: white;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  cursor: pointer;
}

.user-actions {
  display: flex;
  gap: 20px;
  align-items: center;
}

.icon-btn {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  position: relative;
  padding: 5px;
  transition: transform 0.2s;
}

.icon-btn:hover {
  transform: scale(1.1);
}

.cart-btn {
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #ff4444;
  color: white;
  font-size: 12px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-greeting {
  color: #333;
  font-size: 14px;
}

.logout-btn {
  background: #f8f9fa;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 5px 10px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.logout-btn:hover {
  background: #e9ecef;
}
</style>