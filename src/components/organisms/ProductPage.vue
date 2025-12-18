<template>
  <div class="product-page">
    <!-- Yükleniyor durumu -->
    <div v-if="loading" class="loading-screen">
      <div class="loader"></div>
      <p>Ürünler yükleniyor...</p>
    </div>

    <!-- Hata durumu -->
    <div v-else-if="error" class="error-screen">
      <div class="error-icon">⚠️</div>
      <h2>Bir hata oluştu</h2>
      <p>{{ error }}</p>
      <button @click="fetchProducts" class="retry-btn">Tekrar Dene</button>
    </div>

    <!-- Ürünler listesi -->
    <div v-else class="container">
      <!-- Sayfa başlığı ve filtreler -->
      <div class="page-header">
        <h1 class="page-title">👕 Ürünler</h1>
        
        <div class="controls">
          <!-- Kategori filtreleri -->
          <div class="category-filters">
            <button 
              v-for="category in categories" 
              :key="category.id"
              @click="setActiveCategory(category.id)"
              :class="['category-btn', { active: activeCategory === category.id }]"
            >
              {{ category.name }}
            </button>
          </div>

          <!-- Sıralama -->
          <div class="sort-controls">
            <select v-model="sortBy" @change="sortProducts" class="sort-select">
              <option value="default">Varsayılan</option>
              <option value="price_asc">Fiyat: Düşükten Yükseğe</option>
              <option value="price_desc">Fiyat: Yüksekten Düşüğe</option>
              <option value="name_asc">İsim: A-Z</option>
              <option value="name_desc">İsim: Z-A</option>
              <option value="newest">En Yeniler</option>
            </select>

            <!-- Görünüm değiştirici -->
            <div class="view-toggle">
              <button @click="viewMode = 'grid'" :class="['view-btn', { active: viewMode === 'grid' }]" title="Grid Görünüm">
                ▦
              </button>
              <button @click="viewMode = 'list'" :class="['view-btn', { active: viewMode === 'list' }]" title="Liste Görünüm">
                ☰
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Ürün istatistikleri -->
      <div class="product-stats">
        <span class="stat-item">
          <strong>{{ filteredProducts.length }}</strong> ürün bulundu
        </span>
        <span v-if="activeCategory" class="stat-item">
          Kategori: <strong>{{ getCategoryName(activeCategory) }}</strong>
        </span>
        <span class="stat-item">
          Fiyat aralığı: <strong>{{ minPrice }} - {{ maxPrice }} TL</strong>
        </span>
      </div>

      <!-- Ürünler grid/liste -->
      <div :class="['products-container', viewMode]">
        <div v-for="product in filteredProducts" :key="product.id" class="product-item">
          <!-- Ürün resmi -->
          <div class="product-image">
            <img 
              :src="product.image" 
              :alt="product.name" 
              @click="goToProductDetail(product.id)"
              class="product-img"
            />
            
            <!-- Stok durumu -->
            <div v-if="product.stock <= 10 && product.stock > 0" class="low-stock">
              ⚡ Son {{ product.stock }} ürün
            </div>
            <div v-else-if="product.stock === 0" class="out-of-stock">
              🔴 Tükendi
            </div>
            
            <!-- Hızlı işlem butonları -->
            <div class="quick-actions">
              <button @click="toggleFavorite(product)" class="favorite-btn" :title="isFavorite(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'">
                {{ isFavorite(product.id) ? '❤️' : '🤍' }}
              </button>
              <button @click="addToCart(product)" class="quick-cart-btn" :disabled="product.stock === 0">
                🛒
              </button>
            </div>
          </div>

          <!-- Ürün bilgileri -->
          <div class="product-info">
            <h3 class="product-name" @click="goToProductDetail(product.id)">
              {{ product.name }}
            </h3>
            
            <p class="product-description" v-if="viewMode === 'list'">
              {{ truncateDescription(product.description, 100) }}
            </p>
            
            <div class="product-meta">
              <span class="product-category">
                {{ getCategoryName(product.category) }}
              </span>
              <span class="product-rating">
                ⭐ {{ product.rating || 4.5 }}
              </span>
            </div>

            <div class="product-price-section">
              <div class="price-container">
                <span class="current-price">{{ formatPrice(product.price) }} TL</span>
                <span v-if="product.originalPrice" class="original-price">
                  {{ formatPrice(product.originalPrice) }} TL
                </span>
                <span v-if="product.discount" class="discount-badge">
                  %{{ product.discount }} İNDİRİM
                </span>
              </div>

              <!-- Sepete ekle butonu -->
              <button 
                @click="addToCart(product)"
                :disabled="product.stock === 0 || addingToCart === product.id"
                class="add-to-cart-btn"
              >
                <span v-if="addingToCart === product.id">
                  <span class="spinner-small"></span> Ekleniyor...
                </span>
                <span v-else>
                  {{ product.stock === 0 ? 'Tükendi' : 'Sepete Ekle' }}
                </span>
              </button>
            </div>

            <!-- Stok bilgisi -->
            <div class="stock-info" v-if="viewMode === 'list'">
              <div class="stock-bar">
                <div 
                  class="stock-fill" 
                  :style="{ width: getStockPercentage(product.stock) + '%' }"
                  :class="{ low: product.stock <= 10, out: product.stock === 0 }"
                ></div>
              </div>
              <span class="stock-text">
                Stok: {{ product.stock }} adet
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Sayfalama -->
      <div v-if="totalPages > 1" class="pagination">
        <button 
          @click="prevPage" 
          :disabled="currentPage === 1" 
          class="page-btn"
        >
          ← Önceki
        </button>
        
        <div class="page-numbers">
          <button 
            v-for="page in visiblePages" 
            :key="page"
            @click="goToPage(page)"
            :class="['page-number', { active: page === currentPage }]"
          >
            {{ page }}
          </button>
          
          <span v-if="hasMorePages" class="page-dots">...</span>
        </div>
        
        <button 
          @click="nextPage" 
          :disabled="currentPage === totalPages" 
          class="page-btn"
        >
          Sonraki →
        </button>
      </div>

      <!-- Ürün bulunamadı -->
      <div v-if="filteredProducts.length === 0 && !loading" class="no-products">
        <div class="no-products-icon">🔍</div>
        <h3>Ürün bulunamadı</h3>
        <p>Seçtiğiniz kriterlere uygun ürün bulunamadı.</p>
        <button @click="clearFilters" class="clear-filters-btn">
          Filtreleri Temizle
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import { mapState, mapActions } from 'pinia'
import { useProductStore } from '@/stores/productStore'
import { useCartStore } from '@/stores/cartStore'
import { useCategoryStore } from '@/stores/categoryStore'
import { useFavoriteStore } from '@/stores/favoriteStore'

