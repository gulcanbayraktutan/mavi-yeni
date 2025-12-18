<template>
  <div class="campaigns-container">
    <!-- Header -->
    <div class="campaigns-header">
      <h1>Campaigns</h1>
      <div class="header-actions">
        <div class="search-box">
          <input 
            type="text" 
            v-model="searchQuery"
            placeholder="Search campaigns..."
            @input="debouncedSearch"
          />
          <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
        </div>
        
        <div class="filter-buttons">
          <button 
            v-for="filter in campaignFilters" 
            :key="filter.id"
            class="filter-btn"
            :class="{ active: activeFilter === filter.id }"
            @click="setActiveFilter(filter.id)"
          >
            {{ filter.label }}
            <span class="count">{{ getFilterCount(filter.id) }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="campaign-stats">
      <div class="stat-card">
        <div class="stat-value">{{ stats.total }}</div>
        <div class="stat-label">Total Campaigns</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ stats.active }}</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ stats.upcoming }}</div>
        <div class="stat-label">Upcoming</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ stats.expired }}</div>
        <div class="stat-label">Expired</div>
      </div>
    </div>

    <!-- Campaign Grid -->
    <div class="campaign-grid">
      <div 
        v-for="campaign in filteredCampaigns" 
        :key="campaign.id"
        class="campaign-card"
        :class="getStatusClass(campaign.status)"
      >
        <!-- Banner -->
        <div class="campaign-banner">
          <img 
            :src="campaign.bannerImage" 
            :alt="campaign.title"
            @error="handleImageError"
          />
          <div class="campaign-badge" :class="campaign.status">
            {{ campaign.status }}
          </div>
          <div class="campaign-discount" v-if="campaign.discount">
            {{ campaign.discount }}% OFF
          </div>
        </div>

        <!-- Content -->
        <div class="campaign-content">
          <div class="campaign-header">
            <h3 class="campaign-title">{{ campaign.title }}</h3>
            <button 
              class="favorite-btn"
              @click="toggleFavorite(campaign.id)"
              :class="{ active: isFavorite(campaign.id) }"
              aria-label="Toggle favorite"
            >
              ♡
            </button>
          </div>
          
          <p class="campaign-description">{{ campaign.description }}</p>
          
          <div class="campaign-meta">
            <div class="meta-item">
              <svg class="meta-icon" width="16" height="16" viewBox="0 0 24 24">
                <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
              </svg>
              <span>{{ formatDate(campaign.startDate) }} - {{ formatDate(campaign.endDate) }}</span>
            </div>
            
            <div class="meta-item" v-if="campaign.participants">
              <svg class="meta-icon" width="16" height="16" viewBox="0 0 24 24">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
              </svg>
              <span>{{ campaign.participants }} participants</span>
            </div>
          </div>

          <!-- Progress Bar -->
          <div class="campaign-progress" v-if="campaign.progress">
            <div class="progress-info">
              <span>Progress</span>
              <span>{{ campaign.progress }}%</span>
            </div>
            <div class="progress-bar">
              <div 
                class="progress-fill" 
                :style="{ width: `${campaign.progress}%` }"
              ></div>
            </div>
          </div>

          <!-- Actions -->
          <div class="campaign-actions">
            <button 
              class="btn-view"
              @click="viewCampaign(campaign.id)"
            >
              View Details
            </button>
            
            <button 
              class="btn-share"
              @click="shareCampaign(campaign)"
              v-if="campaign.status === 'active'"
            >
              Share
            </button>
            
            <button 
              class="btn-remind"
              @click="setReminder(campaign.id)"
              v-if="campaign.status === 'upcoming'"
            >
              Set Reminder
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div class="empty-state" v-if="filteredCampaigns.length === 0">
      <svg class="empty-icon" width="64" height="64" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5.5-9h11c.28 0 .5-.22.5-.5s-.22-.5-.5-.5h-11c-.28 0-.5.22-.5.5s.22.5.5.5zm6 4h5c.28 0 .5-.22.5-.5s-.22-.5-.5-.5h-5c-.28 0-.5.22-.5.5s.22.5.5.5zm-6-8h11c.28 0 .5-.22.5-.5s-.22-.5-.5-.5h-11c-.28 0-.5.22-.5.5s.22.5.5.5z"/>
      </svg>
      <h3>No campaigns found</h3>
      <p v-if="searchQuery">Try adjusting your search or filter</p>
      <p v-else>No campaigns available at the moment</p>
      <button class="btn-refresh" @click="refreshCampaigns">
        Refresh
      </button>
    </div>

    <!-- Loading -->
    <div class="loading-overlay" v-if="loading">
      <div class="loading-spinner"></div>
      <span>Loading campaigns...</span>
    </div>

    <!-- Pagination -->
    <div class="pagination" v-if="totalPages > 1">
      <button 
        class="pagination-btn"
        :disabled="currentPage === 1"
        @click="prevPage"
      >
        Previous
      </button>
      
      <div class="page-numbers">
        <button 
          v-for="page in visiblePages" 
          :key="page"
          class="page-number"
          :class="{ active: page === currentPage }"
          @click="goToPage(page)"
        >
          {{ page }}
        </button>
        
        <span class="page-dots" v-if="showStartDots">...</span>
        <span class="page-dots" v-if="showEndDots">...</span>
      </div>
      
      <button 
        class="pagination-btn"
        :disabled="currentPage === totalPages"
        @click="nextPage"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useCampaignStore } from '@/stores/campaign'
