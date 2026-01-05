<template>
  <div class="admin-products-page">
    <Header />
    
    <div class="container py-4">
      <div class="page-header flex-between mb-4">
        <h1 class="page-title">{{ $t('admin.products') }}</h1>
        <el-button type="primary" @click="openAddDialog">
          <el-icon><Plus /></el-icon>
          {{ $t('admin.addProduct') }}
        </el-button>
      </div>

      <el-table :data="productStore.products" v-loading="productStore.loading">
        <el-table-column :label="$t('admin.image')" width="100">
          <template #default="{ row }">
            <img :src="row.image || placeholderImage" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;" />
          </template>
        </el-table-column>

        <el-table-column :label="$t('admin.productName')" prop="name" />

        <el-table-column :label="$t('admin.category')" width="120">
          <template #default="{ row }">
            {{ $t(`products.categories.${row.category}`) }}
          </template>
        </el-table-column>

        <el-table-column :label="$t('admin.price')" width="100">
          <template #default="{ row }">
            ${{ row.price }}
          </template>
        </el-table-column>

        <el-table-column :label="$t('admin.stock')" width="100" prop="stock" />

        <el-table-column :label="$t('common.edit', '操作')" width="180">
          <template #default="{ row }">
            <el-button size="small" @click="openEditDialog(row)">
              {{ $t('common.edit') }}
            </el-button>
            <el-button size="small" type="danger" @click="handleDelete(row)">
              {{ $t('common.delete') }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- Add/Edit Product Dialog -->
    <el-dialog 
      v-model="dialogVisible" 
      :title="isEditing ? $t('admin.editProduct') : $t('admin.addProduct')"
      width="600px"
    >
      <el-form :model="productForm" label-position="top">
        <el-form-item :label="$t('admin.productName')">
          <el-input v-model="productForm.name" />
        </el-form-item>

        <el-form-item :label="$t('admin.category')">
          <el-select v-model="productForm.category" style="width: 100%">
            <el-option label="麵包" value="bread" />
            <el-option label="甜點" value="dessert" />
            <el-option label="蛋糕" value="cake" />
            <el-option label="糕點" value="pastry" />
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('admin.description')">
          <el-input v-model="productForm.description" type="textarea" :rows="3" />
        </el-form-item>

        <el-form-item :label="$t('admin.price')">
          <el-input-number v-model="productForm.price" :min="0" :step="10" />
        </el-form-item>

        <el-form-item :label="$t('admin.stock')">
          <el-input-number v-model="productForm.stock" :min="0" />
        </el-form-item>

        <el-form-item :label="$t('admin.image') + ' URL'">
          <el-input v-model="productForm.image" placeholder="https://..." />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">{{ $t('admin.cancel') }}</el-button>
        <el-button type="primary" @click="handleSave" :loading="saving">
          {{ $t('admin.save') }}
        </el-button>
      </template>
    </el-dialog>

    <Footer />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useProductStore } from '@/stores/products'
import { ElMessage, ElMessageBox } from 'element-plus'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { Plus } from '@element-plus/icons-vue'

const productStore = useProductStore()
const dialogVisible = ref(false)
const isEditing = ref(false)
const saving = ref(false)
const editingId = ref(null)
const placeholderImage = 'https://via.placeholder.com/60x60?text=Product'

const productForm = reactive({
  name: '',
  category: 'bread',
  description: '',
  price: 0,
  stock: 0,
  image: ''
})

const resetForm = () => {
  productForm.name = ''
  productForm.category = 'bread'
  productForm.description = ''
  productForm.price = 0
  productForm.stock = 0
  productForm.image = ''
}

const openAddDialog = () => {
  resetForm()
  isEditing.value = false
  dialogVisible.value = true
}

const openEditDialog = (product) => {
  Object.assign(productForm, product)
  editingId.value = product.id
  isEditing.value = true
  dialogVisible.value = true
}

const handleSave = async () => {
  saving.value = true
  try {
    if (isEditing.value) {
      await productStore.updateProduct(editingId.value, { ...productForm })
      ElMessage.success('商品更新成功')
    } else {
      await productStore.addProduct({ ...productForm })
      ElMessage.success('商品新增成功')
    }
    dialogVisible.value = false
    resetForm()
  } catch (error) {
    ElMessage.error('操作失敗：' + error.message)
  } finally {
    saving.value = false
  }
}

const handleDelete = async (product) => {
  try {
    await ElMessageBox.confirm('確定要刪除此商品嗎？', '警告', {
      confirmButtonText: '確定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await productStore.deleteProduct(product.id)
    ElMessage.success('商品刪除成功')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('刪除失敗：' + error.message)
    }
  }
}

onMounted(async () => {
  if (productStore.products.length === 0) {
    await productStore.fetchProducts()
  }
})
</script>

<style scoped>
.page-header {
  margin-bottom: var(--spacing-md);
}

.page-title {
  margin: 0;
}
</style>