export default defineComponent({
  name: 'ProductPage',
  
  data() {
    return {
      loading: true,
      error: '',
      viewMode: 'grid',
      sortBy: 'default',
      activeCategory: null,
      currentPage: 1,
      itemsPerPage: 12,
      addingToCart: null,
      minPrice: 0,
      maxPrice: 5000,
      priceRange: [0, 5000],
      searchQuery: '',
      categories: []
    }
  },
  
  computed: {
    // Pinia store'dan ürün bilgilerini al
    ...mapState(useProductStore, ['products', 'loading: productsLoading']),
    ...mapState(useCartStore, ['totalItems']),
    ...mapState(useCategoryStore, ['categories: storeCategories']),
    ...mapState(useFavoriteStore, ['favorites']),
    
    // Filtrelenmiş ürünler
    filteredProducts() {
      let filtered = [...this.products]
      
      // Kategori filtresi
      if (this.activeCategory) {
        filtered = filtered.filter(product => product.category === this.activeCategory)
      }
      
      // Fiyat aralığı filtresi
      filtered = filtered.filter(product => 
        product.price >= this.priceRange[0] && product.price <= this.priceRange[1]
      )
      
      // Arama filtresi
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(product => 
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
        )
      }
      
      // Sıralama
      return this.sortProductsList(filtered)
    },
    
    // Sayfalama
    paginatedProducts() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredProducts.slice(start, end)
    },
    
    totalPages() {
      return Math.ceil(this.filteredProducts.length / this.itemsPerPage)
    },
    
    visiblePages() {
      const pages = []
      const maxVisible = 5
      
      let start = Math.max(1, this.currentPage - 2)
      let end = Math.min(this.totalPages, start + maxVisible - 1)
      
      if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1)
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      
      return pages
    },
    
    hasMorePages() {
      return this.totalPages > this.visiblePages[this.visiblePages.length - 1]
    }
  },
  
  methods: {
    // Pinia actions'larını bağla
    ...mapActions(useProductStore, ['fetchProducts', 'fetchProductsByCategory']),
    ...mapActions(useCartStore, ['addToCart']),
    ...mapActions(useCategoryStore, ['fetchCategories']),
    ...mapActions(useFavoriteStore, ['toggleFavorite', 'isFavorite']),
    
    formatPrice(price) {
      return new Intl.NumberFormat('tr-TR').format(price)
    },
    
    truncateDescription(text, length) {
      return text.length > length ? text.substring(0, length) + '...' : text
    },
    
    getStockPercentage(stock) {
      const maxStock = 100 // Varsayılan maksimum stok
      return Math.min((stock / maxStock) * 100, 100)
    },
    
    getCategoryName(categoryId) {
      const category = this.storeCategories.find(c => c.id === categoryId)
      return category ? category.name : 'Diğer'
    },
    
    sortProductsList(products) {
      switch (this.sortBy) {
        case 'price_asc':
          return [...products].sort((a, b) => a.price - b.price)
        case 'price_desc':
          return [...products].sort((a, b) => b.price - a.price)
        case 'name_asc':
          return [...products].sort((a, b) => a.name.localeCompare(b.name))
        case 'name_desc':
          return [...products].sort((a, b) => b.name.localeCompare(a.name))
        case 'newest':
          return [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        default:
          return products
      }
    },
    
    async fetchProductsData() {
      this.loading = true
      this.error = ''
      
      try {
        // Kategorileri getir
        await this.fetchCategories()
        
        // Ürünleri getir
        if (this.activeCategory) {
          await this.fetchProductsByCategory(this.activeCategory)
        } else {
          await this.fetchProducts()
        }
        
        // Fiyat aralığını güncelle
        if (this.products.length > 0) {
          const prices = this.products.map(p => p.price)
          this.minPrice = Math.min(...prices)
          this.maxPrice = Math.max(...prices)
          this.priceRange = [this.minPrice, this.maxPrice]
        }
        
      } catch (error) {
        console.error('Ürün yükleme hatası:', error)
        this.error = 'Ürünler yüklenirken bir hata oluştu. Lütfen tekrar deneyin.'
      } finally {
        this.loading = false
      }
    },
    
    setActiveCategory(categoryId) {
      this.activeCategory = this.activeCategory === categoryId ? null : categoryId
      this.currentPage = 1
      this.fetchProductsData()
    },
    
    async addToCart(product) {
      this.addingToCart = product.id
      
      try {
        await this.addToCart({
          product,
          quantity: 1
        })
        
        // Başarı mesajı
        this.$notify({
          title: 'Başarılı!',
          text: `${product.name} sepete eklendi`,
          type: 'success'
        })
        
      } catch (error) {
        console.error('Sepete ekleme hatası:', error)
        
        this.$notify({
          title: 'Hata!',
          text: 'Ürün sepete eklenemedi',
          type: 'error'
        })
        
      } finally {
        this.addingToCart = null
      }
    },
    
    toggleFavorite(product) {
      this.toggleFavorite(product.id)
    },
    
    isFavorite(productId) {
      return this.isFavorite(productId)
    },
    
    goToProductDetail(productId) {
      this.$router.push(`/product/${productId}`)
    },
    
    goToPage(page) {
      this.currentPage = page
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    
    clearFilters() {
      this.activeCategory = null
      this.sortBy = 'default'
      this.priceRange = [this.minPrice, this.maxPrice]
      this.searchQuery = ''
      this.currentPage = 1
      this.fetchProductsData()
    },
    
    sortProducts() {
      this.currentPage = 1
    }
  },
  
  async mounted() {
    await this.fetchProductsData()
  },
  
  watch: {
    // URL'deki kategori değişikliklerini takip et
    $route(to) {
      if (to.query.category) {
        this.activeCategory = to.query.category
        this.fetchProductsData()
      }
    }
  }
})
</script>

