import { defineStore } from 'pinia'
import { auth } from '@/firebase/config'
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    GoogleAuthProvider,
    FacebookAuthProvider,
    signInWithPopup
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '@/firebase/config'

export const useUserStore = defineStore('user', {
    state: () => ({
        user: null,
        userProfile: null,
        loading: false,
        error: null
    }),

    getters: {
        isAuthenticated: (state) => !!state.user,
        isAdmin: (state) => state.userProfile?.role === 'admin',
        displayName: (state) => state.user?.displayName || state.user?.email || 'User'
    },

    actions: {
        async initAuth() {
            return new Promise((resolve) => {
                onAuthStateChanged(auth, async (user) => {
                    this.user = user
                    if (user) {
                        await this.fetchUserProfile(user.uid)
                    } else {
                        this.userProfile = null
                    }
                    resolve(user)
                })
            })
        },

        async fetchUserProfile(uid) {
            try {
                const docRef = doc(db, 'users', uid)
                const docSnap = await getDoc(docRef)
                if (docSnap.exists()) {
                    this.userProfile = docSnap.data()
                }
            } catch (error) {
                console.error('Error fetching user profile:', error)
            }
        },

        async login(email, password) {
            this.loading = true
            this.error = null
            try {
                const userCredential = await signInWithEmailAndPassword(auth, email, password)
                this.user = userCredential.user
                await this.fetchUserProfile(userCredential.user.uid)
                return userCredential.user
            } catch (error) {
                this.error = error.message
                throw error
            } finally {
                this.loading = false
            }
        },

        async register(email, password, additionalInfo = {}) {
            this.loading = true
            this.error = null
            try {
                const userCredential = await createUserWithEmailAndPassword(auth, email, password)
                const user = userCredential.user

                // Create user profile in Firestore
                await setDoc(doc(db, 'users', user.uid), {
                    email: user.email,
                    role: 'user',
                    createdAt: new Date(),
                    ...additionalInfo
                })

                this.user = user
                await this.fetchUserProfile(user.uid)
                return user
            } catch (error) {
                this.error = error.message
                throw error
            } finally {
                this.loading = false
            }
        },

        async loginWithGoogle() {
            this.loading = true
            this.error = null
            try {
                const provider = new GoogleAuthProvider()
                const result = await signInWithPopup(auth, provider)
                this.user = result.user

                // Check if user profile exists, if not create one
                const userDoc = await getDoc(doc(db, 'users', result.user.uid))
                if (!userDoc.exists()) {
                    await setDoc(doc(db, 'users', result.user.uid), {
                        email: result.user.email,
                        displayName: result.user.displayName,
                        photoURL: result.user.photoURL,
                        role: 'user',
                        createdAt: new Date()
                    })
                }

                await this.fetchUserProfile(result.user.uid)
                return result.user
            } catch (error) {
                this.error = error.message
                throw error
            } finally {
                this.loading = false
            }
        },

        async loginWithFacebook() {
            this.loading = true
            this.error = null
            try {
                const provider = new FacebookAuthProvider()
                const result = await signInWithPopup(auth, provider)
                this.user = result.user

                // Check if user profile exists, if not create one
                const userDoc = await getDoc(doc(db, 'users', result.user.uid))
                if (!userDoc.exists()) {
                    await setDoc(doc(db, 'users', result.user.uid), {
                        email: result.user.email,
                        displayName: result.user.displayName,
                        photoURL: result.user.photoURL,
                        role: 'user',
                        createdAt: new Date()
                    })
                }

                await this.fetchUserProfile(result.user.uid)
                return result.user
            } catch (error) {
                this.error = error.message
                throw error
            } finally {
                this.loading = false
            }
        },

        async logout() {
            this.loading = true
            try {
                await signOut(auth)
                this.user = null
                this.userProfile = null
            } catch (error) {
                this.error = error.message
                throw error
            } finally {
                this.loading = false
            }
        }
    }
})
