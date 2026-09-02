import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAnalytics, isSupported } from 'firebase/analytics'

// .trim() 是為了防呆：貼 GitHub Secrets 或 .env 時很容易不小心
// 連結尾的換行/空白一起帶進來，Firebase 會把它當成 key 的一部分，
// 導致明明值是對的卻還是被判定成 invalid-api-key。
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim(),
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim(),
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim(),
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim(),
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim(),
    appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim(),
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID?.trim()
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
