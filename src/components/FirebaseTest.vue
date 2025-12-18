<template>
  <div class="firebase-test">
    <h3>🔥 Firebase Bağlantı Testi</h3>
    <p>Bu bileşen Firebase'e bağlanıp veri çekecek.</p>
    
    <div class="test-section">
      <h4>Test 1: Firebase'den Ürünleri Getir</h4>
      <button @click="fetchProducts" :disabled="loading">
        {{ loading ? 'Yükleniyor...' : 'Ürünleri Getir' }}
      </button>
      
      <div v-if="products.length > 0" class="results">
        <h5>Firebase'den Gelen Ürünler:</h5>
        <ul>
          <li v-for="product in products" :key="product.id">
            <strong>{{ product.name || 'İsimsiz Ürün' }}</strong> - 
            {{ product.price ? product.price + ' TL' : 'Fiyat Yok' }}
            <span class="product-id">(ID: {{ product.id }})</span>
          </li>
        </ul>
      </div>
      
      <div v-else-if="!loading && clicked" class="no-data">
        <p>❌ Firebase'den veri alınamadı veya collection boş.</p>
        <p>Firebase Console'dan "products" collection'ına ürün eklediğinden emin ol.</p>
      </div>
    </div>
    
    <div class="test-section">
      <h4>Test 2: Firebase'e Yeni Ürün Ekle</h4>
      <div class="add-form">
        <input v-model="newProduct.name" placeholder="Ürün Adı" class="input-field">
        <input v-model="newProduct.price" type="number" placeholder="Fiyat" class="input-field">
        <button @click="addProduct" :disabled="adding">➕ Yeni Ürün Ekle</button>
      </div>
      <p v-if="addMessage" class="message">{{ addMessage }}</p>
    </div>
    
    <div class="instructions">
      <h4>📋 Hocaya Göstereceklerin:</h4>
      <ol>
        <li>✅ Firebase Console'da 4 collection göster</li>
        <li>✅ "Ürünleri Getir" butonu ile veri okuma</li>
        <li>✅ "Yeni Ürün Ekle" ile veri yazma</li>
        <li>✅ Console'da (F12) Firebase mesajlarını göster</li>
      </ol>
    </div>
  </div>
</template>

<script>
import { db } from '@/firebase/config';
import { collection, getDocs, addDoc } from 'firebase/firestore';

export default {
  name: 'FirebaseTest',
  data() {
    return {
      products: [],
      loading: false,
      clicked: false,
      adding: false,
      newProduct: {
        name: '',
        price: 0
      },
      addMessage: ''
    };
  },
  methods: {
    async fetchProducts() {
      this.loading = true;
      this.clicked = true;
      try {
        // Firestore'dan products collection'ını getir
        const querySnapshot = await getDocs(collection(db, 'products'));
        
        // Verileri state'e kaydet
        this.products = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        console.log('✅ Firebase\'den ürünler başarıyla alındı:', this.products);
        
        if (this.products.length === 0) {
          console.warn('⚠️ Firebase "products" collection\'ı boş görünüyor.');
        }
      } catch (error) {
        console.error('❌ Firebase hatası:', error);
        alert('Firebase bağlantı hatası: ' + error.message);
      } finally {
        this.loading = false;
      }
    },
    
    async addProduct() {
      if (!this.newProduct.name.trim()) {
        alert('Lütfen ürün adı girin!');
        return;
      }
      
      this.adding = true;
      try {
        const docRef = await addDoc(collection(db, 'products'), {
          name: this.newProduct.name,
          price: Number(this.newProduct.price),
          category: 'Test Kategori',
          createdAt: new Date().toISOString()
        });
        
        this.addMessage = `✅ Ürün başarıyla eklendi! ID: ${docRef.id}`;
        console.log('✅ Firebase\'e yeni ürün eklendi:', docRef.id);
        
        // Formu temizle
        this.newProduct = { name: '', price: 0 };
        
        // Listeyi yenile
        setTimeout(() => this.fetchProducts(), 1000);
      } catch (error) {
        this.addMessage = `❌ Hata: ${error.message}`;
        console.error('❌ Firebase ekleme hatası:', error);
      } finally {
        this.adding = false;
      }
    }
  }
}
</script>

<style scoped>
.firebase-test {
  padding: 25px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

h3 {
  color: #ff6b35;
  margin-bottom: 15px;
  border-bottom: 2px solid #ff6b35;
  padding-bottom: 10px;
}

.test-section {
  margin: 25px 0;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #4CAF50;
}

h4 {
  color: #2c3e50;
  margin-bottom: 15px;
}

button {
  padding: 12px 24px;
  background: #4CAF50;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  margin-right: 10px;
  transition: background 0.3s;
}

button:hover:not(:disabled) {
  background: #45a049;
}

button:disabled {
  background: #cccccc;
  cursor: not-allowed;
}

.results {
  margin-top: 20px;
  padding: 15px;
  background: #e8f5e9;
  border-radius: 6px;
}

.results ul {
  list-style: none;
  padding: 0;
}

.results li {
  padding: 10px;
  margin: 8px 0;
  background: white;
  border-radius: 4px;
  border-left: 3px solid #4CAF50;
}

.product-id {
  color: #666;
  font-size: 12px;
  margin-left: 10px;
}

.no-data {
  padding: 15px;
  background: #ffebee;
  border-radius: 6px;
  color: #c62828;
  margin-top: 15px;
}

.add-form {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.input-field {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  flex-grow: 1;
  min-width: 200px;
}

.message {
  padding: 10px;
  border-radius: 4px;
  font-weight: 500;
}

.instructions {
  margin-top: 30px;
  padding: 20px;
  background: #e3f2fd;
  border-radius: 8px;
  border-left: 4px solid #2196F3;
}

.instructions ol {
  margin-left: 20px;
  margin-top: 10px;
}

.instructions li {
  margin: 8px 0;
  padding-left: 5px;
}
</style>