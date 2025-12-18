<template>
  <div class="login-page">
    <div class="login-container">
      <!-- Logo ve başlık -->
      <div class="login-header">
        <div class="logo">Mavi</div>
        <h1 class="title">Hesabınıza Giriş Yapın</h1>
        <p class="subtitle">Alışverişe devam etmek için giriş yapın</p>
      </div>

      <!-- Hata mesajları -->
      <div v-if="error" class="error-alert">
        <div class="error-icon">⚠️</div>
        <div class="error-content">
          <strong>Giriş Hatası</strong>
          <p>{{ error }}</p>
        </div>
        <button @click="error = ''" class="error-close">×</button>
      </div>

      <!-- Başarı mesajı -->
      <div v-if="success" class="success-alert">
        <div class="success-icon">✅</div>
        <div class="success-content">
          <strong>Başarılı!</strong>
          <p>{{ success }}</p>
        </div>
      </div>

      <!-- Giriş formu -->
      <form @submit.prevent="handleLogin" class="login-form" novalidate>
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
            :class="['form-input', { 'error': errors.email }]"
            @blur="validateField('email')"
            autocomplete="email"
            required
          />
          <div v-if="errors.email" class="error-message">
            {{ errors.email }}
          </div>
        </div>

        <!-- Şifre -->
        <div class="form-group">
          <div class="password-header">
            <label for="password" class="form-label">
              Şifre
              <span class="required">*</span>
            </label>
            <router-link to="/forgot-password" class="forgot-password">
              Şifremi Unuttum?
            </router-link>
          </div>
          <div class="password-input-wrapper">
            <input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              id="password"
              placeholder="••••••••"
              :class="['form-input', { 'error': errors.password }]"
              @blur="validateField('password')"
              autocomplete="current-password"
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
          <div v-if="errors.password" class="error-message">
            {{ errors.password }}
          </div>
        </div>

        <!-- Beni Hatırla -->
        <div class="form-group remember-me">
          <label class="checkbox-label">
            <input
              v-model="form.rememberMe"
              type="checkbox"
              class="checkbox-input"
            />
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">Beni hatırla</span>
          </label>
        </div>

        <!-- Giriş butonu -->
        <button
          type="submit"
          :disabled="loading"
          :class="['submit-btn', { 'loading': loading }]"
        >
          <span v-if="loading" class="btn-content">
            <span class="btn-spinner"></span>
            Giriş Yapılıyor...
          </span>
          <span v-else class="btn-content">
            🔐 Giriş Yap
          </span>
        </button>

        <!-- Sosyal medya girişi -->
        <div class="social-login">
          <p class="social-divider">
            <span>veya sosyal medya ile giriş yap</span>
          </p>
          <div class="social-buttons">
            <button
              type="button"
              @click="loginWithGoogle"
              :disabled="loading"
              class="social-btn google"
            >
              <span class="social-icon">G</span>
              Google ile Giriş
            </button>
            <button
              type="button"
              @click="loginWithFacebook"
              :disabled="loading"
              class="social-btn facebook"
            >
              <span class="social-icon">f</span>
              Facebook ile Giriş
            </button>
          </div>
        </div>

        <!-- Kayıt ol bağlantısı -->
        <div class="signup-link">
          Hesabınız yok mu?
          <router-link to="/signup" class="signup-text">
            Hemen kayıt olun
          </router-link>
        </div>
      </form>

      <!-- Güvenlik bilgileri -->
      <div class="security-info">
        <div class="security-item">
          <span class="security-icon">🔒</span>
          <span class="security-text">Güvenli Giriş</span>
        </div>
        <div class="security-item">
          <span class="security-icon">🛡️</span>
          <span class="security-text">Veri Koruma</span>
        </div>
        <div class="security-item">
          <span class="security-icon">✅</span>
          <span class="security-text">SSL Sertifikalı</span>
        </div>
      </div>
    </div>

    <!-- Yan panel (giriş avantajları) -->
    <div class="login-sidebar">
      <div class="sidebar-content">
        <h2 class="sidebar-title">Mavi'ye Giriş Yapmanın Avantajları</h2>
        
        <div class="benefits-list">
          <div class="benefit-item">
            <div class="benefit-icon">🛒</div>
            <div class="benefit-content">
              <h3>Hızlı Alışveriş</h3>
              <p>Kayıtlı bilgilerinizle hızlıca alışveriş yapın</p>
            </div>
          </div>
          
          <div class="benefit-item">
            <div class="benefit-icon">📦</div>
            <div class="benefit-content">
              <h3>Sipariş Takibi</h3>
              <p>Tüm siparişlerinizi tek yerden takip edin</p>
            </div>
          </div>
          
          <div class="benefit-item">
            <div class="benefit-icon">💝</div>
            <div class="benefit-content">
              <h3>Özel Fırsatlar</h3>
              <p>Üyelere özel indirim ve kampanyalardan yararlanın</p>
            </div>
          </div>
          
          <div class="benefit-item">
            <div class="benefit-icon">⭐</div>
            <div class="benefit-content">
              <h3>Favori Listeleri</h3>
              <p>Beğendiğiniz ürünleri favorilerinize ekleyin</p>
            </div>
          </div>
        </div>

        <!-- Demo hesap bilgisi -->
        <div class="demo-account">
          <h3>Demo Hesap</h3>
          <p>Test için demo hesabı kullanabilirsiniz:</p>
          <div class="demo-credentials">
            <div class="credential">
              <strong>E-posta:</strong> demo@mavi.com
            </div>
            <div class="credential">
              <strong>Şifre:</strong> demo123
            </div>
          </div>
          <button @click="useDemoAccount" class="demo-btn">
            Demo Hesap ile Giriş Yap
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'
import { mapActions, mapState } from 'pinia'
import { useUserStore } from '@/stores/userStore'
import { useCartStore } from '@/stores/cartStore'
import { useFavoriteStore } from '@/stores/favoriteStore'

