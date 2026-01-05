<template>
  <div class="admin-orders-page">
    <Header />
    
    <div class="container py-4">
      <h1 class="page-title mb-4">{{ $t('admin.orders') }}</h1>

      <el-table :data="orders" v-loading="loading">
        <el-table-column :label="$t('orders.orderNumber')" width="180">
          <template #default="{ row }">
            #{{ row.id.substring(0, 8) }}
          </template>
        </el-table-column>

        <el-table-column :label="$t('orders.date')" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>

        <el-table-column label="客戶" width="200">
          <template #default="{ row }">
            {{ row.shipping?.name || 'N/A' }}
          </template>
        </el-table-column>

        <el-table-column :label="$t('orders.status')" width="150">
          <template #default="{ row }">
            <el-select 
              :model-value="row.status"
              @change="(val) => updateOrderStatus(row.id, val)"
              size="small"
            >
              <el-option label="待處理" value="pending" />
              <el-option label="處理中" value="processing" />
              <el-option label="已出貨" value="shipped" />
              <el-option label="已送達" value="delivered" />
              <el-option label="已取消" value="cancelled" />
            </el-select>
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

    <!-- Order Details Dialog -->
    <el-dialog v-model="detailsDialogVisible" title="訂單詳情" width="700px">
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
          <el-descriptions-item label="Email" :span="2">
            {{ selectedOrder.shipping?.email }}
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
import { collection, getDocs, doc, updateDoc, orderBy, query } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { ElMessage } from 'element-plus'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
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

const updateOrderStatus = async (orderId, newStatus) => {
  try {
    const orderRef = doc(db, 'orders', orderId)
    await updateDoc(orderRef, { status: newStatus })
    
    // Update local data
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.status = newStatus
    }
    
    ElMessage.success('訂單狀態更新成功')
  } catch (error) {
    ElMessage.error('更新失敗：' + error.message)
  }
}

const fetchOrders = async () => {
  try {
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'))
    const querySnapshot = await getDocs(q)
    orders.value = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (error) {
    console.error('Error fetching orders:', error)
    ElMessage.error('載入訂單失敗')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchOrders()
})
</script>

<style scoped>
.page-title {
  margin: 0;
}
</style>
