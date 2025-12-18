<template>
  <div class="cart-page">
    <div class="container">
      <h1 class="page-title">🛒 Sepetim</h1>
      
      <!-- Yükleniyor durumu -->
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <p>Sepet yükleniyor...</p>
      </div>
      
      <!-- Boş sepet -->
      <div v-else-if="isEmpty" class="empty-cart">
        <div class="empty-icon">🛒</div>
        <h2>Sepetiniz boş</h2>
        <p>Alışverişe devam edin!</p>
        <router-link to="/products" class="shop-btn">Alışverişe Başla</router-link>
      </div>
      
      <!-- Dolu sepet -->
      <div v-else class="cart-content">
        <div class="cart-items">
          <div v-for="item in cartItems" :key="item.productId" class="cart-item">
            <div class="item-image">
              <img :src="item.product.image" :alt="item.product.name" />
            </div>
            
            <div class="item-details">
              <h3 class="item-name">{{ item.product.name }}</h3>
              <p class="item-description">{{ item.product.description }}</p>
              <div class="item-price">{{ formatPrice(item.product.price) }} TL</div>
              
              <div class="quantity-controls">
                <button 
                  @click="updateQuantity(item.productId, item.quantity - 1)"
                  :disabled="item.quantity <= 1"
                  class="qty-btn"
                >
                  −
                </button>
                <span class="quantity">{{ item.quantity }}</span>
                <button 
                  @click="updateQuantity(item.productId, item.quantity + 1)"
                  class="qty-btn"
                >
                  +
                </button>
              </div>
            </div>
            
            <div class="item-total">
              <div class="subtotal">{{ formatPrice(item.product.price * item.quantity) }} TL</div>
              <button @click="removeItem(item.productId)" class="remove-btn">
                🗑️ Sil
              </button>
            </div>
          </div>
        </div>
        
        <!-- Sepet özeti -->
        <div class="cart-summary">
          <h3>Sipariş Özeti</h3>
          
          <div class="summary-row">
            <span>Ürünler ({{ totalItems }})</span>
            <span>{{ formatPrice(subtotal) }} TL</span>
          </div>
          
          <div class="summary-row">
            <span>Kargo</span>
            <span v-if="subtotal > 200" class="free-shipping">ÜCRETSİZ</span>
            <span v-else>{{ formatPrice(shippingCost) }} TL</span>
          </div>
          
          <div v-if="subtotal <= 200" class="shipping-note">
            📦 200 TL üzeri alışverişlerde kargo ücretsiz!
          </div>
          
          <div class="summary-row total-row">
            <span>Toplam</span>
            <span class="total-price">{{ formatPrice(total) }} TL</span>
          </div>
          
          <button @click="checkout" class="checkout-btn" :disabled="checkoutLoading">
            {{ checkoutLoading ? 'İşleniyor...' : 'Güvenli Ödeme Yap' }}
          </button>
          
          <div v-if="checkoutError" class="error-message">
            ❌ {{ checkoutError }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import { mapState, mapActions } from 'pinia'
import { useCartStore } from '@/stores/cartStore'
import { useOrderStore } from '@/stores/orderStore'
import { useUserStore } from '@/stores/userStore'

export default defineComponent({
  name: 'CartPage',
  
  data() {
    return {
      loading: true,
      checkoutLoading: false,
      checkoutError: '',
      shippingCost: 19.99
    }
  },
  
  computed: {
    // Pinia store'dan sepet bilgilerini al
    ...mapState(useCartStore, ['items', 'totalItems', 'totalPrice', 'isEmpty']),
    ...mapState(useUserStore, ['currentUser']),
    
    cartItems() {
      return this.items || []
    },
    
    subtotal() {
      return this.totalPrice || 0
    },
    
    total() {
      const shipping = this.subtotal > 200 ? 0 : this.shippingCost
      return this.subtotal + shipping
    }
  },
  
  methods: {
    // Pinia actions'larını bağla
    ...mapActions(useCartStore, [
      'fetchCart', 
      'updateCartItem', 
      'removeFromCart', 
      'clearCart'
    ]),
    ...mapActions(useOrderStore, ['createOrder']),
    
    formatPrice(price) {
      return new Intl.NumberFormat('tr-TR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(price)
    },
    
    async updateQuantity(productId, newQuantity) {
      if (newQuantity < 1) return
      
      try {
        await this.updateCartItem({
          productId,
          quantity: newQuantity
        })
      } catch (error) {
        console.error('Miktar güncelleme hatası:', error)
      }
    },
    
    async removeItem(productId) {
      if (confirm('Bu ürünü sepetinizden çıkarmak istediğinize emin misiniz?')) {
        try {
          await this.removeFromCart(productId)
        } catch (error) {
          console.error('Ürün silme hatası:', error)
        }
      }
    },
    
    async checkout() {
      if (!this.currentUser) {
        this.checkoutError = 'Ödeme yapmak için giriş yapmalısınız.'
        this.$router.push('/login')
        return
      }
      
      if (this.isEmpty) {
        this.checkoutError = 'Sepetiniz boş.'
        return
      }
      
      this.checkoutLoading = true
      this.checkoutError = ''
      
      try {
        // Sipariş nesnesi oluştur
        const order = {
          userId: this.currentUser.id,
          userEmail: this.currentUser.email,
          userName: this.currentUser.name,
          items: this.cartItems.map(item => ({
            productId: item.productId,
            productName: item.product.name,
            quantity: item.quantity,
            price: item.product.price,
            image: item.product.image
          })),
          subtotal: this.subtotal,
          shipping: this.subtotal > 200 ? 0 : this.shippingCost,
          total: this.total,
          status: 'pending',
          paymentStatus: 'waiting',
          shippingAddress: this.currentUser.address || '',
          billingAddress: this.currentUser.address || '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        
        // Firestore'a sipariş kaydet
        const orderId = await this.createOrder(order)
        
        // Sepeti temizle
        await this.clearCart()
        
        // Sipariş onay sayfasına yönlendir
        this.$router.push(`/order-confirmation/${orderId}`)
        
      } catch (error) {
        console.error('Ödeme hatası:', error)
        this.checkoutError = 'Ödeme işlemi sırasında bir hata oluştu. Lütfen tekrar deneyin.'
      } finally {
        this.checkoutLoading = false
      }
    },
    
    async loadCart() {
      this.loading = true
      try {
        if (this.currentUser) {
          await this.fetchCart(this.currentUser.id)
        } else {
          // Guest kullanıcı için localStorage'dan yükle
          await this.fetchCart('guest')
        }
      } catch (error) {
        console.error('Sepet yükleme hatası:', error)
      } finally {
        this.loading = false
      }
    }
  },
  
  async mounted() {
    await this.loadCart()
  },
  
  watch: {
    // Kullanıcı değiştiğinde sepeti yenile
    currentUser() {
      this.loadCart()
    }
  }
})
</script>

<style scoped>
.cart-page {
  min-height: 70vh;
  padding: 40px 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 30px;
  text-align: center;
}

.loading {
  text-align: center;
  padding: 50px;
}

.spinner {
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  border-top: 4px solid #3498db;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.empty-icon {
  font-size: 80px;
  margin-bottom: 20px;
  opacity: 0.3;
}

.empty-cart h2 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.empty-cart p {
  color: #7f8c8d;
  margin-bottom: 30px;
}

.shop-btn {
  display: inline-block;
  background: #3498db;
  color: white;
  padding: 12px 30px;
  border-radius: 25px;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s;
}

.shop-btn:hover {
  background: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 30px;
}

.cart-items {
  background: white;
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
}

.cart-item {
  display: grid;
  grid-template-columns: 120px 1fr 150px;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid #eee;
}

.cart-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 120px;
  height: 120px;
  border-radius: 10px;
  overflow: hidden;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-details {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.item-name {
  font-size: 18px;
  color: #2c3e50;
  margin: 0;
}

.item-description {
  color: #7f8c8d;
  font-size: 14px;
  margin: 0;
  line-height: 1.4;
}

.item-price {
  font-size: 18px;
  font-weight: bold;
  color: #e74c3c;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}

.qty-btn {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 50%;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.qty-btn:hover:not(:disabled) {
  background: #3498db;
  color: white;
  border-color: #3498db;
}

.qty-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity {
  font-size: 16px;
  font-weight: bold;
  min-width: 30px;
  text-align: center;
}

.item-total {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
}

.subtotal {
  font-size: 20px;
  font-weight: bold;
  color: #2c3e50;
}

.remove-btn {
  background: #ffebee;
  color: #e74c3c;
  border: 1px solid #ffcdd2;
  padding: 8px 15px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.remove-btn:hover {
  background: #e74c3c;
  color: white;
}

.cart-summary {
  background: white;
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  height: fit-content;
  position: sticky;
  top: 20px;
}

.cart-summary h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #eee;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  color: #2c3e50;
}

.free-shipping {
  color: #27ae60;
  font-weight: bold;
}

.shipping-note {
  background: #e8f4fc;
  color: #3498db;
  padding: 10px;
  border-radius: 8px;
  margin: 15px 0;
  font-size: 14px;
  text-align: center;
}

.total-row {
  font-size: 20px;
  font-weight: bold;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px solid #eee;
}

.total-price {
  color: #e74c3c;
  font-size: 24px;
}

.checkout-btn {
  width: 100%;
  background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
  color: white;
  border: none;
  padding: 16px;
  border-radius: 10px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 20px;
}

.checkout-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(46, 204, 113, 0.4);
}

.checkout-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  background: #ffebee;
  color: #e74c3c;
  padding: 12px;
  border-radius: 8px;
  margin-top: 15px;
  text-align: center;
  font-size: 14px;
}

@media (max-width: 768px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
  
  .cart-item {
    grid-template-columns: 80px 1fr;
  }
  
  .item-total {
    grid-column: span 2;
    flex-direction: row;
    align-items: center;
    margin-top: 15px;
  }
}
</style>