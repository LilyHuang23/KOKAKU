<template>
  <div class="profile-page">
    <Header />
    
    <div class="container py-4">
      <h1 class="page-title">{{ $t('profile.title') }}</h1>

      <el-card>
        <div class="profile-info">
          <div class="avatar-section">
            <el-avatar :size="100" :src="userStore.user?.photoURL">
              <el-icon :size="50"><User /></el-icon>
            </el-avatar>
          </div>

          <div class="info-section">
            <h3>{{ userStore.displayName }}</h3>
            <p>{{ userStore.user?.email }}</p>
            
            <div class="profile-details mt-4">
              <el-descriptions :column="1" border>
                <el-descriptions-item label="UID">
                  {{ userStore.user?.uid }}
                </el-descriptions-item>
                <el-descriptions-item label="角色">
                  {{ userStore.isAdmin ? '管理員' : '一般用戶' }}
                </el-descriptions-item>
                <el-descriptions-item label="註冊日期">
                  {{ formatDate(userStore.user?.metadata?.creationTime) }}
                </el-descriptions-item>
              </el-descriptions>
            </div>

            <div class="action-buttons mt-4">
              <el-button type="primary" @click="$router.push('/orders')">
                {{ $t('nav.orders') }}
              </el-button>
              <el-button @click="handleLogout">
                {{ $t('nav.logout') }}
              </el-button>
            </div>
          </div>
        </div>
      </el-card>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { User } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A'
  return new Date(timestamp).toLocaleDateString('zh-TW')
}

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
.page-title {
  margin-bottom: var(--spacing-lg);
}

.profile-info {
  display: flex;
  gap: var(--spacing-xl);
  align-items: flex-start;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.info-section {
  flex: 1;
}

.info-section h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.info-section p {
  color: var(--text-secondary);
}

.action-buttons {
  display: flex;
  gap: var(--spacing-sm);
}

@media (max-width: 768px) {
  .profile-info {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
