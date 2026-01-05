<template>
  <div class="login-page">
    <Header />
    
    <div class="container py-5">
      <div class="login-container">
        <el-card class="login-card">
          <h1 class="text-center mb-4">{{ $t('auth.login') }}</h1>

          <el-form :model="loginForm" @submit.prevent="handleLogin">
            <el-form-item>
              <el-input
                v-model="loginForm.email"
                :placeholder="$t('auth.email')"
                size="large"
                type="email"
              >
                <template #prefix>
                  <el-icon><Message /></el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-form-item>
              <el-input
                v-model="loginForm.password"
                :placeholder="$t('auth.password')"
                size="large"
                type="password"
                show-password
              >
                <template #prefix>
                  <el-icon><Lock /></el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-button 
              type="primary" 
              size="large" 
              native-type="submit"
              :loading="userStore.loading"
              class="login-btn"
            >
              {{ $t('auth.login') }}
            </el-button>
          </el-form>

          <div class="divider my-3">
            <span>OR</span>
          </div>

          <div class="social-login">
            <el-button 
              size="large" 
              class="social-btn google-btn"
              @click="handleGoogleLogin"
            >
              <el-icon><img src="https://www.google.com/favicon.ico" style="width: 16px; height: 16px;" /></el-icon>
              {{ $t('auth.loginWith', { provider: 'Google' }) }}
            </el-button>

            <el-button 
              size="large" 
              class="social-btn facebook-btn"
              @click="handleFacebookLogin"
            >
              {{ $t('auth.loginWith', { provider: 'Facebook' }) }}
            </el-button>

            <el-button 
              size="large" 
              class="social-btn line-btn"
              @click="handleLineLogin"
              disabled
            >
              {{ $t('auth.loginWith', { provider: 'LINE' }) }}
            </el-button>
          </div>

          <div class="register-link text-center mt-4">
            <p>{{ $t('auth.noAccount') }} 
              <router-link to="/register">{{ $t('auth.register') }}</router-link>
            </p>
          </div>
        </el-card>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { Message, Lock } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const loginForm = reactive({
  email: '',
  password: ''
})

const handleLogin = async () => {
  try {
    await userStore.login(loginForm.email, loginForm.password)
    ElMessage.success('登入成功')
    
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (error) {
    ElMessage.error('登入失敗：' + error.message)
  }
}

const handleGoogleLogin = async () => {
  try {
    await userStore.loginWithGoogle()
    ElMessage.success('Google 登入成功')
    
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (error) {
    ElMessage.error('Google 登入失敗：' + error.message)
  }
}

const handleFacebookLogin = async () => {
  try {
    await userStore.loginWithFacebook()
    ElMessage.success('Facebook 登入成功')
    
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (error) {
    ElMessage.error('Facebook 登入失敗：' + error.message)
  }
}

const handleLineLogin = () => {
  ElMessage.info('LINE 登入功能開發中')
}
</script>

<style scoped>
.login-container {
  max-width: 450px;
  margin: 0 auto;
}

.login-card {
  padding: var(--spacing-lg);
}

.login-btn {
  width: 100%;
  margin-top: var(--spacing-sm);
}

.divider {
  text-align: center;
  position: relative;
  color: var(--text-light);
}

.divider::before,
.divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 40%;
  height: 1px;
  background: var(--border-color);
}

.divider::before {
  left: 0;
}

.divider::after {
  right: 0;
}

.social-login {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.social-btn {
  width: 100%;
  justify-content: center;
}

.google-btn {
  background: white;
  border: 1px solid var(--border-color);
}

.facebook-btn {
  background: #1877f2;
  color: white;
  border: none;
}

.facebook-btn:hover {
  background: #166fe5;
}

.line-btn {
  background: #00B900;
  color: white;
  border: none;
}

.line-btn:hover:not(:disabled) {
  background: #00a000;
}

.register-link a {
  color: var(--primary-color);
  font-weight: 500;
}
</style>
