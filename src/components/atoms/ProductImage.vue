<template>
  <div class="product-image">
    <img :src="src" :alt="alt" @error="handleError" :class="{ 'has-error': imageError }">
    <div v-if="imageError" class="image-placeholder">
      <span>📷</span>
      <p>Görsel Yüklenemedi</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductImage',
  props: {
    src: String,
    alt: {
      type: String,
      default: 'Ürün Görseli'
    }
  },
  data() {
    return {
      imageError: false
    }
  },
  methods: {
    handleError() {
      this.imageError = true;
    }
  }
}
</script>

<style scoped>
.product-image {
  position: relative;
  width: 100%;
}

.product-image img {
  width: 100%;
  height: auto;
  border-radius: 4px;
  transition: opacity 0.3s ease;
}

.product-image img.has-error {
  opacity: 0;
}

.image-placeholder {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #ecf0f1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 4px;
  color: #7f8c8d;
}

.image-placeholder span {
  font-size: 2em;
  margin-bottom: 8px;
}
</style>