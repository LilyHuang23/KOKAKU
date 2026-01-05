import { defineStore } from 'pinia'
import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, query, where } from 'firebase/firestore'
import { db } from '@/firebase/config'

export const useProductStore = defineStore('products', {
    state: () => ({
        products: [],
        loading: false,
        error: null,
        selectedCategory: 'all'
    }),

    getters: {
        filteredProducts: (state) => {
            if (state.selectedCategory === 'all') {
                return state.products
            }
            return state.products.filter(p => p.category === state.selectedCategory)
        },

        categories: (state) => {
            const cats = new Set(state.products.map(p => p.category))
            return ['all', ...Array.from(cats)]
        }
    },

    actions: {
        async fetchProducts() {
            this.loading = true
            this.error = null
            try {
                const querySnapshot = await getDocs(collection(db, 'products'))
                this.products = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }))
            } catch (error) {
                this.error = error.message
                console.error('Error fetching products:', error)
            } finally {
                this.loading = false
            }
        },

        async getProductById(id) {
            try {
                const docRef = doc(db, 'products', id)
                const docSnap = await getDoc(docRef)
                if (docSnap.exists()) {
                    return { id: docSnap.id, ...docSnap.data() }
                }
                return null
            } catch (error) {
                console.error('Error getting product:', error)
                return null
            }
        },

        async addProduct(productData) {
            this.loading = true
            try {
                const docRef = await addDoc(collection(db, 'products'), {
                    ...productData,
                    createdAt: new Date()
                })
                await this.fetchProducts()
                return docRef.id
            } catch (error) {
                this.error = error.message
                throw error
            } finally {
                this.loading = false
            }
        },

        async updateProduct(id, productData) {
            this.loading = true
            try {
                const docRef = doc(db, 'products', id)
                await updateDoc(docRef, {
                    ...productData,
                    updatedAt: new Date()
                })
                await this.fetchProducts()
            } catch (error) {
                this.error = error.message
                throw error
            } finally {
                this.loading = false
            }
        },

        async deleteProduct(id) {
            this.loading = true
            try {
                await deleteDoc(doc(db, 'products', id))
                await this.fetchProducts()
            } catch (error) {
                this.error = error.message
                throw error
            } finally {
                this.loading = false
            }
        },

        setCategory(category) {
            this.selectedCategory = category
        }
    }
})