import { useUserStore } from '@/stores/user'
import { storeToRefs } from 'pinia'
import { debounce } from 'lodash'
import type { Campaign, CampaignStatus } from '@/types/campaign'

// Stores
const campaignStore = useCampaignStore()
const userStore = useUserStore()

const { campaigns, loading } = storeToRefs(campaignStore)
const { favorites } = storeToRefs(userStore)

// State
const searchQuery = ref('')
const activeFilter = ref<CampaignStatus | 'all'>('all')
const currentPage = ref(1)
const itemsPerPage = ref(12)

// Campaign Filters
const campaignFilters = ref([
  { id: 'all' as CampaignStatus | 'all', label: 'All Campaigns' },
  { id: 'active' as CampaignStatus, label: 'Active' },
  { id: 'upcoming' as CampaignStatus, label: 'Upcoming' },
  { id: 'expired' as CampaignStatus, label: 'Expired' },
  { id: 'featured' as CampaignStatus, label: 'Featured' }
])

// Computed
const filteredCampaigns = computed(() => {
  let filtered = campaigns.value
  
  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(campaign => 
      campaign.title.toLowerCase().includes(query) ||
      campaign.description.toLowerCase().includes(query)
    )
  }
  
  // Apply status filter
  if (activeFilter.value !== 'all') {
    filtered = filtered.filter(campaign => 
      campaign.status === activeFilter.value
    )
  }
  
  return filtered
})

const stats = computed(() => {
  return {
    total: campaigns.value.length,
    active: campaigns.value.filter(c => c.status === 'active').length,
    upcoming: campaigns.value.filter(c => c.status === 'upcoming').length,
    expired: campaigns.value.filter(c => c.status === 'expired').length
  }
})

const paginatedCampaigns = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredCampaigns.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredCampaigns.value.length / itemsPerPage.value)
})

const visiblePages = computed(() => {
  const pages: number[] = []
  const maxVisible = 5
  
  if (totalPages.value <= maxVisible) {
    for (let i = 1; i <= totalPages.value; i++) {
      pages.push(i)
    }
  } else {
    const start = Math.max(1, currentPage.value - 2)
    const end = Math.min(totalPages.value, start + maxVisible - 1)
    
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
  }
  
  return pages
})

const showStartDots = computed(() => {
  return visiblePages.value[0] > 1
})

const showEndDots = computed(() => {
  return visiblePages.value[visiblePages.value.length - 1] < totalPages.value
})

// Methods
const getFilterCount = (filterId: string): number => {
  if (filterId === 'all') return campaigns.value.length
  return campaigns.value.filter(c => c.status === filterId).length
}

const setActiveFilter = (filter: CampaignStatus | 'all') => {
  activeFilter.value = filter
  currentPage.value = 1
}

const debouncedSearch = debounce(() => {
  currentPage.value = 1
}, 300)

const formatDate = (date: Date | string): string => {
  if (!date) return ''
  
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

const getStatusClass = (status: CampaignStatus): string => {
  return `status-${status}`
}

const isFavorite = (campaignId: string): boolean => {
  return favorites.value.includes(campaignId)
}

const toggleFavorite = async (campaignId: string) => {
  if (isFavorite(campaignId)) {
    await userStore.removeFavorite(campaignId)
  } else {
    await userStore.addFavorite(campaignId)
  }
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/400x200/3b82f6/ffffff?text=Campaign+Banner'
}

const viewCampaign = (campaignId: string) => {
  // Navigate to campaign detail page
  // router.push(`/campaigns/${campaignId}`)
  console.log('View campaign:', campaignId)
}

const shareCampaign = async (campaign: Campaign) => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: campaign.title,
        text: campaign.description,
        url: `${window.location.origin}/campaigns/${campaign.id}`
      })
    } catch (error) {
      console.log('Share cancelled')
    }
  } else {
    // Fallback copy to clipboard
    const shareUrl = `${window.location.origin}/campaigns/${campaign.id}`
    await navigator.clipboard.writeText(shareUrl)
    alert('Link copied to clipboard!')
  }
}

const setReminder = async (campaignId: string) => {
  const campaign = campaigns.value.find(c => c.id === campaignId)
  if (!campaign) return
  
  // Here you would integrate with a calendar API or send notification
  console.log('Set reminder for:', campaign)
  
  // For now, just show a confirmation
  alert(`Reminder set for campaign: ${campaign.title}`)
}

const refreshCampaigns = async () => {
  await campaignStore.fetchCampaigns()
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    scrollToTop()
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    scrollToTop()
  }
}

