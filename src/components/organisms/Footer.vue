<template>
  <footer class="footer">
    <!-- Üst bölüm: Newsletter -->
    <div class="footer-top">
      <div class="container">
        <div class="newsletter-section">
          <div class="newsletter-content">
            <h3 class="newsletter-title">📧 Kampanyalardan İlk Sen Haberdar Ol!</h3>
            <p class="newsletter-desc">
              En yeni ürünler, özel indirimler ve sürpriz fırsatlardan haberdar olmak için e-posta bültenimize kaydolun.
            </p>
          </div>
          
          <form @submit.prevent="subscribeNewsletter" class="newsletter-form" novalidate>
            <div class="form-group">
              <input
                v-model="newsletterEmail"
                type="email"
                placeholder="E-posta adresiniz"
                :class="['newsletter-input', { 'error': newsletterError }]"
                :disabled="newsletterLoading || newsletterSuccess"
                required
              />
              <button 
                type="submit" 
                :disabled="!newsletterEmail || newsletterLoading || newsletterSuccess"
                :class="['newsletter-btn', { 'loading': newsletterLoading, 'success': newsletterSuccess }]"
              >
                <span v-if="newsletterLoading" class="btn-content">
                  <span class="btn-spinner"></span>
                </span>
                <span v-else-if="newsletterSuccess" class="btn-content">
                  ✅
                </span>
                <span v-else class="btn-content">
                  Abone Ol
                </span>
              </button>
            </div>
            
            <div v-if="newsletterError" class="error-message">
              {{ newsletterError }}
            </div>
            
            <div v-if="newsletterSuccess" class="success-message">
              ✅ Bültenimize başarıyla abone oldunuz!
            </div>
            
            <div class="newsletter-terms">
              <label class="checkbox-label">
                <input
                  v-model="newsletterTerms"
                  type="checkbox"
                  class="checkbox-input"
                  :disabled="newsletterLoading || newsletterSuccess"
                  required
                />
                <span class="checkbox-custom"></span>
                <span class="checkbox-text">
                  <a href="/privacy" target="_blank" class="terms-link">Gizlilik Politikası</a>'nı 
                  okudum ve kabul ediyorum.
                </span>
              </label>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Orta bölüm: Ana içerik -->
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <!-- Mavi hakkında -->
          <div class="footer-column about-column">
            <div class="footer-logo">Mavi</div>
            <p class="footer-description">
              1991'den beri Türkiye'nin öncü moda markası. Kaliteli ürünler, uygun fiyatlar ve müşteri memnuniyeti odaklı hizmet.
            </p>
            
            <div class="social-links">
              <a 
                href="https://facebook.com/mavi" 
                target="_blank" 
                class="social-link"
                title="Facebook"
              >
                <span class="social-icon">f</span>
              </a>
              <a 
                href="https://instagram.com/mavi" 
                target="_blank" 
                class="social-link"
                title="Instagram"
              >
                <span class="social-icon">📷</span>
              </a>
              <a 
                href="https://twitter.com/mavi" 
                target="_blank" 
                class="social-link"
                title="Twitter"
              >
                <span class="social-icon">𝕏</span>
              </a>
              <a 
                href="https://youtube.com/mavi" 
                target="_blank" 
                class="social-link"
                title="YouTube"
              >
                <span class="social-icon">▶️</span>
              </a>
              <a 
                href="https://linkedin.com/company/mavi" 
                target="_blank" 
                class="social-link"
                title="LinkedIn"
              >
                <span class="social-icon">in</span>
              </a>
            </div>
            
            <!-- App Store & Play Store -->
            <div class="app-download">
              <h4 class="app-title">Mobil Uygulamamızı İndirin</h4>
              <div class="app-buttons">
                <a href="#" class="app-btn app-store">
                  <span class="app-icon">🍎</span>
                  <span class="app-text">
                    <span class="app-label">App Store'dan</span>
                    <span class="app-sub">İndirin</span>
                  </span>
                </a>
                <a href="#" class="app-btn play-store">
                  <span class="app-icon">▶️</span>
                  <span class="app-text">
                    <span class="app-label">Google Play'den</span>
                    <span class="app-sub">İndirin</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <!-- Hızlı bağlantılar -->
          <div class="footer-column">
            <h4 class="column-title">Alışveriş</h4>
            <ul class="footer-links">
              <li>
                <router-link to="/products/women" class="footer-link">
                  Kadın
                </router-link>
              </li>
              <li>
                <router-link to="/products/men" class="footer-link">
                  Erkek
                </router-link>
              </li>
              <li>
                <router-link to="/products/kids" class="footer-link">
                  Çocuk
                </router-link>
              </li>
              <li>
                <router-link to="/outlet" class="footer-link">
                  Outlet
                </router-link>
              </li>
              <li>
                <router-link to="/new-arrivals" class="footer-link">
                  Yeni Gelenler
                </router-link>
              </li>
              <li>
                <router-link to="/campaigns" class="footer-link">
                  Kampanyalar
                </router-link>
              </li>
              <li>
                <router-link to="/collections" class="footer-link">
                  Koleksiyonlar
                </router-link>
              </li>
            </ul>
          </div>

          <!-- Müşteri hizmetleri -->
          <div class="footer-column">
            <h4 class="column-title">Müşteri Hizmetleri</h4>
            <ul class="footer-links">
              <li>
                <router-link to="/help" class="footer-link">
                  Yardım & Destek
                </router-link>
              </li>
              <li>
                <router-link to="/sizing-guide" class="footer-link">
                  Beden Tablosu
                </router-link>
              </li>
              <li>
                <router-link to="/shipping" class="footer-link">
                  Kargo & Teslimat
                </router-link>
              </li>
              <li>
                <router-link to="/returns" class="footer-link">
                  İade & Değişim
                </router-link>
              </li>
              <li>
                <router-link to="/payment-methods" class="footer-link">
                  Ödeme Yöntemleri
                </router-link>
              </li>
              <li>
                <router-link to="/faq" class="footer-link">
                  Sıkça Sorulan Sorular
                </router-link>
              </li>
              <li>
                <router-link to="/contact" class="footer-link">
                  İletişim
                </router-link>
              </li>
            </ul>
            
            <!-- Canlı destek -->
            <div class="live-support">
              <div class="support-status">
                <span class="status-dot online"></span>
                <span class="status-text">Çevrimiçi Destek</span>
              </div>
              <button @click="openLiveChat" class="chat-btn">
                💬 Canlı Sohbet
              </button>
              <div class="support-hours">
                <span class="hours-icon">🕒</span>
                <span class="hours-text">Pzt-Cmt: 09:00-18:00</span>
              </div>
            </div>
          </div>

          <!-- Kurumsal -->
          <div class="footer-column">
            <h4 class="column-title">Kurumsal</h4>
            <ul class="footer-links">
              <li>
                <router-link to="/about" class="footer-link">
                  Mavi Hakkında
                </router-link>
              </li>
              <li>
                <router-link to="/careers" class="footer-link">
                  Kariyer
                </router-link>
              </li>
              <li>
                <router-link to="/stores" class="footer-link">
                  Mağazalarımız
                </router-link>
              </li>
              <li>
                <router-link to="/wholesale" class="footer-link">
                  Toptan Satış
                </router-link>
              </li>
              <li>
                <router-link to="/sustainability" class="footer-link">
                  Sürdürülebilirlik
                </router-link>
              </li>
              <li>
                <router-link to="/press" class="footer-link">
                  Basın
                </router-link>
              </li>
              <li>
                <router-link to="/legal" class="footer-link">
                  Yasal Bilgiler
                </router-link>
              </li>
            </ul>
            
            <!-- Güvenlik sertifikaları -->
            <div class="security-badges">
              <div class="badge" title="SSL Sertifikalı">
                🔒 SSL
              </div>
              <div class="badge" title="3D Secure">
                🛡️ 3D Secure
              </div>
              <div class="badge" title="KVKK Uyumlu">
                📄 KVKK
              </div>
            </div>
          </div>

          <!-- İletişim bilgileri -->
          <div class="footer-column contact-column">
            <h4 class="column-title">İletişim</h4>
            <div class="contact-info">
              <div class="contact-item">
                <span class="contact-icon">📍</span>
                <div class="contact-details">
                  <strong>Adres</strong>
                  <p>Mavi Plaza, Maslak Mah. <br>No: 123, 34485 Sarıyer/İstanbul</p>
                </div>
              </div>
              
              <div class="contact-item">
                <span class="contact-icon">📞</span>
                <div class="contact-details">
                  <strong>Telefon</strong>
                  <p>
                    <a href="tel:+902122345678" class="contact-link">0 (212) 234 56 78</a>
                    <small>(Hafta içi 09:00-18:00)</small>
                  </p>
                </div>
              </div>
              
              <div class="contact-item">
                <span class="contact-icon">✉️</span>
                <div class="contact-details">
                  <strong>E-posta</strong>
                  <p>
                    <a href="mailto:destek@mavi.com" class="contact-link">destek@mavi.com</a>
                    <small>(24 saat içinde yanıtlanır)</small>
                  </p>
                </div>
              </div>
            </div>
            
            <!-- Harita -->
            <div class="map-container">
              <button @click="openMap" class="map-btn">
                <span class="map-icon">🗺️</span>
                <span class="map-text">Konumumuzu Görün</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Alt bölüm: Copyright -->
    <div class="footer-bottom">
      <div class="container">
        <div class="bottom-content">
          <!-- Ödeme yöntemleri -->
          <div class="payment-methods">
            <div class="payment-title">Güvenli Ödeme Yöntemleri:</div>
            <div class="payment-icons">
              <span class="payment-icon" title="Visa">💳</span>
              <span class="payment-icon" title="Mastercard">💳</span>
              <span class="payment-icon" title="American Express">💳</span>
              <span class="payment-icon" title="Troy">💳</span>
              <span class="payment-icon" title="PayPal">💰</span>
              <span class="payment-icon" title="Apple Pay">🍎</span>
              <span class="payment-icon" title="Google Pay">G</span>
              <span class="payment-icon" title="Havale/EFT">🏦</span>
            </div>
          </div>
          
          <!-- Kargo firmaları -->
          <div class="shipping-partners">
            <div class="shipping-title">Kargo Firmaları:</div>
            <div class="shipping-icons">
              <span class="shipping-icon" title="Yurtiçi Kargo">🚚</span>
              <span class="shipping-icon" title="Aras Kargo">🚚</span>
              <span class="shipping-icon" title="MNG Kargo">🚚</span>
              <span class="shipping-icon" title="Ptt Kargo">📮</span>
              <span class="shipping-icon" title="Sürat Kargo">⚡</span>
            </div>
          </div>
          
          <!-- Copyright -->
          <div class="copyright">
            <p>
              © 2024 Mavi Ticaret A.Ş. Tüm hakları saklıdır.
              <router-link to="/privacy" class="copyright-link">Gizlilik Politikası</router-link> •
              <router-link to="/terms" class="copyright-link">Kullanım Koşulları</router-link> •
              <router-link to="/cookies" class="copyright-link">Çerez Politikası</router-link>
            </p>
            <p class="copyright-note">
              Bu site Mavi'nin resmi online satış sitesidir. Sitede sunulan tüm ürünler orijinal ve garantilidir.
            </p>
          </div>
          
          <!-- Dil & Para birimi -->
          <div class="locale-selector">
            <select v-model="selectedLanguage" @change="changeLanguage" class="locale-select">
              <option value="tr">🇹🇷 Türkçe</option>
              <option value="en">🇺🇸 English</option>
              <option value="de">🇩🇪 Deutsch</option>
              <option value="fr">🇫🇷 Français</option>
              <option value="ar">🇦🇪 العربية</option>
            </select>
            
            <select v-model="selectedCurrency" @change="changeCurrency" class="locale-select">
              <option value="TRY">₺ TL</option>
              <option value="USD">$ USD</option>
              <option value="EUR">€ EUR</option>
              <option value="GBP">£ GBP</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import { defineComponent } from 'vue'
