<template>
  <div class="carousel-container">
    <div class="carousel" :style="{ height: carouselHeight + 'px' }">
      <div 
        class="carousel-items"
        :style="{
          transform: `translateX(-${currentIndex * 100}%)`,
          transition: isTransitioning ? 'transform 0.5s ease-in-out' : 'none'
        }"
      >
        <div 
          v-for="(slide, index) in slides" 
          :key="slide.id" 
          class="carousel-item"
          :class="{ 'active': currentIndex === index }"
        >
          <div class="slide-image-container">
            <img 
              :src="slide.image" 
              :alt="slide.title"
              class="slide-image"
              @load="handleImageLoad"
              @error="handleImageError(index)"
            />
            
            <div v-if="slide.videoUrl" class="video-overlay">
              <button @click="playVideo(slide)" class="play-video-btn" :title="`${slide.title} videosunu izle`">
                ▶️
              </button>
            </div>
            
            <div v-if="slide.loading" class="loading-overlay">
              <div class="loading-spinner"></div>
            </div>
          </div>

          <div class="slide-content" :class="`content-${slide.contentPosition || 'center'}`">
            <div v-if="slide.badge" class="slide-badge" :style="{ backgroundColor: slide.badgeColor || '#e74c3c' }">
              {{ slide.badge }}
            </div>
            
            <h2 class="slide-title" v-html="slide.title"></h2>
            <p class="slide-description" v-html="slide.description"></p>
            
            <div class="slide-actions">
              <button v-if="slide.primaryAction" @click="handleAction(slide.primaryAction)" class="btn-primary">
                {{ slide.primaryAction.text }}
              </button>
              
              <button v-if="slide.secondaryAction" @click="handleAction(slide.secondaryAction)" class="btn-secondary">
                {{ slide.secondaryAction.text }}
              </button>
              
              <button v-if="slide.isProduct" @click="handleToggleFavorite(slide)" class="btn-favorite">
                {{ isFavorite(slide.id) ? '❤️' : '🤍' }}
              </button>
            </div>
            
            <div v-if="slide.isProduct" class="product-info">
              <div class="product-price">
                <span class="current-price">{{ formatPrice(slide.price) }} TL</span>
                <span v-if="slide.originalPrice" class="original-price">{{ formatPrice(slide.originalPrice) }} TL</span>
                <span v-if="slide.discountPercentage" class="discount-badge">%{{ slide.discountPercentage }} İNDİRİM</span>
              </div>
              <div class="product-stats">
                <span class="stat-item">⭐ {{ slide.rating || '4.5' }}</span>
                <span class="stat-item">👤 {{ slide.reviewCount || '124' }} değerlendirme</span>
              </div>
            </div>
            
            <div v-if="slide.timerEnd" class="countdown-timer">
              <div class="timer-title">Kampanya sona eriyor:</div>
              <div class="timer-display">
                <div class="time-unit"><span class="time-value">{{ timer.days }}</span><span class="time-label">Gün</span></div>
                <div class="time-separator">:</div>
                <div class="time-unit"><span class="time-value">{{ timer.hours }}</span><span class="time-label">Saat</span></div>
                <div class="time-separator">:</div>
                <div class="time-unit"><span class="time-value">{{ timer.minutes }}</span><span class="time-label">Dakika</span></div>
                <div class="time-separator">:</div>
                <div class="time-unit"><span class="time-value">{{ timer.seconds }}</span><span class="time-label">Saniye</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button @click="prevSlide" class="nav-btn prev-btn" :disabled="currentIndex === 0">←</button>
      <button @click="nextSlide" class="nav-btn next-btn" :disabled="currentIndex === slides.length - 1">→</button>

      <div class="progress-indicators">
        <button 
          v-for="(slide, index) in slides" 
          :key="'indicator-' + slide.id"
          @click="goToSlide(index)"
          class="progress-indicator"
          :class="{ 'active': currentIndex === index }"
        >
          <div class="indicator-bar" :style="{ width: currentIndex === index ? '100%' : '0%' }"></div>
        </button>
      </div>
    </div>

    <div v-if="activeVideo" class="video-modal" @click="closeVideo">
      <div class="modal-content" @click.stop>
        <button @click="closeVideo" class="close-modal-btn">×</button>
        <video :src="activeVideo.videoUrl" controls autoplay class="modal-video"></video>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import { mapState, mapActions } from 'pinia'
