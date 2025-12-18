<template>
  <div class="signup-page">
    <div class="signup-container">
      <!-- Geri dön butonu -->
      <router-link to="/login" class="back-link">
        ← Giriş Sayfasına Dön
      </router-link>

      <!-- Logo ve başlık -->
      <div class="signup-header">
        <div class="logo">Mavi</div>
        <h1 class="title">Mavi Ailesine Katılın</h1>
        <p class="subtitle">Hesabınızı oluşturun ve avantajlardan yararlanın</p>
      </div>

      <!-- Kayıt adımları -->
      <div class="signup-steps">
        <div class="step" :class="{ active: currentStep === 1, completed: currentStep > 1 }">
          <div class="step-number">1</div>
          <div class="step-info">
            <div class="step-title">Hesap Bilgileri</div>
            <div class="step-desc">Temel bilgilerinizi girin</div>
          </div>
        </div>
        
        <div class="step" :class="{ active: currentStep === 2, completed: currentStep > 2 }">
          <div class="step-number">2</div>
          <div class="step-info">
            <div class="step-title">Kişisel Bilgiler</div>
            <div class="step-desc">Size özel detaylar</div>
          </div>
        </div>
        
        <div class="step" :class="{ active: currentStep === 3, completed: currentStep > 3 }">
          <div class="step-number">3</div>
          <div class="step-info">
            <div class="step-title">Onaylama</div>
            <div class="step-desc">Hesabınızı etkinleştirin</div>
          </div>
        </div>
      </div>

      <!-- Hata mesajları -->
      <div v-if="error" class="error-alert">
        <div class="error-icon">⚠️</div>
        <div class="error-content">
          <strong>Kayıt Hatası</strong>
          <p>{{ error }}</p>
        </div>
        <button @click="error = ''" class="error-close">×</button>
      </div>

      <!-- Başarı mesajı -->
      <div v-if="success" class="success-alert">
        <div class="success-icon">🎉</div>
        <div class="success-content">
          <strong>Başarılı!</strong>
          <p>{{ success }}</p>
        </div>
      </div>

      <!-- Kayıt formu -->
      <form @submit.prevent="handleSignup" class="signup-form" novalidate>
        <!-- Adım 1: Hesap Bilgileri -->
        <div v-show="currentStep === 1" class="form-step">
          <h3 class="step-title">📝 Hesap Bilgileriniz</h3>
          
          <!-- E-posta -->
          <div class="form-group">
            <label for="email" class="form-label">
              E-posta Adresi
              <span class="required">*</span>
            </label>
            <input
              v-model="form.email"
              type="email"
              id="email"
              placeholder="ornek@email.com"
              :class="['form-input', { 'error': errors.email, 'valid': emailValid }]"
              @blur="validateEmail"
              @input="checkEmailAvailability"
              autocomplete="email"
              required
            />
            <div class="input-feedback">
              <div v-if="errors.email" class="error-message">
                {{ errors.email }}
              </div>
              <div v-if="emailChecking" class="checking-message">
                <span class="checking-spinner"></span> E-posta kontrol ediliyor...
              </div>
              <div v-if="emailAvailable && !errors.email" class="success-message">
                ✅ Bu e-posta kullanılabilir
              </div>
              <div v-if="emailExists" class="error-message">
                ❌ Bu e-posta ile zaten kayıtlı bir hesap var
              </div>
            </div>
          </div>

          <!-- Şifre -->
          <div class="form-group">
            <label for="password" class="form-label">
              Şifre
              <span class="required">*</span>
            </label>
            <div class="password-input-wrapper">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                id="password"
                placeholder="En az 8 karakter"
                :class="['form-input', { 'error': errors.password, 'valid': passwordValid }]"
                @blur="validatePassword"
                @input="checkPasswordStrength"
                autocomplete="new-password"
                required
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="password-toggle"
                :title="showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'"
              >
                {{ showPassword ? '👁️' : '👁️‍🗨️' }}
              </button>
            </div>
            
            <!-- Şifre güç göstergesi -->
            <div v-if="form.password" class="password-strength">
              <div class="strength-label">Şifre Gücü:</div>
              <div class="strength-meter">
                <div 
                  class="strength-bar" 
                  :class="passwordStrengthClass"
                  :style="{ width: passwordStrength + '%' }"
                ></div>
              </div>
              <div class="strength-text">{{ passwordStrengthText }}</div>
            </div>
            
            <!-- Şifre kuralları -->
            <div class="password-rules">
              <div class="rule" :class="{ satisfied: hasMinLength }">
                <span class="rule-icon">{{ hasMinLength ? '✓' : '○' }}</span>
                <span class="rule-text">En az 8 karakter</span>
              </div>
              <div class="rule" :class="{ satisfied: hasUppercase }">
                <span class="rule-icon">{{ hasUppercase ? '✓' : '○' }}</span>
                <span class="rule-text">Büyük harf içermeli</span>
              </div>
              <div class="rule" :class="{ satisfied: hasLowercase }">
                <span class="rule-icon">{{ hasLowercase ? '✓' : '○' }}</span>
                <span class="rule-text">Küçük harf içermeli</span>
              </div>
              <div class="rule" :class="{ satisfied: hasNumber }">
                <span class="rule-icon">{{ hasNumber ? '✓' : '○' }}</span>
                <span class="rule-text">Sayı içermeli</span>
              </div>
              <div class="rule" :class="{ satisfied: hasSpecialChar }">
                <span class="rule-icon">{{ hasSpecialChar ? '✓' : '○' }}</span>
                <span class="rule-text">Özel karakter içermeli</span>
              </div>
            </div>
            
            <div v-if="errors.password" class="error-message">
              {{ errors.password }}
            </div>
          </div>

          <!-- Şifre tekrar -->
          <div class="form-group">
            <label for="confirmPassword" class="form-label">
              Şifre Tekrar
              <span class="required">*</span>
            </label>
            <input
              v-model="form.confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              id="confirmPassword"
              placeholder="Şifrenizi tekrar girin"
              :class="['form-input', { 'error': errors.confirmPassword, 'valid': confirmPasswordValid }]"
              @blur="validateConfirmPassword"
              autocomplete="new-password"
              required
            />
            <div v-if="errors.confirmPassword" class="error-message">
              {{ errors.confirmPassword }}
            </div>
            <div v-if="confirmPasswordValid" class="success-message">
              ✅ Şifreler eşleşiyor
            </div>
          </div>

          <!-- Adım ilerleme butonları -->
          <div class="step-actions">
            <button
              type="button"
              @click="nextStep"
              :disabled="!isStep1Valid || loading"
              class="next-btn"
            >
              Sonraki Adım →
            </button>
          </div>
        </div>

        <!-- Adım 2: Kişisel Bilgiler -->
        <div v-show="currentStep === 2" class="form-step">
          <h3 class="step-title">👤 Kişisel Bilgileriniz</h3>
          
          <!-- Ad Soyad -->
          <div class="form-row">
            <div class="form-group">
              <label for="firstName" class="form-label">
                Adınız
                <span class="required">*</span>
              </label>
              <input
                v-model="form.firstName"
                type="text"
                id="firstName"
                placeholder="Ahmet"
                :class="['form-input', { 'error': errors.firstName }]"
                @blur="validateField('firstName')"
                required
              />
              <div v-if="errors.firstName" class="error-message">
                {{ errors.firstName }}
              </div>
            </div>
            
            <div class="form-group">
              <label for="lastName" class="form-label">
                Soyadınız
                <span class="required">*</span>
              </label>
              <input
                v-model="form.lastName"
                type="text"
                id="lastName"
                placeholder="Yılmaz"
                :class="['form-input', { 'error': errors.lastName }]"
                @blur="validateField('lastName')"
                required
              />
              <div v-if="errors.lastName" class="error-message">
                {{ errors.lastName }}
              </div>
            </div>
          </div>

          <!-- Telefon -->
          <div class="form-group">
            <label for="phone" class="form-label">
              Telefon Numarası
              <span class="required">*</span>
            </label>
            <input
              v-model="form.phone"
              type="tel"
              id="phone"
              placeholder="5XX XXX XX XX"
              :class="['form-input', { 'error': errors.phone }]"
              @blur="validateField('phone')"
              @input="formatPhoneNumber"
              required
            />
            <div v-if="errors.phone" class="error-message">
              {{ errors.phone }}
            </div>
          </div>

          <!-- Doğum Tarihi -->
          <div class="form-group">
            <label for="birthDate" class="form-label">
              Doğum Tarihi
            </label>
            <input
              v-model="form.birthDate"
              type="date"
              id="birthDate"
              :class="['form-input', { 'error': errors.birthDate }]"
              @blur="validateField('birthDate')"
            />
            <div v-if="errors.birthDate" class="error-message">
              {{ errors.birthDate }}
            </div>
          </div>

          <!-- Cinsiyet -->
          <div class="form-group">
            <label class="form-label">Cinsiyet</label>
            <div class="gender-options">
              <label class="gender-option">
                <input
                  v-model="form.gender"
                  type="radio"
                  value="male"
                  class="gender-input"
                />
                <span class="gender-label">Erkek</span>
              </label>
              <label class="gender-option">
                <input
                  v-model="form.gender"
                  type="radio"
                  value="female"
                  class="gender-input"
                />
                <span class="gender-label">Kadın</span>
              </label>
              <label class="gender-option">
                <input
                  v-model="form.gender"
                  type="radio"
                  value="other"
                  class="gender-input"
                />
                <span class="gender-label">Diğer</span>
              </label>
              <label class="gender-option">
                <input
                  v-model="form.gender"
                  type="radio"
                  value="prefer_not_to_say"
                  class="gender-input"
                />
                <span class="gender-label">Belirtmek İstemiyorum</span>
              </label>
            </div>
          </div>

          <!-- Bülten aboneliği -->
          <div class="form-group">
            <label class="checkbox-label">
              <input
                v-model="form.newsletter"
                type="checkbox"
                class="checkbox-input"
              />
              <span class="checkbox-custom"></span>
              <span class="checkbox-text">
                Mavi kampanyaları ve yenilikleri hakkında e-posta almak istiyorum.
                <small>(İstediğiniz zaman abonelikten çıkabilirsiniz)</small>
              </span>
            </label>
          </div>

          <!-- Adım ilerleme butonları -->
          <div class="step-actions">
            <button
              type="button"
              @click="prevStep"
              :disabled="loading"
              class="prev-btn"
            >
              ← Önceki Adım
            </button>
            <button
              type="button"
              @click="nextStep"
              :disabled="!isStep2Valid || loading"
              class="next-btn"
            >
              Sonraki Adım →
            </button>
          </div>
        </div>

        <!-- Adım 3: Onaylama -->
        <div v-show="currentStep === 3" class="form-step">
          <h3 class="step-title">✅ Hesabınızı Oluşturun</h3>
          
          <!-- Özet bilgiler -->
          <div class="summary-card">
            <h4 class="summary-title">Kayıt Özeti</h4>
            
            <div class="summary-section">
              <h5>Hesap Bilgileri</h5>
              <div class="summary-item">
                <span class="summary-label">E-posta:</span>
                <span class="summary-value">{{ form.email }}</span>
              </div>
            </div>
            
            <div class="summary-section">
              <h5>Kişisel Bilgiler</h5>
              <div class="summary-item">
                <span class="summary-label">Ad Soyad:</span>
                <span class="summary-value">{{ form.firstName }} {{ form.lastName }}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">Telefon:</span>
                <span class="summary-value">{{ form.phone || 'Belirtilmemiş' }}</span>
              </div>
              <div v-if="form.birthDate" class="summary-item">
                <span class="summary-label">Doğum Tarihi:</span>
                <span class="summary-value">{{ formatDate(form.birthDate) }}</span>
              </div>
            </div>
            
            <div class="summary-section">
              <h5>Tercihler</h5>
              <div class="summary-item">
                <span class="summary-label">Bülten Aboneliği:</span>
                <span class="summary-value">{{ form.newsletter ? 'Evet' : 'Hayır' }}</span>
              </div>
            </div>
          </div>

          <!-- Kullanım koşulları -->
          <div class="terms-agreement">
            <label class="checkbox-label">
              <input
                v-model="form.agreeTerms"
                type="checkbox"
                class="checkbox-input"
                required
              />
              <span class="checkbox-custom"></span>
              <span class="checkbox-text">
                <a href="/terms" target="_blank" class="terms-link">Kullanım Koşulları</a> 
                ve 
                <a href="/privacy" target="_blank" class="terms-link">Gizlilik Politikası</a>'nı 
                okudum ve kabul ediyorum.
                <span class="required">*</span>
              </span>
            </label>
            <div v-if="errors.agreeTerms" class="error-message">
              {{ errors.agreeTerms }}
            </div>
          </div>

          <!-- Son adım butonları -->
          <div class="step-actions final-actions">
            <button
              type="button"
              @click="prevStep"
              :disabled="loading"
              class="prev-btn"
            >
              ← Bilgileri Düzenle
            </button>
            <button
              type="submit"
              :disabled="!isStep3Valid || loading"
              :class="['submit-btn', { 'loading': loading }]"
            >
              <span v-if="loading" class="btn-content">
                <span class="btn-spinner"></span>
                Hesap Oluşturuluyor...
              </span>
              <span v-else class="btn-content">
                🎉 Hesabımı Oluştur
              </span>
            </button>
          </div>
        </div>
      </form>

      <!-- Sosyal medya ile kayıt -->
      <div class="social-signup">
        <p class="social-divider">veya hızlı kayıt</p>
        <div class="social-buttons">
          <button
            type="button"
            @click="signupWithGoogle"
            :disabled="loading"
            class="social-btn google"
          >
            <span class="social-icon">G</span>
            Google ile Kayıt Ol
          </button>
          <button
            type="button"
            @click="signupWithFacebook"
            :disabled="loading"
            class="social-btn facebook"
          >
            <span class="social-icon">f</span>
            Facebook ile Kayıt Ol
          </button>
        </div>
      </div>

      <!-- Zaten hesabınız var -->
      <div class="login-link">
        Zaten hesabınız var mı?
        <router-link to="/login" class="login-text">
          Giriş Yapın
        </router-link>
      </div>
    </div>

    <!-- Yan panel (avantajlar) -->
    <div class="signup-sidebar">
      <div class="sidebar-content">
        <h2 class="sidebar-title">Mavi Üyesi Olmanın Avantajları</h2>
        
        <div class="benefits-grid">
          <div class="benefit-card">
            <div class="benefit-icon">🎁</div>
            <h3>Hoş Geldin Hediyesi</h3>
            <p>İlk alışverişinizde %20 indirim</p>
          </div>
          
          <div class="benefit-card">
            <div class="benefit-icon">🚚</div>
            <h3>Ücretsiz Kargo</h3>
            <p>200 TL ve üzeri tüm alışverişlerde</p>
          </div>
          
          <div class="benefit-card">
            <div class="benefit-icon">⭐</div>
            <h3>Özel Fırsatlar</h3>
            <p>Üyelere özel indirim ve kampanyalar</p>
          </div>
          
          <div class="benefit-card">
            <div class="benefit-icon">📦</div>
            <h3>Hızlı Teslimat</h3>
            <p>Aynı gün kargo fırsatı</p>
          </div>
          
          <div class="benefit-card">
            <div class="benefit-icon">💝</div>
            <h3>Doğum Günü Hediyesi</h3>
            <p>Özel doğum günü indiriminiz</p>
          </div>
          
          <div class="benefit-card">
            <div class="benefit-icon">🔄</div>
            <h3>Kolay İade</h3>
            <p>30 gün içinde ücretsiz iade</p>
          </div>
        </div>

        <!-- İstatistikler -->
        <div class="stats-section">
          <h3>Mavi Ailesi</h3>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-number">2M+</div>
              <div class="stat-label">Mutlu Üye</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">99%</div>
              <div class="stat-label">Memnuniyet Oranı</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">24/7</div>
              <div class="stat-label">Müşteri Desteği</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'