import { mapState, mapActions } from 'pinia'
import { useUserStore } from '@/stores/userStore'
import { useNewsletterStore } from '@/stores/newsletterStore'
import { db } from '@/firebase/config'
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore'

export default defineComponent({
  name: 'FooterComponent',
  
  data() {
    return {
      // Newsletter
      newsletterEmail: '',
      newsletterTerms: false,
      newsletterLoading: false,
      newsletterError: '',
      newsletterSuccess: false,
      
      // Locale
      selectedLanguage: 'tr',
      selectedCurrency: 'TRY',
      
      // Live chat
      isChatOpen: false,
      chatMessages: [],
      newMessage: '',
      
      // Firebase
      unsubscribeNewsletter: null
    }
  },
  
  computed: {
    // Pinia store'dan kullanıcı bilgilerini al
    ...mapState(useUserStore, ['currentUser']),
    ...mapState(useNewsletterStore, ['subscribersCount', 'lastNewsletter']),
    
    // Newsletter için kullanıcı email'i
    userEmail() {
      return this.currentUser?.email || this.newsletterEmail
    },
    
    // Newsletter form validation
    isNewsletterValid() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(this.newsletterEmail) && this.newsletterTerms
    }
  },
  
  methods: {
    // Pinia actions
    ...mapActions(useNewsletterStore, ['subscribeToNewsletter', 'getSubscribersCount']),
    
    // Newsletter aboneliği
    async subscribeNewsletter() {
      if (!this.isNewsletterValid) {
        this.newsletterError = 'Lütfen geçerli bir e-posta adresi girin ve koşulları kabul edin.'
        return
      }
      
      this.newsletterLoading = true
      this.newsletterError = ''
      this.newsletterSuccess = false
      
      try {
        // Firestore'da newsletter subscribers koleksiyonuna kaydet
        const subscriberData = {
          email: this.newsletterEmail.toLowerCase(),
          subscribedAt: serverTimestamp(),
          status: 'active',
          source: 'website_footer',
          userAgent: navigator.userAgent,
          ipAddress: '', // Backend'de alınacak
          preferences: {
            promotions: true,
            newProducts: true,
            specialOffers: true,
            weeklyDigest: true
          },
          metadata: {
            userLoggedIn: !!this.currentUser,
            userId: this.currentUser?.id || null,
            language: this.selectedLanguage,
            currency: this.selectedCurrency
          }
        }
        
        // Email'i ID olarak kullan (unique)
        const subscriberId = this.newsletterEmail.toLowerCase().replace(/[^a-z0-9]/g, '_')
        const subscriberRef = doc(db, 'newsletter_subscribers', subscriberId)
        
        // Önce kontrol et, zaten kayıtlı mı?
        const existingSubscriber = await getDoc(subscriberRef)
        
        if (existingSubscriber.exists()) {
          this.newsletterError = 'Bu e-posta adresi zaten bültenimize kayıtlı.'
          return
        }
        
        // Firestore'a kaydet
        await setDoc(subscriberRef, subscriberData)
        
        // Pinia store'u güncelle
        await this.subscribeToNewsletter({
          email: this.newsletterEmail,
          data: subscriberData
        })
        
        // Başarı mesajı
        this.newsletterSuccess = true
        
        // 5 saniye sonra formu sıfırla
        setTimeout(() => {
          this.resetNewsletterForm()
        }, 5000)
        
        // Abone sayısını güncelle
        await this.getSubscribersCount()
        
        // Firebase Analytics event (varsayımsal)
        this.trackNewsletterSubscription()
        
      } catch (error) {
        console.error('Newsletter subscription error:', error)
        this.newsletterError = 'Abonelik işlemi sırasında bir hata oluştu. Lütfen tekrar deneyin.'
      } finally {
        this.newsletterLoading = false
      }
    },
    
    // Newsletter form reset
    resetNewsletterForm() {
      this.newsletterEmail = ''
      this.newsletterTerms = false
      this.newsletterSuccess = false
      this.newsletterError = ''
    },
    
    // Newsletter tracking (analytics)
    trackNewsletterSubscription() {
      // Burada Google Analytics veya Firebase Analytics event'i gönderilebilir
      console.log('Newsletter subscription tracked:', this.newsletterEmail)
      
      // Örnek event
      if (window.gtag) {
        window.gtag('event', 'newsletter_subscription', {
          'event_category': 'engagement',
          'event_label': 'footer_newsletter',
          'value': 1
        })
      }
    },
    
    // Canlı sohbet
    openLiveChat() {
      if (!this.currentUser) {
        // Giriş yapmamış kullanıcı için login sayfasına yönlendir
        this.$router.push('/login?redirect=' + encodeURIComponent(this.$route.path))
        return
      }
      
      this.isChatOpen = true
      console.log('Live chat opened for user:', this.currentUser.email)
      
      // Burada gerçek bir chat servisi entegrasyonu yapılabilir
      // Örnek: Firebase Realtime Database veya bir chat servisi
      this.showNotification('Canlı sohbet başlatıldı. Bir temsilcimiz sizinle yakında iletişime geçecek.')
    },
    
    // Harita aç
    openMap() {
      const address = encodeURIComponent('Mavi Plaza, Maslak Mah. No: 123, 34485 Sarıyer/İstanbul')
      const mapUrl = `https://www.google.com/maps/search/?api=1&query=${address}`
      window.open(mapUrl, '_blank')
    },
    
    // Dil değiştirme
    async changeLanguage() {
      try {
        // Kullanıcı oturumu varsa, tercihini Firestore'a kaydet
        if (this.currentUser) {
          const userRef = doc(db, 'users', this.currentUser.id)
          await setDoc(userRef, {
            preferences: {
              language: this.selectedLanguage,
              updatedAt: serverTimestamp()
            }
          }, { merge: true })
        }
        
        // Uygulama dilini değiştir
        this.$i18n.locale = this.selectedLanguage
        
        // LocalStorage'a kaydet
        localStorage.setItem('preferred_language', this.selectedLanguage)
        
        this.showNotification(`Dil ${this.getLanguageName(this.selectedLanguage)} olarak değiştirildi.`)
        
      } catch (error) {
        console.error('Language change error:', error)
        this.showNotification('Dil değiştirilirken bir hata oluştu.', 'error')
      }
    },
    
    // Para birimi değiştirme
    async changeCurrency() {
      try {
        // Kullanıcı oturumu varsa, tercihini Firestore'a kaydet
        if (this.currentUser) {
          const userRef = doc(db, 'users', this.currentUser.id)
          await setDoc(userRef, {
            preferences: {
              currency: this.selectedCurrency,
              updatedAt: serverTimestamp()
            }
          }, { merge: true })
        }
        
        // Pinia store'da currency'yi güncelle
        // Bu örnekte basit bir event emit ediyoruz
        this.$emit('currency-changed', this.selectedCurrency)
        
        // LocalStorage'a kaydet
        localStorage.setItem('preferred_currency', this.selectedCurrency)
        
        this.showNotification(`Para birimi ${this.selectedCurrency} olarak değiştirildi.`)
        
      } catch (error) {
        console.error('Currency change error:', error)
        this.showNotification('Para birimi değiştirilirken bir hata oluştu.', 'error')
      }
    },
    
    // Dil adını getir
    getLanguageName(code) {
      const languages = {
        tr: 'Türkçe',
        en: 'İngilizce',
        de: 'Almanca',
        fr: 'Fransızca',
        ar: 'Arapça'
      }
      return languages[code] || code
    },
    
    // Notification göster
    showNotification(message, type = 'success') {
      // Burada bir notification component'i kullanılabilir
      console.log(`Notification (${type}):`, message)
      
      // Basit bir alert (gerçek uygulamada toast notification kullan)
      if (type === 'error') {
        alert('Hata: ' + message)
      } else {
        alert(message)
      }
    },
    
    // Sayfa yüklendiğinde tercihleri yükle
    loadPreferences() {
      // Dil tercihi
      const savedLanguage = localStorage.getItem('preferred_language')
      if (savedLanguage) {
        this.selectedLanguage = savedLanguage
      }
      
      // Para birimi tercihi
      const savedCurrency = localStorage.getItem('preferred_currency')
      if (savedCurrency) {
        this.selectedCurrency = savedCurrency
      }
      
      // Kullanıcı oturumu varsa, email'i newsletter formuna doldur
      if (this.currentUser?.email) {
        this.newsletterEmail = this.currentUser.email
      }
    },
    
    // Firestore'dan real-time updates
    setupRealtimeUpdates() {
      // Newsletter istatistiklerini dinle
      // Bu örnek basit, gerçek uygulamada onSnapshot kullanılır
      console.log('Setting up real-time updates for footer')
    }
  },
  
  async mounted() {
    // Tercihleri yükle
    this.loadPreferences()
    
    // Real-time updates kur
    this.setupRealtimeUpdates()
    
    // Abone sayısını getir
    try {
      await this.getSubscribersCount()
    } catch (error) {
      console.error('Failed to get subscribers count:', error)
    }
  },
  
  watch: {
    // Kullanıcı değiştiğinde newsletter formunu güncelle
    currentUser(newUser) {
      if (newUser?.email) {
        this.newsletterEmail = newUser.email
      }
    }
  },
  
  beforeUnmount() {
    // Cleanup
    if (this.unsubscribeNewsletter) {
      this.unsubscribeNewsletter()
    }
  }
})
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: #ecf0f1;
  margin-top: auto;
}

