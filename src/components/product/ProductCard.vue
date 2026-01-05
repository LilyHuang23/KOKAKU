<template>
  <div class="product-card" @click="goToDetail">
    <div class="product-image">
      <img :src="product.image || placeholderImage" :alt="product.name" />
      <div v-if="product.stock === 0" class="out-of-stock-badge">
        {{ $t('products.outOfStock') }}
      </div>
    </div>
    
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-category">{{ getCategoryLabel(product.category) }}</p>
      <div class="product-footer flex-between">
        <span class="product-price">${{ product.price }}</span>
        <el-button 
          type="primary" 
          size="small" 
          :disabled="product.stock === 0"
          @click.stop="addToCart"
        >
          <el-icon><ShoppingCart /></el-icon>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { ShoppingCart } from '@element-plus/icons-vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const cartStore = useCartStore()
const { t } = useI18n()

const placeholderImage = 'https://via.placeholder.com/300x300?text=Product'

const getCategoryLabel = (category) => {
  return t(`products.categories.${category}`)
}

const goToDetail = () => {
  router.push(`/product/${props.product.id}`)
}

const addToCart = () => {
  if (props.product.stock === 0) {
    ElMessage.warning(t('products.outOfStock'))
    return
  }
  
  cartStore.addItem(props.product, 1)
  ElMessage.success(t('cart.added', '已加入購物車'))
}
</script>

<style scoped>
.product-card {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-base);
  box-shadow: var(--shadow-sm);
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.product-image {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  background: var(--bg-secondary);
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.out-of-stock-badge {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 500;
}

.product-info {
  padding: var(--spacing-md);
}

.product-name {
  font-size: 1.125rem;
  margin-bottom: 0.25rem;
  color: var(--text-primary);
}

.product-category {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: var(--spacing-sm);
}

.product-footer {
  margin-top: var(--spacing-sm);
}

.product-price {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--primary-color);
}
</style>
