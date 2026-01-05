<template>
  <div class="orders-page">
    <Header />
    
    <div class="container py-4">
      <h1 class="page-title">{{ $t('orders.title') }}</h1>

      <div v-if="loading" class="loading">
        <el-icon class="is-loading" :size="32"><Loading /></el-icon>
      </div>

      <div v-else-if="orders.length === 0" class="empty-state text-center py-5">
        <p>{{ $t('orders.noOrders', '您還沒有任何訂單') }}</p>
        <el-button type="primary" @click="$router.push('/products')" class="mt-3">
          {{ $t('cart.continueShopping') }}
        </el-button>
      </div>

      <div v-else>
        <el-table :data="orders" style="width: 100%">
          <el-table-column :label="$t('orders.orderNumber')" width="200">
            <template #default="{ row }">
              #{{ row.id.substring(0, 8) }}
            </template>
          </el-table-column>

          <el-table-column :label="$t('orders.date')" width="180">
            <template #default="{ row }">
              {{ formatDate(row.createdAt) }}
            </template>
          </el-table-column>

          <el-table-column :label="$t('orders.status')">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)">
                {{ $t(`orders.statuses.${row.status}`) }}
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column :label="$t('orders.total')" width="120">
            <template #default="{ row }">
              ${{ row.total }}
            </template>
          </el-table-column>

          <el-table-column :label="$t('orders.viewDetails', '操作')" width="150">
            <template #default="{ row }">
              <el-button size="small" @click="viewOrderDetails(row)">
                {{ $t('orders.viewDetails') }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <!-- Order Details Dialog -->
    <el-dialog v-model="detailsDialogVisible" title="訂單詳情" width="600px">
      <div v-if="selectedOrder">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="訂單編號">
            #{{ selectedOrder.id.substring(0, 8) }}
          </el-descriptions-item>
          <el-descriptions-item label="日期">
            {{ formatDate(selectedOrder.createdAt) }}
          </el-descriptions-item>
          <el-descriptions-item label="狀態">
            <el-tag :type="getStatusType(selectedOrder.status)">
              {{ $t(`orders.statuses.${selectedOrder.status}`) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="總金額">
            ${{ selectedOrder.total }}
          </el-descriptions-item>
          <el-descriptions-item label="收件人" :span="2">
            {{ selectedOrder.shipping?.name }}
          </el-descriptions-item>
          <el-descriptions-item label="電話" :span="2">
            {{ selectedOrder.shipping?.phone }}
          </el-descriptions-item>
          <el-descriptions-item label="地址" :span="2">
            {{ selectedOrder.shipping?.address }}
          </el-descriptions-item>
        </el-descriptions>

        <h4 class="mt-4 mb-2">訂單商品</h4>
        <el-table :data="selectedOrder.items">
          <el-table-column label="商品" prop="name" />
          <el-table-column label="數量" prop="quantity" width="80" />
          <el-table-column label="單價" width="100">
            <template #default="{ row }">
              ${{ row.price }}
            </template>
          </el-table-column>
          <el-table-column label="小計" width="100">
            <template #default="{ row }">
              ${{ row.price * row.quantity }}
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-dialog>

    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore'
import { db } from '@/firebase/config'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { Loading } from '@element-plus/icons-vue'

const userStore = useUserStore()
const orders = ref([])
const loading = ref(true)
const detailsDialogVisible = ref(false)
const selectedOrder = ref(null)

const formatDate = (timestamp) => {
  if (!timestamp) return ''
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
  return date.toLocaleDateString('zh-TW')
}

const getStatusType = (status) => {
  const types = {
    pending: '',
    processing: 'warning',
    shipped: 'info',
    delivered: 'success',
    cancelled: 'danger'
  }
  return types[status] || ''
}

const viewOrderDetails = (order) => {
  selectedOrder.value = order
  detailsDialogVisible.value = true
}

onMounted(async () => {
  try {
    const q = query(
      collection(db, 'orders'),
      where('userId', '==', userStore.user.uid),
      orderBy('createdAt', 'desc')
    )
    
    const querySnapshot = await getDocs(q)
    orders.value = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (error) {
    console.error('Error fetching orders:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.page-title {
  margin-bottom: var(--spacing-lg);
}

.empty-state {
  color: var(--text-secondary);
}
</style>
