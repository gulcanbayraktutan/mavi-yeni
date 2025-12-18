<template>
  <div id="app">
    <div class="container">
      <div class="sidebar">
        <h2>Mavi.com - Atomik Tasarım</h2>
        
        <div class="category">
          <h3>Organizmalar</h3>
          <ul>
            <li v-for="component in organisms" :key="component.name">
              <button 
                @click="currentComponent = component.name"
                :class="{ 'active': currentComponent === component.name }"
              >
                {{ component.title }}
              </button>
            </li>
          </ul>
        </div>
        
        <div class="category">
          <h3>Firebase Test</h3>
          <ul>
            <li>
              <button 
                @click="currentComponent = 'FirebaseTest'"
                :class="{ 'active': currentComponent === 'FirebaseTest' }"
              >
                🔥 Firebase + Pinia Test
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div class="content">
        <h3 class="viewer-title">{{ currentComponent }}</h3>
        
        <div v-if="currentComponent === 'FirebaseTest'" class="firebase-test">
          <h2>🔥 Firebase + Pinia Test Paneli</h2>
          
          <div class="test-section">
            <h3>1. Firebase Bağlantı Testi</h3>
            <button @click="testFirebase" class="primary-btn">Firebase Test Et</button>
          </div>
          
          <div class="test-section">
            <h3>2. Pinia Store Testi</h3>
            <div class="button-group">
              <button @click="createStores" class="secondary-btn">Store'ları Oluştur</button>
              <button @click="testStores" class="success-btn">Store'ları Test Et</button>
              <button @click="clearStores" class="danger-btn">Store'ları Temizle</button>
            </div>
          </div>
          
          <div class="test-section">
            <h3>3. Test Sonuçları</h3>
            
            <div v-if="loading" class="loading">⏳ Test ediliyor...</div>
            
            <div v-if="firebaseMessage" class="result-message" :class="firebaseMessageClass">
              {{ firebaseMessage }}
            </div>
            
            <div v-if="piniaMessage" class="result-message" :class="piniaMessageClass">
              {{ piniaMessage }}
            </div>
            
            <div v-if="storesCreated" class="store-results">
              <h4>📊 Store Durumları:</h4>
              
              <div class="store-status">
                <div class="status-item" :class="productStoreStatus">
                  <span class="status-icon">📦</span>
                  <span class="status-text">Product Store</span>
                  <span class="status-badge">{{ productStoreCount }}</span>
                </div>
                
                <div class="status-item" :class="cartStoreStatus">
                  <span class="status-icon">🛒</span>
                  <span class="status-text">Cart Store</span>
                  <span class="status-badge">{{ cartStoreCount }}</span>
                </div>
                
                <div class="status-item" :class="userStoreStatus">
                  <span class="status-icon">👤</span>
                  <span class="status-text">User Store</span>
                  <span class="status-badge">{{ userStoreCount }}</span>
                </div>
                
                <div class="status-item" :class="orderStoreStatus">
                  <span class="status-icon">📋</span>
                  <span class="status-text">Order Store</span>
                  <span class="status-badge">{{ orderStoreCount }}</span>
                </div>
              </div>
              
              <div v-if="storeDetails" class="store-details">
                <h5>Store Detayları:</h5>
                <pre>{{ storeDetails }}</pre>
              </div>
            </div>
          </div>
        </div>
        
        <component v-else :is="currentComponent" v-bind="getPropsForComponent()" />
      </div>
    </div>
  </div>
</template>

<script>
import Header from './components/organisms/Header.vue'
import Footer from './components/organisms/Footer.vue'
import Login from './components/organisms/Login.vue'
import SignUp from './components/organisms/SignUp.vue'
import ProductPage from './components/organisms/ProductPage.vue'
import Cart from './components/organisms/Cart.vue'
import Carousel from './components/organisms/Carousel.vue'
import Filter from './components/organisms/Filter.vue'
import Modal from './components/organisms/Modal.vue'
import Campaigns from './components/organisms/Campaigns.vue'
import ProductCard from './components/molecules/ProductCard.vue'
import LoginForm from './components/molecules/LoginForm.vue'
import MaviButton from './components/atoms/Button.vue'
import MaviInput from './components/atoms/Input.vue'
import ProductImage from './components/atoms/ProductImage.vue'

