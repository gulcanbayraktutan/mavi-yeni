<!-- src/components/SimpleFirebaseTest.vue -->
<template>
  <div style="padding: 20px; border: 2px solid #3498db; border-radius: 10px;">
    <h2 style="color: #3498db;">🔥 Basit Firebase Test</h2>
    
    <div style="margin: 20px 0;">
      <button @click="testFirebase" style="padding: 10px 20px; background: #3498db; color: white; border: none; border-radius: 5px;">
        Firebase'i Test Et
      </button>
    </div>
    
    <div v-if="message" style="padding: 15px; background: #f8f9fa; border-radius: 5px;">
      <p style="color: #2c3e50;">{{ message }}</p>
    </div>
    
    <div v-if="products.length > 0" style="margin-top: 20px;">
      <h3>Ürünler ({{ products.length }})</h3>
      <ul style="list-style: none; padding: 0;">
        <li v-for="product in products" :key="product.id" style="padding: 10px; background: white; margin: 5px 0; border-radius: 5px;">
          {{ product.name }} - {{ product.price }} TL
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { db } from '@/firebase/config'

export default {
  name: 'SimpleFirebaseTest',
  data() {
    return {
      message: '',
      products: []
    }
  },
  methods: {
    async testFirebase() {
      try {
        this.message = 'Firebase test ediliyor...'
        
        // Firebase modüllerini dinamik import et
        const { collection, getDocs } = await import('firebase/firestore')
        
        // products koleksiyonundan veri al
        const querySnapshot = await getDocs(collection(db, 'products'))
        
        // Verileri diziye çevir
        this.products = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        
        this.message = `✅ Başarılı! ${this.products.length} ürün getirildi.`
        
      } catch (error) {
        this.message = `❌ Hata: ${error.message}`
        console.error('Firebase hatası:', error)
      }
    }
  }
}
</script>