import { mapActions } from 'pinia'
import { useUserStore } from '@/stores/userStore'
import { db } from '@/firebase/config'

// Firebase imports
import { 
  getAuth, 
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  sendEmailVerification
} from 'firebase/auth'

import { 
  doc, 
  setDoc, 
  getDoc,
  serverTimestamp 
} from 'firebase/firestore'

export default defineComponent({
  name: 'SignUpPage',
  
  data() {
    return {
      currentStep: 1,
      loading: false,
      error: '',
      success: '',
      showPassword: false,
      showConfirmPassword: false,
      emailChecking: false,
      emailAvailable: false,
      emailExists: false,
      
      form: {
        // Adım 1
        email: '',
        password: '',
        confirmPassword: '',
        
        // Adım 2
        firstName: '',
        lastName: '',
        phone: '',
        birthDate: '',
        gender: '',
        newsletter: true,
        
        // Adım 3
        agreeTerms: false
      },
      
      errors: {
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        phone: '',
        birthDate: '',
        agreeTerms: ''
      },
      
      // Password strength
      passwordStrength: 0,
      passwordStrengthText: 'Çok zayıf',
      passwordStrengthClass: 'very-weak',
      
      // Firebase
      auth: null,
      googleProvider: null,
      facebookProvider: null
    }
  },
  
  computed: {
    // Step validations
    isStep1Valid() {
      return (
        this.emailValid &&
        this.passwordValid &&
        this.confirmPasswordValid &&
        !this.emailExists
      )
    },
    
    isStep2Valid() {
      return (
        this.form.firstName &&
        this.form.lastName &&
        this.form.phone &&
        !this.errors.firstName &&
        !this.errors.lastName &&
        !this.errors.phone
      )
    },
    
    isStep3Valid() {
      return this.form.agreeTerms
    },
    
    // Field validations
    emailValid() {
      return this.form.email && !this.errors.email && this.emailAvailable && !this.emailExists
    },
    
    passwordValid() {
      return this.form.password && !this.errors.password && this.passwordStrength >= 60
    },
    
    confirmPasswordValid() {
      return this.form.confirmPassword && 
             !this.errors.confirmPassword && 
             this.form.password === this.form.confirmPassword
    },
    
    // Password rules
    hasMinLength() {
      return this.form.password.length >= 8
    },
    
    hasUppercase() {
      return /[A-Z]/.test(this.form.password)
    },
    
    hasLowercase() {
      return /[a-z]/.test(this.form.password)
    },
    
    hasNumber() {
      return /\d/.test(this.form.password)
    },
    
    hasSpecialChar() {
      return /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(this.form.password)
    }
  },
  
  methods: {
    // Pinia actions
    ...mapActions(useUserStore, ['setUser']),
    
    // Initialize Firebase
    initializeAuth() {
      try {
        this.auth = getAuth()
        this.googleProvider = new GoogleAuthProvider()
        this.facebookProvider = new FacebookAuthProvider()
        
        // Add scopes
        this.googleProvider.addScope('profile')
        this.googleProvider.addScope('email')
        
        console.log('Firebase Auth başlatıldı')
      } catch (error) {
        console.error('Auth başlatma hatası:', error)
        this.error = 'Authentication servisi başlatılamadı'
      }
    },
    
    // Step navigation
    nextStep() {
      if (this.currentStep < 3) {
        this.currentStep++
        this.scrollToTop()
      }
    },
    
    prevStep() {
      if (this.currentStep > 1) {
        this.currentStep--
        this.scrollToTop()
      }
    },
    
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    
    // Validation methods
    validateEmail() {
      this.errors.email = ''
      this.emailAvailable = false
      this.emailExists = false
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      
      if (!this.form.email) {
        this.errors.email = 'E-posta adresi gereklidir'
      } else if (!emailRegex.test(this.form.email)) {
        this.errors.email = 'Geçerli bir e-posta adresi girin'
      }
    },
    
    async checkEmailAvailability() {
      if (!this.form.email || this.errors.email) return
      
      this.emailChecking = true
      this.emailAvailable = false
      this.emailExists = false
      
      try {
        // Firebase'de email kontrolü
        const usersRef = doc(db, 'users', this.form.email.toLowerCase())
        const userDoc = await getDoc(usersRef)
        
        if (userDoc.exists()) {
          this.emailExists = true
          this.errors.email = 'Bu e-posta ile zaten kayıtlı bir hesap var'
        } else {
          this.emailAvailable = true
        }
      } catch (error) {
        console.error('Email kontrol hatası:', error)
      } finally {
        this.emailChecking = false
      }
    },
    
    validatePassword() {
      this.errors.password = ''
      
      if (!this.form.password) {
        this.errors.password = 'Şifre gereklidir'
      } else if (this.form.password.length < 8) {
        this.errors.password = 'Şifre en az 8 karakter olmalıdır'
      }
    },
    
    checkPasswordStrength() {
      let strength = 0
      
      // Length check
      if (this.form.password.length >= 8) strength += 20
      if (this.form.password.length >= 12) strength += 10
      
      // Character variety checks
      if (/[A-Z]/.test(this.form.password)) strength += 20
      if (/[a-z]/.test(this.form.password)) strength += 20
      if (/\d/.test(this.form.password)) strength += 20
      if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(this.form.password)) strength += 20
      
      // Cap at 100
      this.passwordStrength = Math.min(strength, 100)
      
      // Set strength text and class
      if (this.passwordStrength >= 80) {
        this.passwordStrengthText = 'Çok güçlü'
        this.passwordStrengthClass = 'very-strong'
      } else if (this.passwordStrength >= 60) {
        this.passwordStrengthText = 'Güçlü'
        this.passwordStrengthClass = 'strong'
      } else if (this.passwordStrength >= 40) {
        this.passwordStrengthText = 'Orta'
        this.passwordStrengthClass = 'medium'
      } else if (this.passwordStrength >= 20) {
        this.passwordStrengthText = 'Zayıf'
        this.passwordStrengthClass = 'weak'
      } else {
        this.passwordStrengthText = 'Çok zayıf'
        this.passwordStrengthClass = 'very-weak'
      }
    },
    
    validateConfirmPassword() {
      this.errors.confirmPassword = ''
      
      if (!this.form.confirmPassword) {
        this.errors.confirmPassword = 'Şifre tekrarı gereklidir'
      } else if (this.form.password !== this.form.confirmPassword) {
        this.errors.confirmPassword = 'Şifreler eşleşmiyor'
      }
    },
    
    validateField(field) {
      this.errors[field] = ''
      
      if (field === 'firstName' && !this.form.firstName) {
        this.errors.firstName = 'Adınız gereklidir'
      }
      
      if (field === 'lastName' && !this.form.lastName) {
        this.errors.lastName = 'Soyadınız gereklidir'
      }
      
      if (field === 'phone') {
        const phoneRegex = /^[0-9]{10}$/
        const cleanPhone = this.form.phone.replace(/\D/g, '')
        
        if (!cleanPhone) {
          this.errors.phone = 'Telefon numarası gereklidir'
        } else if (!phoneRegex.test(cleanPhone)) {
          this.errors.phone = 'Geçerli bir telefon numarası girin (10 haneli)'
        }
      }
      
      if (field === 'birthDate' && this.form.birthDate) {
        const birthDate = new Date(this.form.birthDate)
        const today = new Date()
        const age = today.getFullYear() - birthDate.getFullYear()
        
        if (age < 13) {
          this.errors.birthDate = 'Kayıt için en az 13 yaşında olmalısınız'
        }
      }
      
      if (field === 'agreeTerms' && !this.form.agreeTerms) {
        this.errors.agreeTerms = 'Kullanım koşullarını kabul etmelisiniz'
      }
    },
    
    formatPhoneNumber() {
      let phone = this.form.phone.replace(/\D/g, '')
      
      if (phone.length > 0) {
        phone = phone.substring(0, 10)
        
        if (phone.length > 6) {
          phone = phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3')
        } else if (phone.length > 3) {
          phone = phone.replace(/(\d{3})(\d{1,3})/, '$1 $2')
        }
      }
      
      this.form.phone = phone
    },
    
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    },
    
    // Form submission
    async handleSignup() {
      // Validate all fields
      this.validateEmail()
      this.validatePassword()
      this.validateConfirmPassword()
      this.validateField('firstName')
      this.validateField('lastName')
      this.validateField('phone')
      this.validateField('agreeTerms')
      
      if (!this.isStep1Valid || !this.isStep2Valid || !this.isStep3Valid) {
        this.error = 'Lütfen tüm alanları doğru şekilde doldurun'
        return
      }
      
      this.loading = true
      this.error = ''
      
      try {
        // 1. Firebase Authentication ile kullanıcı oluştur
        const userCredential = await createUserWithEmailAndPassword(
          this.auth,
          this.form.email,
          this.form.password
        )
        
        const user = userCredential.user
        
        // 2. Kullanıcı profilini güncelle
        await updateProfile(user, {
          displayName: `${this.form.firstName} ${this.form.lastName}`,
          photoURL: null
        })
        
        // 3. Email doğrulama gönder
        await sendEmailVerification(user)
        
        // 4. Firestore'da kullanıcı dokümanı oluştur
        await this.createUserInFirestore(user)
        
        // 5. Pinia store'a kullanıcıyı kaydet
        await this.setUser({
          id: user.uid,
          email: user.email,
          name: user.displayName,
          emailVerified: user.emailVerified,
          photoURL: user.photoURL,
          phone: this.form.phone,
          birthDate: this.form.birthDate,
          gender: this.form.gender,
          newsletter: this.form.newsletter,
          createdAt: new Date().toISOString()
        })
        
        // 6. Başarı mesajı
        this.success = 'Hesabınız başarıyla oluşturuldu! E-posta adresinize doğrulama maili gönderildi.'
        
        // 7. 3 saniye sonra ana sayfaya yönlendir
        setTimeout(() => {
          this.$router.push('/')
        }, 3000)
        
      } catch (error) {
        console.error('Kayıt hatası:', error)
        this.handleSignupError(error)
      } finally {
        this.loading = false
      }
    },
    
    // Create user document in Firestore
    async createUserInFirestore(user) {
      try {
        const userData = {
          email: user.email,
          firstName: this.form.firstName,
          lastName: this.form.lastName,
          phone: this.form.phone,
          birthDate: this.form.birthDate,
          gender: this.form.gender,
          newsletter: this.form.newsletter,
          emailVerified: user.emailVerified,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          preferences: {
            language: 'tr',
            currency: 'TRY',
            notifications: {
              email: this.form.newsletter,
              sms: false,
              push: true
            }
          },
          stats: {
            orderCount: 0,
            totalSpent: 0,
            favoriteCount: 0
          }
        }
        
        // Users koleksiyonuna kaydet
        await setDoc(doc(db, 'users', user.uid), userData)
        
        console.log('Kullanıcı Firestore\'a kaydedildi')
      } catch (error) {
        console.error('Firestore kayıt hatası:', error)
        throw error
      }
    },
    
    // Social signup
    async signupWithGoogle() {
      this.loading = true
      this.error = ''
      
      try {
        const result = await signInWithPopup(this.auth, this.googleProvider)
        const user = result.user
        
        // Firestore'da kullanıcı kaydını kontrol et veya oluştur
        await this.handleSocialSignup(user, 'google')
        
        this.success = 'Google ile başarıyla kayıt oldunuz!'
        
        setTimeout(() => {
          this.$router.push('/')
        }, 2000)
        
      } catch (error) {
        console.error('Google kayıt hatası:', error)
        this.handleSignupError(error)
      } finally {
        this.loading = false
      }
    },
    
    async signupWithFacebook() {
      this.loading = true
      this.error = ''
      
      try {
        const result = await signInWithPopup(this.auth, this.facebookProvider)
        const user = result.user
        
        // Firestore'da kullanıcı kaydını kontrol et veya oluştur
        await this.handleSocialSignup(user, 'facebook')
        
        this.success = 'Facebook ile başarıyla kayıt oldunuz!'
        
        setTimeout(() => {
          this.$router.push('/')
        }, 2000)
        
      } catch (error) {
        console.error('Facebook kayıt hatası:', error)
        this.handleSignupError(error)
      } finally {
        this.loading = false
      }
    },
    
    async handleSocialSignup(user, provider) {
      try {
        // Kullanıcıyı Pinia store'a kaydet
        await this.setUser({
          id: user.uid,
          email: user.email,
          name: user.displayName,
          photoURL: user.photoURL,
          emailVerified: user.emailVerified,
          provider: provider,
          createdAt: new Date().toISOString()
        })
        
        // Firestore'da kullanıcı kaydını kontrol et
        const userDoc = await getDoc(doc(db, 'users', user.uid))
        
        if (!userDoc.exists()) {
          // Yeni kullanıcı için Firestore dokümanı oluştur
          const userData = {
            email: user.email,
            firstName: user.displayName?.split(' ')[0] || '',
            lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
            photoURL: user.photoURL,
            provider: provider,
            emailVerified: user.emailVerified,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
            preferences: {
              language: 'tr',
              currency: 'TRY',
              notifications: {
                email: true,
                sms: false,
                push: true
              }
            },
            stats: {
              orderCount: 0,
              totalSpent: 0,
              favoriteCount: 0
            }
          }
          
          await setDoc(doc(db, 'users', user.uid), userData)
        }
        
      } catch (error) {
        console.error('Social signup işlemi hatası:', error)
        throw error
      }
    },
    
    // Error handling
    handleSignupError(error) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          this.error = 'Bu e-posta adresi zaten kullanılıyor'
          this.emailExists = true
          break
        case 'auth/invalid-email':
          this.error = 'Geçersiz e-posta adresi'
          break
        case 'auth/operation-not-allowed':
          this.error = 'E-posta/şifre ile kayıt şu anda devre dışı'
          break
        case 'auth/weak-password':
          this.error = 'Şifre çok zayıf. Lütfen daha güçlü bir şifre seçin'
          break
        case 'auth/popup-closed-by-user':
          this.error = 'Kayıt penceresi kapatıldı'
          break
        case 'auth/popup-blocked':
          this.error = 'Kayıt penceresi engellendi. Lütfen pop-up engelleyicinizi kapatın'
          break
        case 'auth/account-exists-with-different-credential':
          this.error = 'Bu e-posta farklı bir giriş yöntemiyle kayıtlı'
          break
        default:
          this.error = 'Kayıt sırasında bir hata oluştu. Lütfen tekrar deneyin'
      }
    },
    
    // Reset form
    resetForm() {
      this.currentStep = 1
      this.form = {
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        phone: '',
        birthDate: '',
        gender: '',
        newsletter: true,
        agreeTerms: false
      }
      this.errors = {}
      this.passwordStrength = 0
      this.passwordStrengthText = 'Çok zayıf'
      this.passwordStrengthClass = 'very-weak'
    }
  },
  
  async mounted() {
    await this.initializeAuth()
    
    // Eğer zaten giriş yapmışsa ana sayfaya yönlendir
    if (this.auth?.currentUser) {
      this.$router.push('/')
    }
  },
  
  watch: {
    // Form değişikliklerini izle
    'form.email'(newVal) {
      if (newVal && this.errors.email) {
        this.validateEmail()
      }
    },
    
    'form.password'(newVal) {
      if (newVal && this.errors.password) {
        this.validatePassword()
      }
      this.checkPasswordStrength()
    },
    
    'form.confirmPassword'(newVal) {
      if (newVal && this.errors.confirmPassword) {
        this.validateConfirmPassword()
      }
    },
    
    // Step değiştiğinde scroll
    currentStep() {
      this.scrollToTop()
    }
  }
})
</script>

