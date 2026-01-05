<template>
  <div class="admin-dashboard">
    <Header />
    
    <div class="container py-4">
      <h1 class="page-title">{{ $t('admin.dashboard') }}</h1>

      <div class="admin-nav mb-4">
        <el-button-group>
          <el-button type="primary" @click="$router.push('/admin/products')">
            {{ $t('admin.products') }}
          </el-button>
          <el-button type="primary" @click="$router.push('/admin/orders')">
            {{ $t('admin.orders') }}
          </el-button>
        </el-button-group>
      </div>

      <div class="stats-grid">
        <el-card class="stat-card">
          <div class="stat-content">
            <el-icon :size="32" color="#409EFF"><ShoppingBag /></el-icon>
            <div>
              <div class="stat-value">{{ stats.totalProducts }}</div>
              <div class="stat-label">總商品數</div>
            </div>
          </div>
        </el-card>

        <el-card class="stat-card">
          <div class="stat-content">
            <el-icon :size="32" color="#67C23A"><Document /></el-icon>
            <div>
              <div class="stat-value">{{ stats.totalOrders }}</div>
              <div class="stat-label">總訂單數</div>
            </div>
          </div>
        </el-card>

        <el-card class="stat-card">
          <div class="stat-content">
            <el-icon :size="32" color="#E6A23C"><Coin /></el-icon>
            <div>
              <div class="stat-value">${{ stats.totalRevenue }}</div>
              <div class="stat-label">總營收</div>
            </div>
          </div>
        </el-card>

        <el-card class="stat-card">
          <div class="stat-content">
            <el-icon :size="32" color="#F56C6C"><User /></el-icon>
            <div>
              <div class="stat-value">{{ stats.pendingOrders }}</div>
              <div class="stat-label">待處理訂單</div>
            </div>
          </div>
        </el-card>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '@/firebase/config'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { ShoppingBag, Document, Coin, User } from '@element-plus/icons-vue'

const stats = ref({
  totalProducts: 0,
  totalOrders: 0,
  totalRevenue: 0,
  pendingOrders: 0
})

onMounted(async () => {
  try {
    // Fetch products count
    const productsSnapshot = await getDocs(collection(db, 'products'))
    stats.value.totalProducts = productsSnapshot.size

    // Fetch orders
    const ordersSnapshot = await getDocs(collection(db, 'orders'))
    stats.value.totalOrders = ordersSnapshot.size

    // Calculate revenue and pending orders
    let revenue = 0
    let pending = 0
    ordersSnapshot.forEach(doc => {
      const order = doc.data()
      revenue += order.total || 0
      if (order.status === 'pending') pending++
    })
    
    stats.value.totalRevenue = revenue
    stats.value.pendingOrders = pending
  } catch (error) {
    console.error('Error fetching stats:', error)
  }
})
</script>

<style scoped>
.page-title {
  margin-bottom: var(--spacing-lg);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.stat-card {
  background: var(--bg-primary);
}

.stat-content {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.stat-value {
  font-size: 2rem;
  font-weight: 600;
  color: var(--text-primary);
}

.stat-label {
  color: var(--text-secondary);
  font-size: 0.875rem;
}
</style>
