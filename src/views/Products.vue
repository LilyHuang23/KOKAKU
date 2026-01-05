<template>
  <div class="products-page">
    <Header />
    
    <div class="container py-4">
      <h1 class="page-title">{{ $t('products.title') }}</h1>

      <!-- Filters -->
      <div class="filters mb-4">
        <el-input
          v-model="searchQuery"
          :placeholder="$t('products.search')"
          class="search-input"
          clearable
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>

        <div class="category-filters">
          <el-button
            v-for="cat in categories"
            :key="cat"
            :type="selectedCategory === cat ? 'primary' : ''"
            @click="selectCategory(cat)"
          >
            {{ $t(`products.categories.${cat}`) }}
          </el-button>
        </div>
      </div>

      <!-- Products Grid -->
      <div v-if="productStore.loading" class="loading">
        <el-icon class="is-loading" :size="32"><Loading /></el-icon>
      </div>

      <div v-else-if="filteredProducts.length" class="grid grid-3">
        <ProductCard 
          v-for="product in filteredProducts" 
          :key="product.id" 
          :product="product" 
        />
      </div>

      <div v-else class="empty-state text-center py-5">
        <p>{{ $t('common.noProducts', '找不到商品') }}</p>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useProductStore } from '@/stores/products'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import ProductCard from '@/components/product/ProductCard.vue'
import { Search, Loading } from '@element-plus/icons-vue'

const productStore = useProductStore()
const searchQuery = ref('')
const selectedCategory = ref('all')

const categories = computed(() => productStore.categories)

const filteredProducts = computed(() => {
  let products = productStore.filteredProducts
  
  if (searchQuery.value) {
    products = products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }
  
  return products
})

const selectCategory = (category) => {
  selectedCategory.value = category
  productStore.setCategory(category)
}

onMounted(async () => {
  if (productStore.products.length === 0) {
    await productStore.fetchProducts()
  }
})
</script>

<style scoped>
.page-title {
  margin-bottom: var(--spacing-lg);
}

.filters {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.search-input {
  max-width: 400px;
}

.category-filters {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.empty-state {
  color: var(--text-secondary);
  font-size: 1.125rem;
}

@media (max-width: 768px) {
  .filters {
    gap: var(--spacing-sm);
  }

  .search-input {
    max-width: 100%;
  }

  .category-filters {
    gap: 0.5rem;
  }

  .category-filters .el-button {
    font-size: 0.875rem;
    padding: 0.5rem 0.75rem;
  }
}
</style>