// Firebase authentication importları
import { 
  getAuth, 
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence
} from 'firebase/auth'

export default defineComponent({
  name: 'LoginPage',
  
  data() {
    return {
      loading: false,
      error: '',
      success: '',
      showPassword: false,
      
      form: {
        email: '',
        password: '',
        rememberMe: false
      },
      
      errors: {
        email: '',
        password: ''
      },
      
      // Firebase auth instance
      auth: null,
      googleProvider: null,
      facebookProvider: null
    }
  },
  
  computed: {
    // Pinia store'dan user bilgilerini al
    ...mapState(useUserStore, ['currentUser']),
    
    // Form validation
    isFormValid() {
      return this.form.email && this.form.password && !this.errors.email && !this.errors.password
    }
  },
  
  methods: {
    // Pinia actions'larını bağla
    ...mapActions(useUserStore, ['setUser', 'clearUser']),
    ...mapActions(useCartStore, ['syncCartWithFirebase']),
    ...mapActions(useFavoriteStore, ['fetchFavorites']),
    
    // Form validation
    validateField(field) {
      this.errors[field] = ''
      
      if (field === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!this.form.email) {
          this.errors.email = 'E-posta adresi gereklidir'
        } else if (!emailRegex.test(this.form.email)) {
          this.errors.email = 'Geçerli bir e-posta adresi girin'
        }
      }
      
      if (field === 'password') {
        if (!this.form.password) {
          this.errors.password = 'Şifre gereklidir'
        } else if (this.form.password.length < 6) {
          this.errors.password = 'Şifre en az 6 karakter olmalıdır'
        }
      }
    },
    
    validateForm() {
      this.validateField('email')
      this.validateField('password')
      return this.isFormValid
    },
    
    // Firebase authentication
    async initializeAuth() {
      try {
        this.auth = getAuth()
        this.googleProvider = new GoogleAuthProvider()
        this.facebookProvider = new FacebookAuthProvider()
        
        // Google provider için ek scope'lar
        this.googleProvider.addScope('profile')
        this.googleProvider.addScope('email')
        
        console.log('Firebase Auth başlatıldı')
      } catch (error) {
        console.error('Auth başlatma hatası:', error)
        this.error = 'Authentication servisi başlatılamadı'
      }
    },
    
    // E-posta/şifre ile giriş
    async handleLogin() {
      if (!this.validateForm()) {
        this.error = 'Lütfen tüm alanları doğru şekilde doldurun'
        return
      }
      
      this.loading = true
      this.error = ''
      this.success = ''
      
      try {
        // Firebase persistence ayarla
        const persistence = this.form.rememberMe 
          ? browserLocalPersistence 
          : browserSessionPersistence
        
        await setPersistence(this.auth, persistence)
        
        // Firebase ile giriş yap
        const userCredential = await signInWithEmailAndPassword(
          this.auth,
          this.form.email,
          this.form.password
        )
        
        const user = userCredential.user
        
        // Pinia store'a kullanıcı bilgilerini kaydet
        await this.setUser({
          id: user.uid,
          email: user.email,
          name: user.displayName || this.form.email.split('@')[0],
          photoURL: user.photoURL,
          emailVerified: user.emailVerified,
          provider: user.providerData[0]?.providerId || 'email'
        })
        
        // Başarı mesajı
        this.success = 'Başarıyla giriş yaptınız! Yönlendiriliyorsunuz...'
        
        // Kullanıcı verilerini senkronize et
        await this.syncUserData(user.uid)
        
        // 2 saniye sonra yönlendir
        setTimeout(() => {
          this.redirectUser()
        }, 2000)
        
      } catch (error) {
        console.error('Giriş hatası:', error)
        this.handleAuthError(error)
      } finally {
        this.loading = false
      }
    },
    
    // Google ile giriş
    async loginWithGoogle() {
      this.loading = true
      this.error = ''
      
      try {
        const result = await signInWithPopup(this.auth, this.googleProvider)
        const user = result.user
        
        // Kullanıcı bilgilerini kaydet
        await this.setUser({
          id: user.uid,
          email: user.email,
          name: user.displayName || 'Google Kullanıcısı',
          photoURL: user.photoURL,
          emailVerified: user.emailVerified,
          provider: 'google'
        })
        
        this.success = 'Google ile başarıyla giriş yaptınız!'
        
        // Kullanıcı verilerini senkronize et
        await this.syncUserData(user.uid)
        
        setTimeout(() => {
          this.redirectUser()
        }, 2000)
        
      } catch (error) {
        console.error('Google giriş hatası:', error)
        this.handleAuthError(error)
      } finally {
        this.loading = false
      }
    },
    
    // Facebook ile giriş
    async loginWithFacebook() {
      this.loading = true
      this.error = ''
      
      try {
        const result = await signInWithPopup(this.auth, this.facebookProvider)
        const user = result.user
        
        // Kullanıcı bilgilerini kaydet
        await this.setUser({
          id: user.uid,
          email: user.email,
          name: user.displayName || 'Facebook Kullanıcısı',
          photoURL: user.photoURL,
          emailVerified: user.emailVerified,
          provider: 'facebook'
        })
        
        this.success = 'Facebook ile başarıyla giriş yaptınız!'
        
        // Kullanıcı verilerini senkronize et
        await this.syncUserData(user.uid)
        
        setTimeout(() => {
          this.redirectUser()
        }, 2000)
        
      } catch (error) {
        console.error('Facebook giriş hatası:', error)
        this.handleAuthError(error)
      } finally {
        this.loading = false
      }
    },
    
    // Demo hesap kullan
    async useDemoAccount() {
      this.form.email = 'demo@mavi.com'
      this.form.password = 'demo123'
      this.form.rememberMe = true
      
      // Formu otomatik doldurduğumuz için validation yap
      this.validateField('email')
      this.validateField('password')
      
      // 1 saniye sonra giriş yap
      setTimeout(() => {
        this.handleLogin()
      }, 1000)
    },
    
    // Auth hatalarını işle
    handleAuthError(error) {
      switch (error.code) {
        case 'auth/invalid-email':
          this.error = 'Geçersiz e-posta formatı'
          break
        case 'auth/user-disabled':
          this.error = 'Bu hesap devre dışı bırakılmış'
          break
        case 'auth/user-not-found':
          this.error = 'Bu e-posta ile kayıtlı kullanıcı bulunamadı'
          break
        case 'auth/wrong-password':
          this.error = 'Hatalı şifre. Lütfen kontrol edin'
          break
        case 'auth/too-many-requests':
          this.error = 'Çok fazla başarısız deneme. Lütfen daha sonra tekrar deneyin'
          break
        case 'auth/popup-closed-by-user':
          this.error = 'Giriş penceresi kapatıldı'
          break
        case 'auth/popup-blocked':
          this.error = 'Giriş penceresi engellendi. Lütfen pop-up engelleyicinizi kapatın'
          break
        case 'auth/account-exists-with-different-credential':
          this.error = 'Bu e-posta farklı bir giriş yöntemiyle kayıtlı'
          break
        default:
          this.error = 'Giriş yapılırken bir hata oluştu. Lütfen tekrar deneyin'
      }
    },
    
    // Kullanıcı verilerini senkronize et
    async syncUserData(userId) {
      try {
        // Sepeti Firebase ile senkronize et
        await this.syncCartWithFirebase(userId)
        
        // Favorileri getir
        await this.fetchFavorites(userId)
        
        console.log('Kullanıcı verileri senkronize edildi')
      } catch (error) {
        console.error('Veri senkronizasyon hatası:', error)
        // Hata olsa da devam et
      }
    },
    
    // Kullanıcıyı yönlendir
    redirectUser() {
      const router = useRouter()
      
      // Önceki sayfa varsa oraya, yoksa ana sayfaya
      const redirectTo = this.$route.query.redirect || '/'
      router.push(redirectTo)
    },
    
    // Formu sıfırla
    resetForm() {
      this.form = {
        email: '',
        password: '',
        rememberMe: false
      }
      this.errors = {
        email: '',
        password: ''
      }
      this.showPassword = false
    }
  },
  
  async mounted() {
    await this.initializeAuth()
    
    // Eğer zaten giriş yapmışsa yönlendir
    if (this.currentUser) {
      this.redirectUser()
    }
    
    // E-posta query parametresinden gelmişse formu doldur
    if (this.$route.query.email) {
      this.form.email = this.$route.query.email
    }
  },
  
  watch: {
    // Form alanları değiştiğinde validation yap
    'form.email'(newVal) {
      if (newVal && this.errors.email) {
        this.validateField('email')
      }
    },
    
    'form.password'(newVal) {
      if (newVal && this.errors.password) {
        this.validateField('password')
      }
    },
    
    // Kullanıcı değiştiğinde kontrol et
    currentUser(newUser) {
      if (newUser) {
        this.redirectUser()
      }
    }
  }
})
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

