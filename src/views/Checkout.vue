<template>
  <div class="checkout-page">
    <Header />
    
    <div class="container py-4">
      <h1 class="page-title">{{ $t('checkout.title') }}</h1>

      <div class="checkout-content">
        <!-- Shipping Information Form -->
        <div class="checkout-form">
          <el-card class="mb-4">
            <h3 class="mb-3">{{ $t('checkout.shippingInfo') }}</h3>
            
            <el-form :model="shippingForm" label-position="top">
              <el-form-item :label="$t('checkout.name')">
                <el-input v-model="shippingForm.name" />
              </el-form-item>

              <el-form-item :label="$t('checkout.email')">
                <el-input v-model="shippingForm.email" type="email" />
              </el-form-item>

              <el-form-item :label="$t('checkout.phone')">
                <el-input v-model="shippingForm.phone" />
              </el-form-item>

              <el-form-item :label="$t('checkout.address')">
                <el-input 
                  v-model="shippingForm.address" 
                  type="textarea"
                  :rows="3"
                />
              </el-form-item>
            </el-form>
          </el-card>

          <el-card>
            <h3 class="mb-3">{{ $t('checkout.paymentMethod') }}</h3>
            
            <el-radio-group v-model="paymentMethod">
              <el-radio label="credit_card">信用卡</el-radio>
              <el-radio label="atm">ATM 轉帳</el-radio>
              <el-radio label="cvs">超商取貨付款</el-radio>
            </el-radio-group>
          </el-card>
        </div>

        <!-- Order Summary -->
        <div class="order-summary-section">
          <el-card>
            <h3 class="mb-3">{{ $t('checkout.orderSummary') }}</h3>
            
            <div class="order-items mb-3">
              <div 
                v-for="item in cartStore.items" 
                :key="item.id"
                class="order-item"
              >
                <span>{{ item.name }} × {{ item.quantity }}</span>
                <span>${{ item.price * item.quantity }}</span>
              </div>
            </div>

            <div class="summary-total">
              <div class="total-row">
                <span>{{ $t('cart.total') }}</span>
                <span class="total-price">${{ cartStore.total }}</span>
              </div>
            </div>

            <el-button 
              type="primary" 
              size="large"
              class="place-order-btn"
              :loading="submitting"
              @click="handlePlaceOrder"
            >
              {{ $t('checkout.placeOrder') }}
            </el-button>
          </el-card>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { ElMessage } from 'element-plus'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

const submitting = ref(false)
const paymentMethod = ref('credit_card')

const shippingForm = reactive({
  name: '',
  email: userStore.user?.email || '',
  phone: '',
  address: ''
})

const handlePlaceOrder = async () => {
  // Validate form
  if (!shippingForm.name || !shippingForm.email || !shippingForm.phone || !shippingForm.address) {
    ElMessage.warning('請填寫完整的配送資訊')
    return
  }

  submitting.value = true

  try {
    // Create order in Firestore
    const orderData = {
      userId: userStore.user.uid,
      items: cartStore.items,
      total: cartStore.total,
      shipping: { ...shippingForm },
      paymentMethod: paymentMethod.value,
      status: 'pending',
      createdAt: new Date()
    }

    const docRef = await addDoc(collection(db, 'orders'), orderData)
    
    // Clear cart
    cartStore.clearCart()
    
    // Show success message
    ElMessage.success('訂單已成立！')
    
    // Redirect to orders page
    router.push('/orders')
  } catch (error) {
    console.error('Error placing order:', error)
    ElMessage.error('訂單建立失敗：' + error.message)
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.page-title {
  margin-bottom: var(--spacing-lg);
}

.checkout-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: var(--spacing-xl);
  align-items: start;
}

.order-items {
  border-top: 1px solid var(--border-color);
  padding-top: var(--spacing-md);
}

.order-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
  color: var(--text-secondary);
}

.summary-total {
  border-top: 2px solid var(--border-color);
  padding-top: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.total-price {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--primary-color);
}

.place-order-btn {
  width: 100%;
}

@media (max-width: 968px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }
}
</style>