/* Üst bölüm: Newsletter */
.footer-top {
  background: rgba(255, 255, 255, 0.05);
  padding: 40px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

.newsletter-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
}

@media (max-width: 1024px) {
  .newsletter-section {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}

.newsletter-content {
  padding-right: 20px;
}

.newsletter-title {
  font-size: 24px;
  margin-bottom: 15px;
  color: white;
}

.newsletter-desc {
  color: #bdc3c7;
  line-height: 1.6;
  font-size: 16px;
}

.newsletter-form {
  background: rgba(255, 255, 255, 0.1);
  padding: 25px;
  border-radius: 15px;
  backdrop-filter: blur(10px);
}

.form-group {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

@media (max-width: 480px) {
  .form-group {
    flex-direction: column;
  }
}

.newsletter-input {
  flex: 1;
  padding: 15px 20px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 16px;
  transition: all 0.3s;
}

.newsletter-input:focus {
  outline: none;
  border-color: #3498db;
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.3);
}

.newsletter-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.newsletter-input.error {
  border-color: #e74c3c;
}

.newsletter-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.newsletter-btn {
  padding: 0 30px;
  background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  min-width: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.newsletter-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
}

.newsletter-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.newsletter-btn.loading {
  opacity: 0.8;
}

.newsletter-btn.success {
  background: #27ae60;
}

.btn-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-message {
  color: #e74c3c;
  font-size: 14px;
  margin-top: 5px;
  text-align: center;
}

.success-message {
  color: #2ecc71;
  font-size: 14px;
  margin-top: 5px;
  text-align: center;
  font-weight: 500;
}

.newsletter-terms {
  margin-top: 15px;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  cursor: pointer;
  user-select: none;
}

.checkbox-input {
  display: none;
}

.checkbox-custom {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  margin-right: 10px;
  margin-top: 2px;
  position: relative;
  transition: all 0.3s;
  flex-shrink: 0;
}

.checkbox-input:checked + .checkbox-custom {
  background: #3498db;
  border-color: #3498db;
}

.checkbox-input:checked + .checkbox-custom::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 12px;
}

