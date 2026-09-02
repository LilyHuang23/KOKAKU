import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAnalytics, isSupported } from 'firebase/analytics'

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
}

if (!firebaseConfig.projectId) {
    console.warn(
        '[firebase] 找不到 VITE_FIREBASE_* 環境變數，請確認專案根目錄有 .env 檔案' +
        '（可從 .env.example 複製並填入 Firebase Console 的設定值）。' +
        '登入、資料庫等功能在設定好之前都無法使用。'
    )
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize services
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

// Analytics 不是核心功能，設定不完整/不支援時不應該讓整個 App 白屏，
// 所以獨立包一層，失敗只印警告。
export let analytics = null
isSupported()
    .then((supported) => {
        if (supported && firebaseConfig.measurementId) {
            analytics = getAnalytics(app)
        }
    })
    .catch((err) => console.warn('[firebase] Analytics 初始化失敗:', err.message))

export default app