<style scoped>
.product-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 20px 0;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Yükleniyor ekranı */
.loading-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 500px;
}

.loader {
  border: 5px solid #f3f3f3;
  border-top: 5px solid #3498db;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Hata ekranı */
.error-screen {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 15px;
  margin: 50px auto;
  max-width: 500px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.error-icon {
  font-size: 60px;
  margin-bottom: 20px;
}

.error-screen h2 {
  color: #e74c3c;
  margin-bottom: 10px;
}

.error-screen p {
  color: #7f8c8d;
  margin-bottom: 25px;
}

.retry-btn {
  background: #3498db;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.retry-btn:hover {
  background: #2980b9;
  transform: translateY(-2px);
}

/* Sayfa başlığı */
.page-header {
  margin-bottom: 30px;
}

.page-title {
  font-size: 36px;
  color: #2c3e50;
  margin-bottom: 25px;
  text-align: center;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

/* Kategori filtreleri */
.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.category-btn {
  padding: 8px 20px;
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 25px;
  color: #666;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.category-btn:hover {
  border-color: #3498db;
  color: #3498db;
  transform: translateY(-2px);
}

.category-btn.active {
  background: #3498db;
  color: white;
  border-color: #3498db;
}

/* Sıralama kontrolleri */
.sort-controls {
  display: flex;
  gap: 15px;
  align-items: center;
}

.sort-select {
  padding: 10px 20px;
  border: 2px solid #ddd;
  border-radius: 25px;
  background: white;
  color: #333;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  min-width: 200px;
}

.sort-select:focus {
  border-color: #3498db;
}

.view-toggle {
  display: flex;
  gap: 5px;
  background: white;
  padding: 5px;
  border-radius: 25px;
  border: 2px solid #ddd;
}

.view-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.view-btn:hover {
  background: #f0f0f0;
}

.view-btn.active {
  background: #3498db;
  color: white;
}

/* Ürün istatistikleri */
.product-stats {
  background: white;
  padding: 15px 25px;
  border-radius: 15px;
  margin-bottom: 25px;
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
  font-size: 14px;
  color: #666;
  box-shadow: 0 3px 10px rgba(0,0,0,0.05);
}

.stat-item strong {
  color: #2c3e50;
}

/* Ürün konteyner */
.products-container {
  transition: all 0.3s;
}

.products-container.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
  margin-bottom: 40px;
}

.products-container.list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
}

/* Ürün öğesi */
.product-item {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  transition: all 0.3s;
  position: relative;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
}

.product-item:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0,0,0,0.15);
}