const goToPage = (page: number) => {
  currentPage.value = page
  scrollToTop()
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Lifecycle
onMounted(async () => {
  await Promise.all([
    campaignStore.fetchCampaigns(),
    userStore.fetchFavorites()
  ])
})

// Watchers
watch(currentPage, () => {
  // Update URL query param if needed
  // router.push({ query: { ...router.currentRoute.query, page: currentPage.value } })
})

watch(activeFilter, () => {
  currentPage.value = 1
})
</script>

<style scoped>
.campaigns-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.campaigns-header {
  margin-bottom: 32px;
}

.campaigns-header h1 {
  font-size: 32px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 20px;
}

.header-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: space-between;
  align-items: center;
}

.search-box {
  position: relative;
  flex: 1;
  max-width: 400px;
}

.search-box input {
  width: 100%;
  padding: 12px 16px 12px 44px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.2s ease;
}

.search-box input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.search-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
}

.filter-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 8px 16px;
  border: 2px solid #e5e7eb;
  background: white;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  border-color: #d1d5db;
  background: #f9fafb;
}

.filter-btn.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}

.filter-btn .count {
  background: rgba(255, 255, 255, 0.2);
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 12px;
}

.campaign-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
}

.stat-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  transition: all 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
}

.campaign-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.campaign-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.campaign-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.campaign-card.status-active {
  border-top: 4px solid #10b981;
}

.campaign-card.status-upcoming {
  border-top: 4px solid #f59e0b;
}

.campaign-card.status-expired {
  border-top: 4px solid #ef4444;
}

.campaign-card.status-featured {
  border-top: 4px solid #8b5cf6;
}

.campaign-banner {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.campaign-banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.campaign-card:hover .campaign-banner img {
  transform: scale(1.05);
}

.campaign-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.campaign-badge.active {
  background: #10b981;
  color: white;
}

.campaign-badge.upcoming {
  background: #f59e0b;
  color: white;
}

.campaign-badge.expired {
  background: #ef4444;
  color: white;
}

.campaign-badge.featured {
  background: #8b5cf6;
  color: white;
}

.campaign-discount {
  position: absolute;
  top: 12px;
  left: 12px;
  background: #ef4444;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 700;
}

.campaign-content {
  padding: 20px;
}

.campaign-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.campaign-title {
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  flex: 1;
}

.favorite-btn {
  background: none;
  border: none;
  font-size: 20px;
  color: #d1d5db;
  cursor: pointer;
  padding: 4px;
  transition: all 0.2s ease;
}

.favorite-btn:hover {
  color: #ef4444;
}

.favorite-btn.active {
  color: #ef4444;
}

.campaign-description {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.campaign-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #6b7280;
}

.meta-icon {
  color: #9ca3af;
  flex-shrink: 0;
}

.campaign-progress {
  margin-bottom: 16px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
  font-size: 13px;
  color: #6b7280;
}

.progress-bar {
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #8b5cf6);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.campaign-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn-view,
.btn-share,
.btn-remind {
  flex: 1;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 100px;
}

.btn-view {
  background: #3b82f6;
  border: 1px solid #3b82f6;
  color: white;
}

.btn-view:hover {
  background: #2563eb;
}

.btn-share {
  background: white;
  border: 1px solid #d1d5db;
  color: #374151;
}

.btn-share:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}

.btn-remind {
  background: #f59e0b;
  border: 1px solid #f59e0b;
  color: white;
}

.btn-remind:hover {
  background: #d97706;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
  margin-bottom: 40px;
}

.empty-icon {
  color: #9ca3af;
  margin-bottom: 20px;
}

.empty-state h3 {
  font-size: 20px;
  color: #111827;
  margin-bottom: 8px;
}

.empty-state p {
  color: #6b7280;
  margin-bottom: 20px;
}

.btn-refresh {
  padding: 10px 24px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-refresh:hover {
  background: #2563eb;
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(4px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  z-index: 1000;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 20px 0;
}

.pagination-btn {
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  background: white;
  border-radius: 6px;
  font-size: 14px;
  color: #374151;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pagination-btn:hover:not(:disabled) {
  background: #f9fafb;
  border-color: #9ca3af;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-numbers {
  display: flex;
  gap: 8px;
  align-items: center;
}

.page-number {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #d1d5db;
  background: white;
  border-radius: 6px;
  font-size: 14px;
  color: #374151;
  cursor: pointer;
  transition: all 0.2s ease;
}

.page-number:hover:not(.active) {
  background: #f9fafb;
  border-color: #9ca3af;
}

.page-number.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}

.page-dots {
  color: #9ca3af;
}

@media (max-width: 768px) {
  .campaigns-header h1 {
    font-size: 24px;
  }
  
  .header-actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-box {
    max-width: none;
  }
  
  .filter-buttons {
    overflow-x: auto;
    padding-bottom: 8px;
  }
  
  .campaign-grid {
    grid-template-columns: 1fr;
  }
  
  .pagination {
    flex-direction: column;
    gap: 12px;
  }
  
  .page-numbers {
    order: 1;
  }
  
  .pagination-btn {
    order: 2;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>