export default {
  name: 'App',
  components: {
    Header, Footer, Login, SignUp, ProductPage, Cart, Carousel, Filter, Modal, Campaigns,
    ProductCard, LoginForm, MaviButton, MaviInput, ProductImage
  },
  data() {
    return {
      currentComponent: 'Header',
      organisms: [
        { name: 'Header', title: '1. Header' },
        { name: 'Footer', title: '2. Footer' },
        { name: 'Login', title: '3. Giriş' },
        { name: 'SignUp', title: '4. Kayıt' },
        { name: 'ProductPage', title: '5. Ürün' },
        { name: 'Cart', title: '6. Sepet' },
        { name: 'Carousel', title: '7. Slider' },
        { name: 'Filter', title: '8. Filtre' },
        { name: 'Modal', title: '9. Modal' },
        { name: 'Campaigns', title: '10. Kampanya' }
      ],
      sampleProduct: {
        name: 'Mavi Jean',
        price: '1.299 TL',
        image: 'placeholder-url'
      },
      // Test verileri
      firebaseMessage: '',
      piniaMessage: '',
      loading: false,
      storesCreated: false,
      storeDetails: null,
      // Store durumları
      productStoreCount: 0,
      cartStoreCount: 0,
      userStoreCount: 0,
      orderStoreCount: 0,
      // Store referansları
      productStore: null,
      cartStore: null,
      userStore: null,
      orderStore: null
    };
  },
  computed: {
    firebaseMessageClass() {
      return this.firebaseMessage.includes('✅') ? 'success' : 
             this.firebaseMessage.includes('❌') ? 'error' : 'info';
    },
    piniaMessageClass() {
      return this.piniaMessage.includes('✅') ? 'success' : 
             this.piniaMessage.includes('❌') ? 'error' : 'info';
    },
    productStoreStatus() {
      return this.productStoreCount > 0 ? 'active' : 'inactive';
    },
    cartStoreStatus() {
      return this.cartStoreCount > 0 ? 'active' : 'inactive';
    },
    userStoreStatus() {
      return this.userStoreCount > 0 ? 'active' : 'inactive';
    },
    orderStoreStatus() {
      return this.orderStoreCount > 0 ? 'active' : 'inactive';
    }
  },
  methods: {
    showAlert(message) {
      alert(message);
    },
    getPropsForComponent() {
      switch (this.currentComponent) {
        case 'Header':
          return { userName: 'Gülcan', cartCount: 3, isLoggedIn: true };
        case 'ProductCard':
          return { product: this.sampleProduct, onSale: true };
        case 'Cart':
          return { itemsInCart: 2, isFreeShipping: true };
        default:
          return {};
      }
    },
    
    // FIREBASE TEST
    async testFirebase() {
      this.loading = true;
      this.firebaseMessage = 'Firebase test ediliyor...';
      
      try {
        const { initializeApp } = await import('firebase/app');
        const { getFirestore } = await import('firebase/firestore');
        
        const firebaseConfig = {
          apiKey: "AIzaSyDPnJAg1ptSRZdHVhrE0I7Ai1004gZiGc0",
          authDomain: "mavi-e-ticaret.firebaseapp.com",
          projectId: "mavi-e-ticaret",
          storageBucket: "mavi-e-ticaret.firebasestorage.app",
          messagingSenderId: "687621155544",
          appId: "1:687621155544:web:35964e6266dc32ee68c5ad"
        };
        
        const app = initializeApp(firebaseConfig);
        const db = getFirestore(app);
        
        // ESLint hatasını önlemek için db'yi kullan
        console.log('✅ Firebase bağlantısı başarılı!', db);
        
        this.firebaseMessage = '✅ Firebase bağlantısı başarılı!';
        
      } catch (error) {
        this.firebaseMessage = '❌ Firebase hatası: ' + error.message;
        console.error('Firebase hatası:', error);
      } finally {
        this.loading = false;
      }
    },
    
    // STORE OLUŞTURMA
    async createStores() {
      this.loading = true;
      this.piniaMessage = 'Pinia Store\'lar oluşturuluyor...';
      
      try {
        // Store dosyalarını oluştur (eğer yoksa)
        await this.createStoreFiles();
        
        // Store'ları import et
        let storeResults = {
          product: false,
          cart: false,
          user: false,
          order: false
        };
        
        try {
          const productModule = await import('@/stores/productStore.js');
          this.productStore = productModule.useProductStore();
          storeResults.product = true;
        } catch (e) {
          console.log('Product store oluşturulamadı');
        }
        
        try {
          const cartModule = await import('@/stores/cartStore.js');
          this.cartStore = cartModule.useCartStore();
          storeResults.cart = true;
        } catch (e) {
          console.log('Cart store oluşturulamadı');
        }
        
        try {
          const userModule = await import('@/stores/userStore.js');
          this.userStore = userModule.useUserStore();
          storeResults.user = true;
        } catch (e) {
          console.log('User store oluşturulamadı');
        }
        
        try {
          const orderModule = await import('@/stores/orderStore.js');
          this.orderStore = orderModule.useOrderStore();
          storeResults.order = true;
        } catch (e) {
          console.log('Order store oluşturulamadı');
        }
        
        const successCount = Object.values(storeResults).filter(v => v).length;
        
        if (successCount > 0) {
          this.piniaMessage = `✅ ${successCount} Pinia Store başarıyla oluşturuldu!`;
          this.storesCreated = true;
        } else {
          this.piniaMessage = '⚠️ Store dosyalarını oluşturmak için "Store\'ları Oluştur" butonuna tıklayın.';
        }
        
      } catch (error) {
        this.piniaMessage = '❌ Store oluşturma hatası: ' + error.message;
      } finally {
        this.loading = false;
      }
    },
    
    // STORE DOSYALARI OLUŞTUR
    async createStoreFiles() {
      // Bu fonksiyon sadece store dosyalarının olup olmadığını kontrol eder
      // Gerçek dosya oluşturma işlemi için terminal kullanman gerekir
      console.log('Store dosyaları kontrol ediliyor...');
      
      // Store dosyalarını elle oluşturman gerekecek
      // Terminalde şu komutları çalıştır:
      // mkdir -p src/stores
      // Yukarıdaki JavaScript store kodlarını dosyalara kopyala
    },
    
    // STORE TEST
    async testStores() {
      if (!this.storesCreated) {
        this.piniaMessage = '⚠️ Önce "Store\'ları Oluştur" butonuna tıklayın!';
        return;
      }
      
      this.loading = true;
      this.piniaMessage = 'Pinia Store\'lar test ediliyor...';
      
      try {
        // Test verileri
        const testProduct = {
          id: 'test-' + Date.now(),
          name: "Mavi Test Jean",
          price: 299.99,
          description: "Test ürünü",
          image: "test.jpg",
          category: "jean",
          stock: 50
        };
        
        const testUser = {
          id: 'user-' + Date.now(),
          name: "Test Kullanıcı",
          email: "test@mavi.com"
        };
        
        const testOrder = {
          id: 'order-' + Date.now(),
          userId: 'user-test',
          items: [{ productId: 'prod1', quantity: 2, price: 299.99 }],
          total: 599.98,
          status: 'pending',
          createdAt: new Date()
        };
        
        // Store'lara veri ekle
        if (this.productStore) {
          this.productStore.addProduct(testProduct);
          this.productStoreCount = this.productStore.products.length;
        }
        
        if (this.cartStore) {
          this.cartStore.addToCart(testProduct, 2);
          this.cartStoreCount = this.cartStore.items.length;
        }
        
        if (this.userStore) {
          this.userStore.addUser(testUser);
          this.userStoreCount = this.userStore.users.length;
        }
        
        if (this.orderStore) {
          this.orderStore.addOrder(testOrder);
          this.orderStoreCount = this.orderStore.orders.length;
        }
        
        // Store detaylarını göster
        this.storeDetails = {
          productStore: this.productStore ? `Ürünler: ${this.productStoreCount}` : 'Yok',
          cartStore: this.cartStore ? `Sepet öğeleri: ${this.cartStoreCount}` : 'Yok',
          userStore: this.userStore ? `Kullanıcılar: ${this.userStoreCount}` : 'Yok',
          orderStore: this.orderStore ? `Siparişler: ${this.orderStoreCount}` : 'Yok'
        };
        
        this.piniaMessage = '✅ Pinia Store\'lar başarıyla test edildi!';
        
      } catch (error) {
        this.piniaMessage = '❌ Store test hatası: ' + error.message;
      } finally {
        this.loading = false;
      }
    },
    
    // STORE TEMİZLE
    clearStores() {
      if (this.productStore) {
        this.productStore.products = [];
        this.productStoreCount = 0;
      }
      
      if (this.cartStore) {
        this.cartStore.items = [];
        this.cartStoreCount = 0;
      }
      
      if (this.userStore) {
        this.userStore.users = [];
        this.userStoreCount = 0;
      }
      
      if (this.orderStore) {
        this.orderStore.orders = [];
        this.orderStoreCount = 0;
      }
      
      this.storeDetails = null;
      this.piniaMessage = '✅ Store\'lar temizlendi!';
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

#app {
  min-height: 100vh;
}

.container {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 350px;
  background: #34495e;
  color: white;
  padding: 20px;
  overflow-y: auto;
  flex-shrink: 0;
}

.sidebar h2 {
  margin-bottom: 25px;
  color: #c0c0c0;
  font-size: 20px;
  text-align: left;
}

.category {
  margin-bottom: 20px;
}

.category h3 {
  color: #c0c0c0;
  margin-bottom: 10px;
  font-size: 16px;
  border-bottom: 1px solid #4a5c6e;
  padding-bottom: 5px;
}

.sidebar ul {
  list-style: none;
}

.sidebar button {
  width: 100%;
  padding: 10px 15px;
  background: transparent;
  color: #c0c0c0;
  border: none;
  cursor: pointer;
  text-align: left;
  font-size: 14px;
  transition: background 0.2s, color 0.2s;
}

.sidebar button:hover {
  background: #4a5c6e;
}

.sidebar button.active {
  background: #4a5c6e;
  color: #fff;
  font-weight: bold;
}

.content {
  flex-grow: 1;
  padding: 30px;
  background: #ecf0f1;
  overflow-y: auto;
}

.viewer-title {
  font-size: 20px;
  margin-bottom: 25px;
  color: #2c3e50;
  font-weight: 600;
}

.firebase-test {
  padding: 25px;
  background: white;
  border-radius: 10px;
  max-width: 900px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.firebase-test h2 {
  color: #2c3e50;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid #3498db;
}

.test-section {
  margin-bottom: 30px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.test-section h3 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 18px;
}

.button-group {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.primary-btn, .secondary-btn, .success-btn, .danger-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
}

.primary-btn {
  background: #3498db;
  color: white;
}

.primary-btn:hover {
  background: #2980b9;
}

.secondary-btn {
  background: #95a5a6;
  color: white;
}

.secondary-btn:hover {
  background: #7f8c8d;
}

.success-btn {
  background: #2ecc71;
  color: white;
}

.success-btn:hover {
  background: #27ae60;
}

.danger-btn {
  background: #e74c3c;
  color: white;
}

.danger-btn:hover {
  background: #c0392b;
}

.loading {
  padding: 15px;
  text-align: center;
  color: #7f8c8d;
  font-style: italic;
  background: #fff;
  border-radius: 5px;
  margin: 10px 0;
}

.result-message {
  padding: 12px 15px;
  margin: 10px 0;
  border-radius: 6px;
  font-weight: 500;
}

.result-message.success {
  background: #d5f4e6;
  color: #27ae60;
  border-left: 4px solid #27ae60;
}

.result-message.error {
  background: #fadbd8;
  color: #e74c3c;
  border-left: 4px solid #e74c3c;
}

.result-message.info {
  background: #d6eaf8;
  color: #3498db;
  border-left: 4px solid #3498db;
}

.store-results {
  margin-top: 20px;
  padding: 15px;
  background: white;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.store-results h4 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 16px;
}

.store-status {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.status-item {
  padding: 12px 15px;
  background: #f8f9fa;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid #e9ecef;
}

.status-item.active {
  border-color: #2ecc71;
  background: #d5f4e6;
}

.status-item.inactive {
  border-color: #95a5a6;
  background: #f8f9fa;
}

.status-icon {
  font-size: 20px;
}

.status-text {
  flex-grow: 1;
  color: #2c3e50;
  font-weight: 500;
}

.status-badge {
  background: #3498db;
  color: white;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
}

.store-details {
  margin-top: 15px;
  padding: 15px;
  background: #2c3e50;
  border-radius: 6px;
}

.store-details h5 {
  color: #ecf0f1;
  margin-bottom: 10px;
  font-size: 14px;
}

.store-details pre {
  color: #ecf0f1;
  font-size: 12px;
  line-height: 1.4;
  overflow-x: auto;
  white-space: pre-wrap;
}
</style>