<style scoped>
.signup-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
}

@media (max-width: 1024px) {
  .signup-page {
    grid-template-columns: 1fr;
  }
  
  .signup-sidebar {
    display: none;
  }
}

/* Ana container */
.signup-container {
  background: white;
  padding: 40px;
  overflow-y: auto;
  position: relative;
}

@media (max-width: 768px) {
  .signup-container {
    padding: 25px 20px;
  }
}

/* Geri dön butonu */
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #3498db;
  text-decoration: none;
  font-size: 14px;
  margin-bottom: 30px;
  transition: color 0.3s;
}

.back-link:hover {
  color: #2980b9;
}

/* Başlık */
.signup-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  font-size: 42px;
  font-weight: bold;
  color: #3498db;
  margin-bottom: 20px;
}

.title {
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.subtitle {
  color: #7f8c8d;
  font-size: 16px;
  max-width: 500px;
  margin: 0 auto;
  line-height: 1.5;
}

/* Kayıt adımları */
.signup-steps {
  display: flex;
  justify-content: space-between;
  margin-bottom: 40px;
  position: relative;
}

.signup-steps::before {
  content: '';
  position: absolute;
  top: 25px;
  left: 50px;
  right: 50px;
  height: 2px;
  background: #e0e0e0;
  z-index: 1;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  flex: 1;
}

.step:not(:last-child) {
  margin-right: 20px;
}

.step-number {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: white;
  border: 2px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  color: #95a5a6;
  margin-bottom: 10px;
  transition: all 0.3s;
}

.step.active .step-number {
  border-color: #3498db;
  background: #3498db;
  color: white;
  transform: scale(1.1);
}

.step.completed .step-number {
  border-color: #27ae60;
  background: #27ae60;
  color: white;
}

.step-info {
  text-align: center;
}

.step-title {
  font-size: 14px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 4px;
}

.step-desc {
  font-size: 12px;
  color: #95a5a6;
}

/* Alert'ler */
.error-alert, .success-alert {
  display: flex;
  align-items: flex-start;
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 25px;
  animation: slideIn 0.3s ease;
}

.error-alert {
  background: #ffebee;
  border: 1px solid #ffcdd2;
  color: #c62828;
}

.success-alert {
  background: #e8f5e9;
  border: 1px solid #c8e6c9;
  color: #2e7d32;
}

.error-icon, .success-icon {
  font-size: 20px;
  margin-right: 12px;
  flex-shrink: 0;
}

.error-content, .success-content {
  flex-grow: 1;
}

.error-content strong, .success-content strong {
  display: block;
  margin-bottom: 5px;
}

.error-content p, .success-content p {
  margin: 0;
  font-size: 14px;
}

.error-close {
  background: none;
  border: none;
  font-size: 24px;
  color: inherit;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.error-close:hover {
  opacity: 1;
}

/* Form */
.signup-form {
  margin-bottom: 40px;
}

.form-step {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.step-title {
  font-size: 20px;
  color: #2c3e50;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid #f0f0f0;
}

/* Form grupları */
.form-group {
  margin-bottom: 25px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 480px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

.form-label {
  display: block;
  margin-bottom: 8px;
  color: #2c3e50;
  font-weight: 500;
  font-size: 14px;
}

.required {
  color: #e74c3c;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 16px;
  transition: all 0.3s;
  background: #f8f9fa;
}

.form-input:focus {
  outline: none;
  border-color: #3498db;
  background: white;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.form-input.error {
  border-color: #e74c3c;
  background: #fff5f5;
}

.form-input.valid {
  border-color: #27ae60;
  background: #f0f9f0;
}

.form-input.error:focus {
  box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
}

.form-input.valid:focus {
  box-shadow: 0 0 0 3px rgba(39, 174, 96, 0.1);
}

/* Input feedback */
.input-feedback {
  margin-top: 8px;
}

.error-message {
  color: #e74c3c;
  font-size: 13px;
}

.success-message {
  color: #27ae60;
  font-size: 13px;
}

.checking-message {
  color: #3498db;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.checking-spinner {
  width: 12px;
  height: 12px;
  border: 2px solid rgba(52, 152, 219, 0.3);
  border-top: 2px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Password input */
.password-input-wrapper {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  padding: 5px;
  color: #7f8c8d;
  transition: color 0.3s;
}

.password-toggle:hover {
  color: #3498db;
}

/* Password strength */
.password-strength {
  margin-top: 15px;
}

.strength-label {
  font-size: 13px;
  color: #7f8c8d;
  margin-bottom: 5px;
}

.strength-meter {
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 5px;
}

.strength-bar {
  height: 100%;
  transition: width 0.3s, background 0.3s;
}

.strength-bar.very-weak {
  background: #e74c3c;
}

.strength-bar.weak {
  background: #f39c12;
}

.strength-bar.medium {
  background: #f1c40f;
}

.strength-bar.strong {
  background: #2ecc71;
}

.strength-bar.very-strong {
  background: #27ae60;
}

.strength-text {
  font-size: 12px;
  font-weight: 500;
  text-align: right;
}

.strength-bar.very-weak ~ .strength-text {
  color: #e74c3c;
}

.strength-bar.weak ~ .strength-text {
  color: #f39c12;
}

.strength-bar.medium ~ .strength-text {
  color: #f1c40f;
}

.strength-bar.strong ~ .strength-text {
  color: #2ecc71;
}

.strength-bar.very-strong ~ .strength-text {
  color: #27ae60;
}

/* Password rules */
.password-rules {
  margin-top: 15px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}

.rule {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #95a5a6;
}

.rule.satisfied {
  color: #27ae60;
}

.rule-icon {
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
}

/* Cinsiyet seçenekleri */
.gender-options {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.gender-option {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.gender-input {
  display: none;
}

.gender-label {
  padding: 8px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 20px;
  font-size: 14px;
  color: #7f8c8d;
  transition: all 0.3s;
}

.gender-input:checked + .gender-label {
  border-color: #3498db;
  background: #e3f2fd;
  color: #3498db;
}

/* Checkbox */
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
  width: 20px;
  height: 20px;
  border: 2px solid #ddd;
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
  font-size: 14px;
}

.checkbox-text {
  color: #2c3e50;
  font-size: 14px;
  line-height: 1.5;
}

.checkbox-text small {
  color: #95a5a6;
  font-size: 12px;
  display: block;
  margin-top: 4px;
}

/* Özet kartı */
.summary-card {
  background: #f8f9fa;
  border-radius: 15px;
  padding: 25px;
  margin-bottom: 30px;
  border: 1px solid #e9ecef;
}

.summary-title {
  font-size: 18px;
  color: #2c3e50;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e9ecef;
}

.summary-section {
  margin-bottom: 20px;
}

.summary-section:last-child {
  margin-bottom: 0;
}

.summary-section h5 {
  font-size: 14px;
  color: #7f8c8d;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.summary-item:last-child {
  border-bottom: none;
}

.summary-label {
  color: #666;
  font-size: 14px;
}

.summary-value {
  color: #2c3e50;
  font-weight: 500;
  font-size: 14px;
}

/* Kullanım koşulları */
.terms-agreement {
  margin-bottom: 30px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 10px;
}

.terms-link {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
}

.terms-link:hover {
  text-decoration: underline;
}

/* Adım ilerleme butonları */
.step-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid #eee;
}

.prev-btn, .next-btn, .submit-btn {
  padding: 14px 30px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 10px;
}

.prev-btn {
  background: #f8f9fa;
  border: 2px solid #e0e0e0;
  color: #666;
}

.prev-btn:hover:not(:disabled) {
  background: #e9ecef;
  border-color: #95a5a6;
  color: #2c3e50;
}

.next-btn, .submit-btn {
  background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
  color: white;
  border: none;
}

.next-btn:hover:not(:disabled), .submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
}

.next-btn:disabled, .submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.submit-btn.loading {
  opacity: 0.8;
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

/* Sosyal medya kayıt */
.social-signup {
  margin: 40px 0;
  text-align: center;
}

.social-divider {
  position: relative;
  margin: 30px 0;
  color: #95a5a6;
  font-size: 14px;
}

.social-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #e0e0e0;
}

.social-divider span {
  background: white;
  padding: 0 15px;
  position: relative;
}

.social-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.social-btn {
  padding: 14px 25px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  background: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 10px;
}

.social-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
}

.social-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.social-btn.google:hover:not(:disabled) {
  border-color: #db4437;
  color: #db4437;
}

.social-btn.facebook:hover:not(:disabled) {
  border-color: #4267B2;
  color: #4267B2;
}

.social-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 16px;
}

.google .social-icon {
  background: #db4437;
  color: white;
}

.facebook .social-icon {
  background: #4267B2;
  color: white;
}

/* Giriş bağlantısı */
.login-link {
  text-align: center;
  color: #7f8c8d;
  font-size: 15px;
  margin-top: 30px;
  padding-top: 30px;
  border-top: 1px solid #eee;
}

.login-text {
  color: #3498db;
  font-weight: bold;
  text-decoration: none;
  margin-left: 5px;
  transition: color 0.3s;
}

.login-text:hover {
  color: #2980b9;
  text-decoration: underline;
}

/* Yan panel */
.signup-sidebar {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.sidebar-content {
  max-width: 500px;
  margin: 0 auto;
  color: white;
}

.sidebar-title {
  font-size: 28px;
  margin-bottom: 40px;
  text-align: center;
  text-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

/* Avantajlar grid */
.benefits-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 50px;
}

@media (max-width: 1200px) {
  .benefits-grid {
    grid-template-columns: 1fr;
  }
}

.benefit-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 25px;
  border-radius: 15px;
  text-align: center;
  transition: transform 0.3s, background 0.3s;
}

.benefit-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.2);
}

.benefit-icon {
  font-size: 40px;
  margin-bottom: 15px;
  display: block;
}

.benefit-card h3 {
  margin: 0 0 10px 0;
  font-size: 18px;
}

.benefit-card p {
  margin: 0;
  opacity: 0.9;
  font-size: 14px;
  line-height: 1.5;
}

/* İstatistikler */
.stats-section {
  background: rgba(255, 255, 255, 0.15);
  padding: 25px;
  border-radius: 15px;
}

.stats-section h3 {
  margin: 0 0 20px 0;
  font-size: 20px;
  text-align: center;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  text-align: center;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.stat-number {
  font-size: 24px;
  font-weight: bold;
  color: white;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.stat-label {
  font-size: 12px;
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
</style>