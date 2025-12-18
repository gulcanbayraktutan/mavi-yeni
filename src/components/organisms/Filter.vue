<template>
  <div class="filter-container">
    <!-- Mobile Filter Toggle -->
    <button 
      class="mobile-filter-toggle"
      @click="toggleMobileFilter"
      v-if="isMobile"
    >
      <span>Filters</span>
      <svg class="toggle-icon" :class="{ open: showMobileFilter }" 
           width="20" height="20" viewBox="0 0 24 24">
        <path d="M7 10l5 5 5-5z"/>
      </svg>
      <span class="badge" v-if="activeFilterCount > 0">
        {{ activeFilterCount }}
      </span>
    </button>
    
    <!-- Filter Panel -->
    <transition name="slide">
      <div 
        class="filter-panel"
        :class="{ 'mobile-open': showMobileFilter, 'desktop': !isMobile }"
        v-show="!isMobile || showMobileFilter"
      >
        <!-- Header -->
        <div class="filter-header">
          <h3>Filters</h3>
          <div class="filter-actions">
            <button 
              class="clear-btn"
              @click="clearAllFilters"
              :disabled="activeFilterCount === 0"
            >
              Clear All
            </button>
            <button 
              class="close-btn"
              @click="toggleMobileFilter"
              v-if="isMobile"
            >
              &times;
            </button>
          </div>
        </div>
        
        <!-- Price Range -->
        <div class="filter-section">
          <h4>Price Range</h4>
          <div class="price-inputs">
            <div class="price-input">
              <label>Min</label>
              <input 
                type="number" 
                v-model="priceRange.min"
                @change="updatePriceFilter"
                :min="0"
                :max="priceRange.max"
                placeholder="0"
              />
            </div>
            <div class="price-input">
              <label>Max</label>
              <input 
                type="number" 
                v-model="priceRange.max"
                @change="updatePriceFilter"
                :min="priceRange.min"
                placeholder="10000"
              />
            </div>
          </div>
          <div class="price-slider">
            <input 
              type="range" 
              :min="0" 
              :max="maxPrice" 
              v-model="priceRange.min"
              @input="updatePriceFilter"
              class="slider"
            />
            <input 
              type="range" 
              :min="0" 
              :max="maxPrice" 
              v-model="priceRange.max"
              @input="updatePriceFilter"
              class="slider"
            />
          </div>
          <div class="price-display">
            ${{ priceRange.min }} - ${{ priceRange.max }}
          </div>
        </div>
        
        <!-- Categories -->
        <div class="filter-section">
          <h4>Categories</h4>
          <div class="categories">
            <label 
              v-for="category in categories" 
              :key="category.id"
              class="category-item"
            >
              <input 
                type="checkbox" 
                :value="category.id"
                v-model="selectedCategories"
                @change="updateCategoryFilter"
              />
              <span class="checkmark"></span>
              <span>{{ category.name }}</span>
              <span class="count">({{ category.productCount }})</span>
            </label>
          </div>
        </div>
        
        <!-- Brands -->
        <div class="filter-section" v-if="brands.length > 0">
          <h4>Brands</h4>
          <div class="brands">
            <label 
              v-for="brand in brands" 
              :key="brand.id"
              class="brand-item"
            >
              <input 
                type="checkbox" 
                :value="brand.id"
                v-model="selectedBrands"
                @change="updateBrandFilter"
              />
              <span class="checkmark"></span>
              <span>{{ brand.name }}</span>
            </label>
          </div>
        </div>
        
        <!-- Ratings -->
        <div class="filter-section">
          <h4>Customer Rating</h4>
          <div class="ratings">
            <label 
              v-for="rating in [4, 3, 2, 1]" 
              :key="rating"
              class="rating-item"
            >
              <input 
                type="radio" 
                name="rating"
                :value="rating"
                v-model="selectedRating"
                @change="updateRatingFilter"
              />
              <span class="checkmark"></span>
              <div class="stars">
                <span 
                  v-for="star in 5" 
                  :key="star"
                  :class="{ filled: star <= rating }"
                >
                  ★
                </span>
              </div>
              <span class="rating-text">& above</span>
            </label>
          </div>
        </div>
        
        <!-- Sort Options -->
        <div class="filter-section">
          <h4>Sort By</h4>
          <select v-model="sortBy" @change="updateSorting" class="sort-select">
            <option value="featured">Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A to Z</option>
            <option value="name_desc">Name: Z to A</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
        
        <!-- Apply Button (Mobile) -->
        <button 
          class="apply-btn"
          @click="applyFilters"
          v-if="isMobile"
        >
          Apply Filters ({{ activeFilterCount }})
        </button>
      </div>
    </transition>
    
    <!-- Active Filters -->
    <div class="active-filters" v-if="activeFilterCount > 0">
      <span class="active-filters-label">Active filters:</span>
      <div class="filter-chips">
        <span 
          v-if="priceRange.min > 0 || priceRange.max < maxPrice"
          class="filter-chip"
        >
          Price: ${{ priceRange.min }} - ${{ priceRange.max }}
          <button @click="clearPriceFilter">&times;</button>
        </span>
        
        <span 
          v-for="categoryId in selectedCategories" 
          :key="`cat-${categoryId}`"
          class="filter-chip"
        >
          {{ getCategoryName(categoryId) }}
          <button @click="removeCategory(categoryId)">&times;</button>
        </span>
        
        <span 
          v-for="brandId in selectedBrands" 
          :key="`brand-${brandId}`"
          class="filter-chip"
        >
          {{ getBrandName(brandId) }}
          <button @click="removeBrand(brandId)">&times;</button>
        </span>
        
        <span 
          v-if="selectedRating"
          class="filter-chip"
        >
          {{ selectedRating }}★ & above
          <button @click="clearRatingFilter">&times;</button>
        </span>
        
        <button 
          class="clear-all-chips"
          @click="clearAllFilters"
        >
          Clear All
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useCategoryStore } from '@/stores/category'
import { useProductStore } from '@/stores/product'
import { useBrandStore } from '@/stores/brand'
import { storeToRefs } from 'pinia'
import type { FilterOptions } from '@/types/filter'

