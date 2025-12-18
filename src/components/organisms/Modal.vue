<template>
  <!-- Backdrop -->
  <transition name="fade">
    <div 
      v-if="isOpen"
      class="modal-backdrop"
      @click.self="closeOnBackdrop ? close() : null"
    />
  </transition>

  <!-- Modal -->
  <transition name="slide">
    <div 
      v-if="isOpen"
      class="modal-container"
      :class="[
        sizeClass,
        positionClass,
        { 'fullscreen': fullscreen }
      ]"
      :style="customStyles"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="title ? 'modal-title' : undefined"
    >
      <!-- Header -->
      <div class="modal-header" v-if="showHeader">
        <div class="header-content">
          <h2 v-if="title" id="modal-title" class="modal-title">
            {{ title }}
          </h2>
          <slot name="header" />
        </div>
        
        <div class="header-actions">
          <slot name="header-actions" />
          
          <button 
            v-if="showCloseButton"
            class="close-button"
            @click="close"
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
      </div>

      <!-- Content -->
      <div class="modal-content" :class="{ 'has-padding': padding }">
        <slot />
      </div>

      <!-- Footer -->
      <div class="modal-footer" v-if="showFooter">
        <slot name="footer">
          <div class="default-footer">
            <button 
              v-if="showCancelButton"
              class="btn-cancel"
              @click="handleCancel"
            >
              {{ cancelText }}
            </button>
            <button 
              v-if="showConfirmButton"
              class="btn-confirm"
              @click="handleConfirm"
              :disabled="confirmDisabled"
            >
              {{ confirmText }}
            </button>
          </div>
        </slot>
      </div>

      <!-- Loading Overlay -->
      <div v-if="loading" class="loading-overlay">
        <div class="loading-spinner"></div>
        <span v-if="loadingText">{{ loadingText }}</span>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useModalStore } from '@/stores/modal'

// Props
interface Props {
  modalId: string
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right'
  fullscreen?: boolean
  showHeader?: boolean
  showFooter?: boolean
  showCloseButton?: boolean
  showCancelButton?: boolean
  showConfirmButton?: boolean
  cancelText?: string
  confirmText?: string
  confirmDisabled?: boolean
  closeOnBackdrop?: boolean
  closeOnEscape?: boolean
  padding?: boolean
  loading?: boolean
  loadingText?: string
  preventScroll?: boolean
  autoFocus?: boolean
  customStyles?: Record<string, string>
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  position: 'center',
  showHeader: true,
  showFooter: true,
  showCloseButton: true,
  showCancelButton: true,
  showConfirmButton: true,
  cancelText: 'Cancel',
  confirmText: 'Confirm',
  confirmDisabled: false,
  closeOnBackdrop: true,
  closeOnEscape: true,
  padding: true,
  loading: false,
  preventScroll: true,
  autoFocus: true
})

// Emits
const emit = defineEmits<{
  open: []
  close: []
  confirm: []
  cancel: []
}>()

// Stores
const modalStore = useModalStore()

// State
const isOpen = ref(false)
const isAnimating = ref(false)

// Computed
const sizeClass = computed(() => `modal-${props.size}`)
const positionClass = computed(() => `modal-${props.position}`)

// Methods
const open = () => {
  if (isOpen.value) return
  
  isOpen.value = true
  emit('open')
  
  if (props.preventScroll) {
    document.body.style.overflow = 'hidden'
  }
  
  modalStore.openModal(props.modalId)
}

const close = () => {
  if (!isOpen.value || isAnimating.value) return
  
  isAnimating.value = true
  setTimeout(() => {
    isOpen.value = false
    isAnimating.value = false
    emit('close')
    
    if (props.preventScroll) {
      document.body.style.overflow = ''
    }
    
    modalStore.closeModal(props.modalId)
  }, 150)
}

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
  close()
}

