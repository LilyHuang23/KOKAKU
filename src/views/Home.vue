<template>
  <div class="home-page">
    <Header />
    
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">{{ $t('home.hero.title') }}</h1>
          <p class="hero-subtitle">{{ $t('home.hero.subtitle') }}</p>
          <el-button type="primary" size="large" @click="$router.push('/products')">
            {{ $t('home.hero.cta') }}
          </el-button>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-section py-5">
      <div class="container">
        <h2 class="section-title text-center mb-4">{{ $t('home.featured') }}</h2>
        
        <div v-if="productStore.loading" class="loading">
          <el-icon class="is-loading" :size="32"><Loading /></el-icon>
        </div>
        
        <div v-else-if="featuredProducts.length" class="grid grid-4">
          <ProductCard 
            v-for="product in featuredProducts" 
            :key="product.id" 
            :product="product" 
          />
        </div>

        <div v-else class="text-center">
          <p>{{ $t('common.noProducts', '暫無商品') }}</p>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="about-section py-5">
      <div class="container">
        <div class="about-content">
          <h2 class="section-title">{{ $t('home.about.title') }}</h2>
          <p class="about-text">{{ $t('home.about.description') }}</p>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useProductStore } from '@/stores/products'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import ProductCard from '@/components/product/ProductCard.vue'
import { Loading } from '@element-plus/icons-vue'

const productStore = useProductStore()

const featuredProducts = computed(() => {
  return productStore.products.slice(0, 8)
})

onMounted(async () => {
  if (productStore.products.length === 0) {
    await productStore.fetchProducts()
  }
})
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, var(--primary-light) 0%, var(--bg-accent) 100%);
  padding: 6rem 0;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3.5rem;
  color: var(--primary-color);
  margin-bottom: var(--spacing-md);
  letter-spacing: 0.1em;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: var(--text-secondary);
  margin-bottom: var(--spacing-xl);
}

.featured-section {
  background: var(--bg-primary);
}

.about-section {
  background: var(--bg-secondary);
}

.section-title {
  color: var(--text-primary);
}

.about-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.about-text {
  font-size: 1.125rem;
  color: var(--text-secondary);
  line-height: 1.8;
}

@media (max-width: 768px) {
  .hero {
    padding: 4rem 0;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.125rem;
  }
}
</style>