// Props
interface Props {
  mobileBreakpoint?: number
}

const props = withDefaults(defineProps<Props>(), {
  mobileBreakpoint: 768
})

// Stores
const categoryStore = useCategoryStore()
const productStore = useProductStore()
const brandStore = useBrandStore()

const { categories } = storeToRefs(categoryStore)
const { brands } = storeToRefs(brandStore)

// State
const priceRange = ref({ min: 0, max: 10000 })
const selectedCategories = ref<string[]>([])
const selectedBrands = ref<string[]>([])
const selectedRating = ref<number | null>(null)
const sortBy = ref('featured')
const showMobileFilter = ref(false)
const isMobile = ref(false)

// Computed
const activeFilterCount = computed(() => {
  let count = 0
  if (priceRange.value.min > 0 || priceRange.value.max < maxPrice.value) count++
  count += selectedCategories.value.length
  count += selectedBrands.value.length
  if (selectedRating.value) count++
  return count
})

const maxPrice = computed(() => {
  return productStore.maxPrice || 10000
})

// Methods
const toggleMobileFilter = () => {
  showMobileFilter.value = !showMobileFilter.value
}

const updatePriceFilter = () => {
  if (priceRange.value.min > priceRange.value.max) {
    priceRange.value.min = priceRange.value.max
  }
  emitFilterChange()
}

const updateCategoryFilter = () => {
  emitFilterChange()
}

const updateBrandFilter = () => {
  emitFilterChange()
}

const updateRatingFilter = () => {
  emitFilterChange()
}

const updateSorting = () => {
  productStore.setSortOption(sortBy.value)
}

const clearPriceFilter = () => {
  priceRange.value = { min: 0, max: maxPrice.value }
  emitFilterChange()
}

const removeCategory = (categoryId: string) => {
  selectedCategories.value = selectedCategories.value.filter(id => id !== categoryId)
  emitFilterChange()
}

const removeBrand = (brandId: string) => {
  selectedBrands.value = selectedBrands.value.filter(id => id !== brandId)
  emitFilterChange()
}

const clearRatingFilter = () => {
  selectedRating.value = null
  emitFilterChange()
}

const clearAllFilters = () => {
  priceRange.value = { min: 0, max: maxPrice.value }
  selectedCategories.value = []
  selectedBrands.value = []
  selectedRating.value = null
  emitFilterChange()
}

const applyFilters = () => {
  showMobileFilter.value = false
  emitFilterChange()
}

const getCategoryName = (categoryId: string): string => {
  const category = categories.value.find(c => c.id === categoryId)
  return category?.name || 'Unknown'
}

const getBrandName = (brandId: string): string => {
  const brand = brands.value.find(b => b.id === brandId)
  return brand?.name || 'Unknown'
}

const emitFilterChange = () => {
  const filters: FilterOptions = {
    priceRange: {
      min: priceRange.value.min,
      max: priceRange.value.max
    },
    categories: selectedCategories.value,
    brands: selectedBrands.value,
    minRating: selectedRating.value || undefined
  }
  
  productStore.applyFilters(filters)
}

const checkMobile = () => {
  isMobile.value = window.innerWidth <= props.mobileBreakpoint
  if (!isMobile.value) {
    showMobileFilter.value = false
  }
}