import { useCarouselStore } from '@/stores/carouselStore'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { useAnalyticsStore } from '@/stores/analyticsStore'
import { db } from '@/firebase/config'
import { 
  doc, 
  getDoc, 
  updateDoc,
  increment,
  serverTimestamp,
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  setDoc
} from 'firebase/firestore'

export default defineComponent({
  name: 'CarouselComponent',
  
  props: {
    carouselId: { type: String, default: 'main-carousel' },
    autoPlay: { type: Boolean, default: true },
    autoPlayInterval: { type: Number, default: 5000 },
    showThumbnails: { type: Boolean, default: true },
    carouselHeight: { type: Number, default: 500 },
    loadFromFirebase: { type: Boolean, default: true },
    firebaseCollection: { type: String, default: 'carousels' },
    filters: { type: Object, default: () => ({ isActive: true, category: null, type: 'banner' }) }
  },
  
  data() {
    return {
      currentIndex: 0,
      isTransitioning: false,
      autoPlayTimer: null,
      isHovering: false,
      loading: true,
      error: null,
      activeVideo: null,
      isVideoPlaying: false,
      timer: { days: '00', hours: '00', minutes: '00', seconds: '00' },
      timerInterval: null,
      analyticsData: { viewCount: 0, clickCount: 0, lastAction: null, viewStartTime: null },
      slides: [],
      isDevelopment: process.env.NODE_ENV === 'development'
    }
  },
  
  computed: {
    ...mapState(useCarouselStore, ['carousels']),
    ...mapState(useFavoriteStore, ['favorites']),
    activeSlide() { return this.slides[this.currentIndex] || {} },
    timeRemaining() {
      if (!this.activeSlide.timerEnd) return null
      const endTime = new Date(this.activeSlide.timerEnd).getTime()
      return Math.max(0, endTime - Date.now())
    }
  },
  
  methods: {
    ...mapActions(useCarouselStore, ['fetchCarousel']),
    ...mapActions(useFavoriteStore, ['toggleFavorite', 'isFavorite']),
    ...mapActions(useAnalyticsStore, ['trackCarouselView', 'trackCarouselClick']),
    
    nextSlide() {
      this.goToSlide(this.currentIndex < this.slides.length - 1 ? this.currentIndex + 1 : 0)
    },
    prevSlide() {
      this.goToSlide(this.currentIndex > 0 ? this.currentIndex - 1 : this.slides.length - 1)
    },
    goToSlide(index) {
      if (index === this.currentIndex) return
      this.isTransitioning = true
      this.currentIndex = index
      this.trackSlideView(index)
      this.resetAutoPlay()
      setTimeout(() => { this.isTransitioning = false }, 500)
    },
    startAutoPlay() {
      if (!this.autoPlay || this.isHovering || this.slides.length <= 1) return
      this.autoPlayTimer = setInterval(this.nextSlide, this.autoPlayInterval)
    },
    stopAutoPlay() {
      if (this.autoPlayTimer) { clearInterval(this.autoPlayTimer); this.autoPlayTimer = null; }
    },
    resetAutoPlay() { this.stopAutoPlay(); this.startAutoPlay(); },

    async loadSlidesFromFirebase() {
      this.loading = true
      try {
        const carouselRef = doc(db, this.firebaseCollection, this.carouselId)
        const carouselDoc = await getDoc(carouselRef)
        if (carouselDoc.exists()) {
          this.slides = carouselDoc.data().slides || []
        } else {
          await this.loadSlidesByQuery()
        }
        this.processLoadedSlides()
        this.startTimers()
      } catch (e) {
        this.loadDefaultSlides()
      } finally { this.loading = false }
    },

    async loadSlidesByQuery() {
      const q = query(collection(db, 'slides'), where('carouselId', '==', this.carouselId), orderBy('order', 'asc'), limit(10))
      const snap = await getDocs(q)
      this.slides = snap.docs.map(d => ({ id: d.id, ...d.data() }))
    },

    loadDefaultSlides() {
      this.slides = [{ id: 'def-1', title: 'Yeni Koleksiyon', image: 'https://via.placeholder.com/1350x500', description: 'Keşfet' }]
    },

    processLoadedSlides() {
      this.slides = this.slides.map(s => ({ ...s, loading: false, timerEnd: s.timerEnd ? new Date(s.timerEnd) : null }))
    },

    async trackSlideView(index) {
      const slide = this.slides[index]
      if (slide) this.trackCarouselView({ carouselId: this.carouselId, slideId: slide.id })
    },

    async handleAction(action) {
      if (action.type === 'link') this.$router.push(action.url)
      this.trackCarouselClick({ carouselId: this.carouselId, slideId: this.activeSlide.id, actionType: action.type })
    },

    handleToggleFavorite(slide) {
      this.toggleFavorite(slide)
    },

    formatPrice(p) { return new Intl.NumberFormat('tr-TR').format(p || 0) },

    startTimers() {
      this.updateCountdownTimer()
      this.timerInterval = setInterval(this.updateCountdownTimer, 1000)
    },

    updateCountdownTimer() {
      if (!this.timeRemaining) return
      const s = Math.floor(this.timeRemaining / 1000)
      this.timer = {
        days: Math.floor(s / 86400).toString().padStart(2, '0'),
        hours: Math.floor((s % 86400) / 3600).toString().padStart(2, '0'),
        minutes: Math.floor((s % 3600) / 60).toString().padStart(2, '0'),
        seconds: (s % 60).toString().padStart(2, '0')
      }
    },
    
    playVideo(slide) { this.activeVideo = slide },
    closeVideo() { this.activeVideo = null },
    handleImageLoad() { if(this.activeSlide) this.activeSlide.loading = false },
    handleImageError(i) { if(this.slides[i]) this.slides[i].image = 'https://via.placeholder.com/1350x500' }
  },

  mounted() {
    this.loadSlidesFromFirebase()
    this.startAutoPlay()
  },
  
  beforeUnmount() {
    this.stopAutoPlay()
    clearInterval(this.timerInterval)
  }
})
</script>

<style scoped>
.carousel-container { position: relative; width: 100%; overflow: hidden; border-radius: 15px; background: #eee; }
.carousel { position: relative; width: 100%; overflow: hidden; }
.carousel-items { display: flex; height: 100%; }
.carousel-item { flex: 0 0 100%; position: relative; height: 100%; }
.slide-image { width: 100%; height: 100%; object-fit: cover; }
.slide-content { position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; padding: 50px; color: white; background: rgba(0,0,0,0.2); }
.slide-title { font-size: 3rem; font-weight: bold; }
.btn-primary { padding: 12px 24px; background: #3498db; color: white; border: none; cursor: pointer; border-radius: 5px; }
.nav-btn { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.5); border: none; padding: 15px; cursor: pointer; z-index: 10; }
.prev-btn { left: 10px; }
.next-btn { right: 10px; }
.progress-indicators { position: absolute; bottom: 20px; width: 100%; display: flex; justify-content: center; gap: 10px; }
.progress-indicator { width: 30px; height: 4px; background: rgba(255,255,255,0.3); border: none; }
.progress-indicator.active { background: white; }
.video-modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 100; display: flex; align-items: center; justify-content: center; }
.modal-video { max-width: 80%; border-radius: 10px; }
</style>