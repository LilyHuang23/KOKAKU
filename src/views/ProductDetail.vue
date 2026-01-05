<template>
  <div class="product-detail-page">
    <Header />
    
    <div class="container py-4">
      <el-button @click="$router.back()" class="mb-3">
        <el-icon><ArrowLeft /></el-icon>
        {{ $t('common.back') }}
      </el-button>

      <div v-if="loading" class="loading">
        <el-icon class="is-loading" :size="32"><Loading /></el-icon>
      </div>

      <div v-else-if="product" class="product-detail">
        <div class="product-gallery">
          <img :src="product.image || placeholderImage" :alt="product.name" />
        </div>

        <div class="product-info-section">
          <h1 class="product-title">{{ product.name }}</h1>
          <p class="product-category">{{ getCategoryLabel(product.category) }}</p>
          <div class="product-price">${{ product.price }}</div>
          
          <div class="product-description">
            <h3>{{ $t('admin.description') }}</h3>
            <p>{{ product.description || '美味的日式甜點，精心製作。' }}</p>
          </div>

          <div class="product-stock">
            <span v-if="product.stock > 0">
              {{ $t('admin.stock') }}: {{ product.stock }}
            </span>
            <span v-else class="out-of-stock">{{ $t('products.outOfStock') }}</span>
          </div>

          <div class="product-actions">
            <el-input-number 
              v-model="quantity" 
              :min="1" 
              :max="product.stock" 
              :disabled="product.stock === 0"
            />
            <el-button 
              type="primary" 
              size="large"
              :disabled="product.stock === 0"
              @click="addToCart"
            >
              <el-icon><ShoppingCart /></el-icon>
              {{ $t('products.addToCart') }}
            </el-button>
          </div>
        </div>
      </div>

      <div v-else class="empty-state text-center py-5">
        <p>{{ $t('common.notFound', '找不到商品') }}</p>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { ArrowLeft, ShoppingCart, Loading } from '@element-plus/icons-vue'

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()
const { t } = useI18n()

const product = ref(null)
const loading = ref(true)
const quantity = ref(1)
const placeholderImage = 'https://via.placeholder.com/600x600?text=Product'

const getCategoryLabel = (category) => {
  return t(`products.categories.${category}`)
}

const addToCart = () => {
  cartStore.addItem(product.value, quantity.value)
  ElMessage.success(t('cart.added', '已加入購物車'))
}

onMounted(async () => {
  const productId = route.params.id
  product.value = await productStore.getProductById(productId)
  loading.value = false
})
</script>

<style scoped>
.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
}

.product-gallery img {
  width: 100%;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.product-info-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.product-title {
  font-size: 2rem;
  margin: 0;
}

.product-category {
  color: var(--text-secondary);
  font-size: 1rem;
}

.product-price {
  font-size: 2rem;
  font-weight: 600;
  color: var(--primary-color);
}

.product-description h3 {
  font-size: 1.125rem;
  margin-bottom: var(--spacing-sm);
}

.product-description p {
  color: var(--text-secondary);
  line-height: 1.8;
}

.product-stock {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.out-of-stock {
  color: #f56c6c;
  font-weight: 500;
}

.product-actions {
  display: flex;
  gap: var(--spacing-md);
  align-items: center;
}

@media (max-width: 768px) {
  .product-detail {
    grid-template-columns: 1fr;
  }

  .product-title {
    font-size: 1.5rem;
  }

  .product-price {
    font-size: 1.5rem;
  }

  .product-actions {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