// Lifecycle
onMounted(async () => {
  await Promise.all([
    categoryStore.fetchCategories(),
    brandStore.fetchBrands(),
    productStore.fetchMaxPrice()
  ])
  
  checkMobile()
  window.addEventListener('resize', checkMobile)
  
  // Initialize with current filters from store
  const currentFilters = productStore.currentFilters
  if (currentFilters) {
    priceRange.value = currentFilters.priceRange
    selectedCategories.value = currentFilters.categories || []
    selectedBrands.value = currentFilters.brands || []
    selectedRating.value = currentFilters.minRating || null
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', checkMobile)
})

// Watch price range for validation
watch(() => priceRange.value, (newRange) => {
  if (newRange.min < 0) priceRange.value.min = 0
  if (newRange.max > maxPrice.value) priceRange.value.max = maxPrice.value
}, { deep: true })
</script>

<style scoped>
.filter-container {
  width: 100%;
  background: white;
  border-radius: 8px;
  padding: 20px;
}

.mobile-filter-toggle {
  display: none;
  width: 100%;
  padding: 12px 16px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.mobile-filter-toggle .toggle-icon {
  transition: transform 0.3s ease;
}

.mobile-filter-toggle .toggle-icon.open {
  transform: rotate(180deg);
}

.badge {
  background: white;
  color: #3b82f6;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  margin-left: 8px;
}

.filter-panel {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.filter-panel.desktop {
  display: flex;
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.filter-header h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.filter-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.clear-btn {
  background: none;
  border: 1px solid #e5e7eb;
  color: #6b7280;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s ease;
}

.clear-btn:hover:not(:disabled) {
  background: #f3f4f6;
  border-color: #d1d5db;
}

.clear-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.filter-section {
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 20px;
}

.filter-section:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.filter-section h4 {
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
}

.price-inputs {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.price-input {
  flex: 1;
}

.price-input label {
  display: block;
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 4px;
}

.price-input input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
}

.price-input input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.price-slider {
  position: relative;
  height: 4px;
  background: #e5e7eb;
  border-radius: 2px;
  margin-bottom: 8px;
}

.slider {
  position: absolute;
  width: 100%;
  height: 100%;
  background: none;
  pointer-events: none;
  -webkit-appearance: none;
  appearance: none;
}

.slider::-webkit-slider-thumb {
  pointer-events: all;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #3b82f6;
  cursor: pointer;
  -webkit-appearance: none;
}

.slider::-moz-range-thumb {
  pointer-events: all;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #3b82f6;
  cursor: pointer;
}

.price-display {
  text-align: center;
  font-size: 14px;
  color: #6b7280;
}

.categories, .brands, .ratings {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.category-item, .brand-item, .rating-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 0;
}

.category-item input, 
.brand-item input, 
.rating-item input {
  display: none;
}

.checkmark {
  width: 18px;
  height: 18px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  display: inline-block;
  position: relative;
  transition: all 0.2s ease;
}

.category-item input:checked ~ .checkmark,
.brand-item input:checked ~ .checkmark {
  background: #3b82f6;
  border-color: #3b82f6;
}

.rating-item input:checked ~ .checkmark {
  border-color: #3b82f6;
}

.checkmark:after {
  content: '';
  position: absolute;
  display: none;
}

.category-item input:checked ~ .checkmark:after,
.brand-item input:checked ~ .checkmark:after {
  display: block;
  left: 5px;
  top: 2px;
  width: 5px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.rating-item input:checked ~ .checkmark:after {
  display: block;
  left: 4px;
  top: 1px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3b82f6;
}

.count {
  margin-left: auto;
  font-size: 12px;
  color: #6b7280;
}

.stars {
  display: flex;
  gap: 2px;
  color: #d1d5db;
}

.stars .filled {
  color: #f59e0b;
}

.rating-text {
  font-size: 14px;
  color: #6b7280;
}

.sort-select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  cursor: pointer;
}

.sort-select:focus {
  outline: none;
  border-color: #3b82f6;
}

.apply-btn {
  display: none;
  width: 100%;
  padding: 12px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-top: auto;
}

.active-filters {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}

.active-filters-label {
  display: block;
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 8px;
}

.filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #e5e7eb;
  padding: 4px 8px 4px 12px;
  border-radius: 16px;
  font-size: 14px;
}

.filter-chip button {
  background: none;
  border: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
  color: #6b7280;
}

.filter-chip button:hover {
  background: #d1d5db;
  color: #374151;
}

.clear-all-chips {
  background: none;
  border: none;
  color: #3b82f6;
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
}

.clear-all-chips:hover {
  text-decoration: underline;
}

/* Mobile Styles */
@media (max-width: 768px) {
  .mobile-filter-toggle {
    display: flex;
  }
  
  .filter-panel {
    position: fixed;
    top: 0;
    right: -100%;
    width: 85%;
    height: 100vh;
    background: white;
    padding: 20px;
    box-shadow: -4px 0 20px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    overflow-y: auto;
    transition: right 0.3s ease;
  }
  
  .filter-panel.mobile-open {
    right: 0;
  }
  
  .apply-btn {
    display: block;
  }
  
  .active-filters {
    position: sticky;
    top: 0;
    background: white;
    z-index: 10;
    padding: 16px;
    margin-top: 0;
    border-bottom: 1px solid #e5e7eb;
  }
}

/* Animations */
.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
}
</style>