@media (max-width: 1024px) {
  .login-page {
    grid-template-columns: 1fr;
  }
  
  .login-sidebar {
    display: none;
  }
}

/* Ana container */
.login-container {
  background: white;
  display: flex;
  flex-direction: column;
  padding: 50px;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .login-container {
    padding: 30px 20px;
  }
}

/* Başlık */
.login-header {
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
  font-size: 28px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.subtitle {
  color: #7f8c8d;
  font-size: 16px;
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

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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
.login-form {
  margin-bottom: 40px;
}

.form-group {
  margin-bottom: 25px;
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

.form-input.error:focus {
  box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
}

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

.password-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.forgot-password {
  font-size: 13px;
  color: #3498db;
  text-decoration: none;
  transition: color 0.3s;
}

.forgot-password:hover {
  color: #2980b9;
  text-decoration: underline;
}

.error-message {
  color: #e74c3c;
  font-size: 13px;
  margin-top: 5px;
}

/* Checkbox */
.remember-me {
  margin-top: -10px;
}

.checkbox-label {
  display: flex;
  align-items: center;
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
  position: relative;
  transition: all 0.3s;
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
}

/* Submit butonu */
.submit-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 10px;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.submit-btn.loading {
  opacity: 0.8;
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.btn-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Sosyal medya girişi */
.social-login {
  margin: 30px 0;
}

.social-divider {
  text-align: center;
  position: relative;
  margin: 25px 0;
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
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-top: 20px;
}

@media (max-width: 480px) {
  .social-buttons {
    grid-template-columns: 1fr;
  }
}

.social-btn {
  padding: 14px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  background: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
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

/* Kayıt ol bağlantısı */
.signup-link {
  text-align: center;
  color: #7f8c8d;
  font-size: 15px;
  margin-top: 25px;
  padding-top: 25px;
  border-top: 1px solid #eee;
}

.signup-text {
  color: #3498db;
  font-weight: bold;
  text-decoration: none;
  margin-left: 5px;
  transition: color 0.3s;
}

.signup-text:hover {
  color: #2980b9;
  text-decoration: underline;
}

/* Güvenlik bilgileri */
.security-info {
  display: flex;
  justify-content: center;
  gap: 30px;
  padding-top: 25px;
  border-top: 1px solid #eee;
  margin-top: auto;
}

.security-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.security-icon {
  font-size: 24px;
}

.security-text {
  font-size: 12px;
  color: #7f8c8d;
  font-weight: 500;
}

@media (max-width: 768px) {
  .security-info {
    flex-direction: column;
    gap: 20px;
  }
}

/* Yan panel */
.login-sidebar {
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

/* Avantajlar listesi */
.benefits-list {
  display: flex;
  flex-direction: column;
  gap: 25px;
  margin-bottom: 50px;
}

.benefit-item {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  transition: transform 0.3s;
}

.benefit-item:hover {
  transform: translateX(10px);
  background: rgba(255, 255, 255, 0.2);
}

.benefit-icon {
  font-size: 32px;
  flex-shrink: 0;
}

.benefit-content h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
}

.benefit-content p {
  margin: 0;
  opacity: 0.9;
  font-size: 14px;
  line-height: 1.5;
}

/* Demo hesap */
.demo-account {
  background: rgba(255, 255, 255, 0.15);
  padding: 25px;
  border-radius: 15px;
  margin-top: 40px;
}

.demo-account h3 {
  margin: 0 0 15px 0;
  font-size: 20px;
}

.demo-account p {
  margin: 0 0 15px 0;
  opacity: 0.9;
  font-size: 14px;
}

.demo-credentials {
  background: rgba(0, 0, 0, 0.2);
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 20px;
}

.credential {
  margin-bottom: 8px;
  font-size: 14px;
}

.credential:last-child {
  margin-bottom: 0;
}

.credential strong {
  display: inline-block;
  width: 80px;
}

.demo-btn {
  width: 100%;
  padding: 14px;
  background: white;
  color: #3498db;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.demo-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(255, 255, 255, 0.2);
}
</style>