const handleKeydown = (event: KeyboardEvent) => {
  if (!isOpen.value) return
  
  if (event.key === 'Escape' && props.closeOnEscape) {
    close()
  }
  
  if (event.key === 'Enter' && props.showConfirmButton) {
    handleConfirm()
  }
}

const focusFirstFocusableElement = () => {
  if (!props.autoFocus || !isOpen.value) return
  
  setTimeout(() => {
    const modal = document.querySelector('.modal-container') as HTMLElement
    const focusableElements = modal?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    
    if (focusableElements && focusableElements.length > 0) {
      ;(focusableElements[0] as HTMLElement).focus()
    }
  }, 50)
}

// Lifecycle
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
  
  // Register modal in store
  modalStore.registerModal(props.modalId, { open, close })
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown)
  
  if (isOpen.value && props.preventScroll) {
    document.body.style.overflow = ''
  }
  
  // Unregister modal from store
  modalStore.unregisterModal(props.modalId)
})

// Watchers
watch(isOpen, (newVal) => {
  if (newVal) {
    focusFirstFocusableElement()
  }
})

// Expose methods
defineExpose({
  open,
  close,
  isOpen
})
</script>

<style scoped>
/* Backdrop */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 999;
}

/* Modal Container */
.modal-container {
  position: fixed;
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 
              0 10px 10px -5px rgba(0, 0, 0, 0.04);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  max-height: 90vh;
  overflow: hidden;
}

/* Sizes */
.modal-sm {
  width: 400px;
}

.modal-md {
  width: 500px;
}

.modal-lg {
  width: 600px;
}

.modal-xl {
  width: 800px;
}

.modal-full {
  width: 95vw;
}

/* Positions */
.modal-center {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.modal-top {
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
}

.modal-bottom {
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
}

.modal-left {
  top: 50%;
  left: 20px;
  transform: translateY(-50%);
}

.modal-right {
  top: 50%;
  right: 20px;
  transform: translateY(-50%);
}

/* Fullscreen */
.modal-container.fullscreen {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  max-height: 100vh;
  border-radius: 0;
  transform: none;
}

/* Header */
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
  background: white;
  flex-shrink: 0;
}

.header-content {
  flex: 1;
  min-width: 0;
}

.modal-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.header-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.close-button {
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.close-button:hover {
  background: #f3f4f6;
  color: #374151;
}

/* Content */
.modal-content {
  flex: 1;
  overflow-y: auto;
  position: relative;
}

.modal-content.has-padding {
  padding: 24px;
}

/* Footer */
.modal-footer {
  padding: 20px 24px;
  border-top: 1px solid #e5e7eb;
  background: white;
  flex-shrink: 0;
}

.default-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn-cancel,
.btn-confirm {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-cancel {
  background: white;
  border: 1px solid #d1d5db;
  color: #374151;
}

.btn-cancel:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}

.btn-confirm {
  background: #3b82f6;
  border: 1px solid #3b82f6;
  color: white;
}

.btn-confirm:hover:not(:disabled) {
  background: #2563eb;
  border-color: #2563eb;
}

.btn-confirm:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Loading Overlay */
.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(2px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  z-index: 10;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Animations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.slide-enter-to,
.slide-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* Responsive */
@media (max-width: 768px) {
  .modal-sm,
  .modal-md,
  .modal-lg,
  .modal-xl {
    width: 90vw;
    max-width: 90vw;
  }
  
  .modal-left,
  .modal-right {
    left: 0;
    right: 0;
    top: auto;
    bottom: 0;
    transform: none;
    width: 100vw;
    max-height: 70vh;
    border-radius: 12px 12px 0 0;
  }
  
  .modal-content.has-padding {
    padding: 20px;
  }
  
  .modal-header,
  .modal-footer {
    padding: 16px 20px;
  }
}

/* Print Styles */
@media print {
  .modal-backdrop {
    display: none;
  }
  
  .modal-container {
    position: static;
    box-shadow: none;
    margin: 0 auto;
  }
  
  .close-button,
  .modal-footer {
    display: none;
  }
}
</style>