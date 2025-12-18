<template>
  <form @submit.prevent="handleSubmit" class="login-form">
    <MaviInput
      v-model="formData.email"
      label="E-posta Adresi"
      type="email"
      placeholder="ornek@email.com"
      :has-error="errors.email"
      error-message="Geçerli bir e-posta adresi giriniz"
    />
    
    <MaviInput
      v-model="formData.password"
      label="Şifre"
      type="password"
      placeholder="Şifrenizi giriniz"
      :has-error="errors.password"
      error-message="Şifre en az 6 karakter olmalıdır"
    />
    
    <MaviButton type="submit" size="large" class="login-btn">
      Giriş Yap
    </MaviButton>
  </form>
</template>

<script>
import MaviInput from '../atoms/Input.vue'
import MaviButton from '../atoms/Button.vue'

export default {
  name: 'LoginForm',
  components: { MaviInput, MaviButton },
  data() {
    return {
      formData: {
        email: '',
        password: ''
      },
      errors: {
        email: false,
        password: false
      }
    }
  },
  methods: {
    validateForm() {
      this.errors.email = !this.formData.email.includes('@')
      this.errors.password = this.formData.password.length < 6
      
      return !this.errors.email && !this.errors.password
    },
    handleSubmit() {
      if (this.validateForm()) {
        this.$emit('submit', this.formData)
      }
    }
  }
}
</script>

<style scoped>
.login-form {
  max-width: 400px;
}

.login-btn {
  width: 100%;
  margin-top: 10px;
}
</style>