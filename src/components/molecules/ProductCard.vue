<template>
  <div class="product-card">
    <ProductImage :src="product.image" :alt="product.name" />
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-category">{{ product.category }}</p>
      <div class="product-price">
        <span class="current-price">₺{{ product.price }}</span>
        <span v-if="product.oldPrice" class="old-price">₺{{ product.oldPrice }}</span>
        <span v-if="product.discount" class="discount-badge">%{{ product.discount }}</span>
      </div>
      <MaviButton @click="$emit('add-to-cart', product)" size="medium" class="add-to-cart-btn">
        Sepete Ekle
      </MaviButton>
    </div>
  </div>
</template>

<script>
import ProductImage from '../atoms/ProductImage.vue'
import MaviButton from '../atoms/Button.vue'

export default {
  name: 'ProductCard',
  components: { ProductImage, MaviButton },
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  emits: ['add-to-cart']
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
}

.product-info {
  padding: 15px;
}

.product-name {
  font-size: 16px;
  margin-bottom: 5px;
  color: #2c3e50;
  font-weight: 600;
}

.product-category {
  font-size: 12px;
  color: #7f8c8d;
  margin-bottom: 10px;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.current-price {
  font-size: 18px;
  font-weight: bold;
  color: #e74c3c;
}

.old-price {
  font-size: 14px;
  color: #95a5a6;
  text-decoration: line-through;
}

.discount-badge {
  background: #e74c3c;
  color: white;
  padding: 2px 6px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: bold;
}

.add-to-cart-btn {
  width: 100%;
}
</style>