.checkbox-text {
  color: #bdc3c7;
  font-size: 13px;
  line-height: 1.5;
}

.terms-link {
  color: #3498db;
  text-decoration: none;
}

.terms-link:hover {
  text-decoration: underline;
}

/* Orta bölüm: Ana içerik */
.footer-main {
  padding: 60px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 40px;
}

@media (max-width: 1200px) {
  .footer-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}

.footer-column {
  display: flex;
  flex-direction: column;
}

.about-column {
  grid-column: span 1;
}

.footer-logo {
  font-size: 32px;
  font-weight: bold;
  color: #3498db;
  margin-bottom: 15px;
}

.footer-description {
  color: #bdc3c7;
  line-height: 1.6;
  margin-bottom: 25px;
  font-size: 14px;
}

.social-links {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
}

.social-link {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.3s;
}

.social-link:hover {
  background: #3498db;
  transform: translateY(-3px);
}

.social-icon {
  font-size: 18px;
  color: white;
}

.app-download {
  margin-top: auto;
}

.app-title {
  font-size: 14px;
  color: #bdc3c7;
  margin-bottom: 15px;
  font-weight: 500;
}

.app-buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.app-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.3s;
}

.app-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateX(5px);
}

.app-icon {
  font-size: 24px;
}

.app-text {
  display: flex;
  flex-direction: column;
}