.products-container.grid .product-item {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.products-container.list .product-item {
  display: grid;
  grid-template-columns: 200px 1fr;
  min-height: 200px;
}

/* Ürün resmi */
.product-image {
  position: relative;
  overflow: hidden;
}

.products-container.grid .product-image {
  height: 220px;
}

.products-container.list .product-image {
  height: 100%;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.5s;
}

.product-img:hover {
  transform: scale(1.05);
}

/* Stok durumu */
.low-stock, .out-of-stock {
  position: absolute;
  top: 15px;
  left: 15px;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  z-index: 2;
}

.low-stock {
  background: #fff3cd;
  color: #856404;
  border: 1px solid #ffeaa7;
}

.out-of-stock {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

/* Hızlı işlemler */
.quick-actions {
  position: absolute;
  top: 15px;
  right: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  opacity: 0;
  transition: opacity 0.3s;
}

.product-item:hover .quick-actions {
  opacity: 1;
}

.favorite-btn, .quick-cart-btn {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: white;
  box-shadow: 0 3px 10px rgba(0,0,0,0.2);
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.favorite-btn:hover {
  background: #ffebee;
  color: #e74c3c;
  transform: scale(1.1);
}

.quick-cart-btn:hover:not(:disabled) {
  background: #3498db;
  color: white;
  transform: scale(1.1);
}

.quick-cart-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Ürün bilgileri */
.product-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.products-container.grid .product-info {
  flex-grow: 1;
}

.product-name {
  font-size: 18px;
  color: #2c3e50;
  margin-bottom: 10px;
  cursor: pointer;
  transition: color 0.3s;
}

.product-name:hover {
  color: #3498db;
}

.product-description {
  color: #7f8c8d;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 15px;
  flex-grow: 1;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 13px;
  color: #95a5a6;
}

.product-price-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.price-container {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.current-price {
  font-size: 22px;
  font-weight: bold;
  color: #e74c3c;
}

.original-price {
  font-size: 16px;
  color: #95a5a6;
  text-decoration: line-through;
}

.discount-badge {
  background: #27ae60;
  color: white;
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: bold;
}

.add-to-cart-btn {
  background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  min-width: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.add-to-cart-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
}

.add-to-cart-btn:disabled {
  background: #95a5a6;
  cursor: not-allowed;
}

.spinner-small {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Stok bilgisi */
.stock-info {
  margin-top: 15px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.stock-bar {
  flex-grow: 1;
  height: 6px;
  background: #ecf0f1;
  border-radius: 3px;
  overflow: hidden;
}

.stock-fill {
  height: 100%;
  background: #27ae60;
  transition: width 0.3s;
}

.stock-fill.low {
  background: #f39c12;
}

.stock-fill.out {
  background: #e74c3c;
}

.stock-text {
  font-size: 13px;
  color: #7f8c8d;
  min-width: 80px;
}

/* Sayfalama */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 40px;
  padding: 20px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.05);
}

.page-btn {
  padding: 10px 20px;
  background: #f8f9fa;
  border: 2px solid #e9ecef;
  border-radius: 25px;
  color: #495057;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.page-btn:hover:not(:disabled) {
  background: #3498db;
  color: white;
  border-color: #3498db;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-numbers {
  display: flex;
  gap: 10px;
  align-items: center;
}

.page-number {
  width: 40px;
  height: 40px;
  border: 2px solid #e9ecef;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
}

.page-number:hover {
  border-color: #3498db;
  color: #3498db;
}

.page-number.active {
  background: #3498db;
  color: white;
  border-color: #3498db;
}

.page-dots {
  color: #95a5a6;
  margin: 0 5px;
}

/* Ürün bulunamadı */
.no-products {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 15px;
  margin: 40px 0;
}

.no-products-icon {
  font-size: 60px;
  margin-bottom: 20px;
  opacity: 0.3;
}

.no-products h3 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.no-products p {
  color: #7f8c8d;
  margin-bottom: 25px;
}

.clear-filters-btn {
  background: #95a5a6;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.clear-filters-btn:hover {
  background: #7f8c8d;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 768px) {
  .products-container.grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }
  
  .products-container.list .product-item {
    grid-template-columns: 1fr;
  }
  
  .controls {
    flex-direction: column;
    align-items: stretch;
  }
  
  .sort-controls {
    flex-direction: column;
    gap: 15px;
  }
  
  .view-toggle {
    align-self: center;
  }
  
  .pagination {
    flex-direction: column;
    gap: 15px;
  }
  
  .page-numbers {
    order: 2;
  }
  
  .page-btn {
    order: 1;
    width: 100%;
  }
  
  .page-btn:last-child {
    order: 3;
  }
}
</style>