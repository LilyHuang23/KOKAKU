<template>
  <div class="cart-page">
    <Header />
    
    <div class="container py-4">
      <h1 class="page-title">{{ $t('cart.title') }}</h1>

      <div v-if="cartStore.items.length === 0" class="empty-cart text-center py-5">
        <el-icon :size="64" class="mb-3"><ShoppingCart /></el-icon>
        <p class="mb-4">{{ $t('cart.empty') }}</p>
        <el-button type="primary" @click="$router.push('/products')">
          {{ $t('cart.continueShopping') }}
        </el-button>
      </div>

      <div v-else class="cart-content">
        <div class="cart-items">
          <el-table :data="cartStore.items" style="width: 100%">
            <el-table-column :label="$t('cart.item')" min-width="200">
              <template #default="{ row }">
                <div class="cart-item-info">
                  <img :src="row.image || placeholderImage" :alt="row.name" class="cart-item-image" />
                  <span>{{ row.name }}</span>
                </div>
              </template>
            </el-table-column>
            
            <el-table-column :label="$t('cart.price')" width="120">
              <template #default="{ row }">
                ${{ row.price }}
              </template>
            </el-table-column>
            
            <el-table-column :label="$t('cart.quantity')" width="180">
              <template #default="{ row }">
                <el-input-number 
                  :model-value="row.quantity"
                  :min="1"
                  @change="(val) => updateQuantity(row.id, val)"
                  size="small"
                />
              </template>
            </el-table-column>
            
            <el-table-column :label="$t('cart.total')" width="120">
              <template #default="{ row }">
                ${{ row.price * row.quantity }}
              </template>
            </el-table-column>
            
            <el-table-column width="80">
              <template #default="{ row }">
                <el-button type="danger" :icon="Delete" circle @click="removeItem(row.id)" />
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="cart-summary">
          <el-card>
            <h3 class="mb-3">{{ $t('checkout.orderSummary') }}</h3>
            
            <div class="summary-row">
              <span>{{ $t('cart.total') }}</span>
              <span class="total-price">${{ cartStore.total }}</span>
            </div>

            <el-button 
              type="primary" 
              size="large" 
              class="checkout-btn"
              @click="goToCheckout"
            >
              {{ $t('cart.checkout') }}
            </el-button>

            <el-button 
              size="large" 
              class="continue-btn"
              @click="$router.push('/products')"
            >
              {{ $t('cart.continueShopping') }}
            </el-button>
          </el-card>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { ShoppingCart, Delete } from '@element-plus/icons-vue'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()
const placeholderImage = 'https://via.placeholder.com/80x80?text=Product'

const updateQuantity = (productId, quantity) => {
  cartStore.updateQuantity(productId, quantity)
}

const removeItem = (productId) => {
  cartStore.removeItem(productId)
}

const goToCheckout = () => {
  if (!userStore.isAuthenticated) {
    router.push('/login?redirect=/checkout')
  } else {
    router.push('/checkout')
  }
}
</script>

<style scoped>
.page-title {
  margin-bottom: var(--spacing-lg);
}

.empty-cart {
  color: var(--text-secondary);
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: var(--spacing-xl);
  align-items: start;
}

.cart-item-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.cart-item-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: var(--radius-md);
}

.cart-summary h3 {
  font-size: 1.25rem;
  color: var(--text-primary);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) 0;
  border-top: 1px solid var(--border-color);
  margin-bottom: var(--spacing-md);
}

.total-price {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--primary-color);
}

.checkout-btn,
.continue-btn {
  width: 100%;
  margin-bottom: var(--spacing-sm);
}

@media (max-width: 968px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
}
</style>