.app-label {
  font-size: 12px;
  color: #bdc3c7;
}

.app-sub {
  font-size: 14px;
  font-weight: 600;
  color: white;
}

.column-title {
  font-size: 18px;
  color: white;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid rgba(52, 152, 219, 0.3);
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0 0 25px 0;
}

.footer-links li {
  margin-bottom: 12px;
}

.footer-link {
  color: #bdc3c7;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.footer-link:hover {
  color: #3498db;
  transform: translateX(5px);
}

.footer-link::before {
  content: '→';
  opacity: 0;
  transition: opacity 0.3s;
}

.footer-link:hover::before {
  opacity: 1;
}

/* Canlı destek */
.live-support {
  background: rgba(52, 152, 219, 0.1);
  padding: 20px;
  border-radius: 10px;
  margin-top: 20px;
}

.support-status {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.status-dot.online {
  background: #2ecc71;
  box-shadow: 0 0 10px rgba(46, 204, 113, 0.5);
}

.status-text {
  font-size: 14px;
  color: #2ecc71;
  font-weight: 500;
}

.chat-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 15px;
}

.chat-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(46, 204, 113, 0.4);
}

.support-hours {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #bdc3c7;
}

.hours-icon {
  font-size: 16px;
}

/* Güvenlik sertifikaları */
.security-badges {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.badge {
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  cursor: help;
  transition: all 0.3s;
}

.badge:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

/* İletişim bilgileri */
.contact-column {
  grid-column: span 1;
}

.contact-info {
  margin-bottom: 25px;
}

.contact-item {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  align-items: flex-start;
}

.contact-item:last-child {
  margin-bottom: 0;
}

.contact-icon {
  font-size: 20px;
  color: #3498db;
  flex-shrink: 0;
}

.contact-details {
  flex: 1;
}

.contact-details strong {
  display: block;
  color: white;
  margin-bottom: 5px;
  font-size: 14px;
}

.contact-details p {
  margin: 0;
  color: #bdc3c7;
  font-size: 13px;
  line-height: 1.5;
}

.contact-link {
  color: #3498db;
  text-decoration: none;
  display: block;
}

.contact-link:hover {
  text-decoration: underline;
}

.contact-details small {
  display: block;
  color: #95a5a6;
  font-size: 11px;
  margin-top: 3px;
}

.map-container {
  margin-top: 20px;
}

.map-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  width: 100%;
}

