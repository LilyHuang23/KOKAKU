<template>
  <header class="header">
    <div class="container">
      <div class="header-content flex-between">
        <!-- Logo -->
        <router-link to="/" class="logo">
          <h1>KOKAKU</h1>
        </router-link>

        <!-- Desktop Navigation -->
        <nav class="nav desktop-nav">
          <router-link to="/" class="nav-link">{{ $t('nav.home') }}</router-link>
          <router-link to="/products" class="nav-link">{{ $t('nav.products') }}</router-link>
          <router-link v-if="userStore.isAdmin" to="/admin" class="nav-link">{{ $t('nav.admin') }}</router-link>
        </nav>

        <!-- Actions -->
        <div class="header-actions flex">
          <LanguageSwitcher />
          
          <!-- Cart -->
          <router-link to="/cart" class="cart-icon">
            <el-badge :value="cartStore.itemCount" :hidden="cartStore.itemCount === 0">
              <el-icon :size="24"><ShoppingCart /></el-icon>
            </el-badge>
          </router-link>

          <!-- User Menu -->
          <el-dropdown v-if="userStore.isAuthenticated">
            <span class="user-menu">
              <el-icon :size="24"><User /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="$router.push('/profile')">
                  {{ $t('nav.profile') }}
                </el-dropdown-item>
                <el-dropdown-item @click="$router.push('/orders')">
                  {{ $t('nav.orders') }}
                </el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">
                  {{ $t('nav.logout') }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          
          <router-link v-else to="/login" class="login-btn">
            {{ $t('nav.login') }}
          </router-link>

          <!-- Mobile Menu Toggle -->
          <button class="mobile-menu-toggle" @click="mobileMenuOpen = !mobileMenuOpen">
            <el-icon :size="24"><Menu /></el-icon>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <nav v-if="mobileMenuOpen" class="mobile-nav">
        <router-link to="/" class="nav-link" @click="mobileMenuOpen = false">{{ $t('nav.home') }}</router-link>
        <router-link to="/products" class="nav-link" @click="mobileMenuOpen = false">{{ $t('nav.products') }}</router-link>
        <router-link v-if="userStore.isAdmin" to="/admin" class="nav-link" @click="mobileMenuOpen = false">{{ $t('nav.admin') }}</router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { ShoppingCart, User, Menu } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()
const mobileMenuOpen = ref(false)

const handleLogout = async () => {
  try {
    await userStore.logout()
    ElMessage.success('登出成功')
    router.push('/')
  } catch (error) {
    ElMessage.error('登出失敗')
  }
}
</script>

<style scoped>
.header {
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: var(--shadow-sm);
}

.header-content {
  padding: var(--spacing-sm) 0;
}

.logo h1 {
  font-size: 1.75rem;
  color: var(--primary-color);
  margin: 0;
  font-family: var(--font-heading);
  letter-spacing: 0.05em;
}

.nav {
  display: flex;
  gap: var(--spacing-lg);
  align-items: center;
}

.nav-link {
  color: var(--text-primary);
  font-weight: 500;
  padding: 0.5rem 0;
  border-bottom: 2px solid transparent;
  transition: all var(--transition-fast);
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--primary-color);
  border-bottom-color: var(--primary-color);
}

.header-actions {
  gap: var(--spacing-md);
  align-items: center;
}

.cart-icon,
.user-menu {
  color: var(--text-primary);
  cursor: pointer;
  transition: color var(--transition-fast);
}

.cart-icon:hover,
.user-menu:hover {
  color: var(--primary-color);
}

.login-btn {
  padding: 0.5rem 1.25rem;
  background: var(--primary-color);
  color: white;
  border-radius: var(--radius-md);
  font-weight: 500;
  transition: all var(--transition-base);
}

.login-btn:hover {
  background: var(--primary-dark);
  transform: translateY(-2px);
}

.mobile-menu-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--text-primary);
}

.mobile-nav {
  display: none;
  flex-direction: column;
  padding: var(--spacing-sm) 0;
  gap: var(--spacing-sm);
  border-top: 1px solid var(--border-color);
}

.mobile-nav .nav-link {
  padding: var(--spacing-sm);
}

@media (max-width: 768px) {
  .desktop-nav {
    display: none;
  }

  .mobile-menu-toggle {
    display: block;
  }

  .mobile-nav {
    display: flex;
  }

  .header-actions {
    gap: var(--spacing-sm);
  }
}
</style>