.map-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.map-icon {
  font-size: 18px;
}

/* Alt bölüm: Copyright */
.footer-bottom {
  padding: 30px 0;
  background: rgba(0, 0, 0, 0.2);
}

.bottom-content {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.payment-methods, .shipping-partners {
  text-align: center;
}

.payment-title, .shipping-title {
  font-size: 14px;
  color: #bdc3c7;
  margin-bottom: 15px;
  font-weight: 500;
}

.payment-icons, .shipping-icons {
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

.payment-icon, .shipping-icon {
  font-size: 24px;
  opacity: 0.8;
  transition: all 0.3s;
  cursor: help;
}

.payment-icon:hover, .shipping-icon:hover {
  opacity: 1;
  transform: translateY(-3px);
}

.copyright {
  text-align: center;
  color: #95a5a6;
  font-size: 13px;
  line-height: 1.6;
}

.copyright p {
  margin: 5px 0;
}

.copyright-link {
  color: #3498db;
  text-decoration: none;
  margin: 0 5px;
}

.copyright-link:hover {
  text-decoration: underline;
}

.copyright-note {
  font-size: 12px;
  color: #7f8c8d;
  margin-top: 10px;
  font-style: italic;
}

.locale-selector {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 15px;
}

.locale-select {
  padding: 8px 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.locale-select:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.3);
}

.locale-select option {
  background: #2c3e50;
  color: white;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .footer-top, .footer-main, .footer-bottom {
    padding: 30px 0;
  }
  
  .newsletter-title {
    font-size: 20px;
  }
  
  .column-title {
    font-size: 16px;
  }
  
  .locale-selector {
    flex-direction: column;
    align-items: center;
  }
  
  .locale-select {
    width: 200px;
  }
}

@media (max-width: 480px) {
  .footer-grid {
    gap: 30px;
  }
  
  .newsletter-form {
    padding: 20px;
  }
  
  .contact-item {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
  
  .contact-icon {
    margin: 0 auto;
  }
}
</style>