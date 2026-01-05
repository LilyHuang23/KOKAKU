# KOKAKU - 線上麵包甜點店

日式甜點與烘焙商品的電子商務平台，提供完整的線上購物體驗。

## 功能特色

### 前台功能
- 🏠 **首頁展示**：精美的產品陳列與品牌介紹
- 🛍️ **產品瀏覽**：分類篩選、搜尋功能
- 📱 **響應式設計**：支援桌面、平板、手機裝置
- 🌐 **雙語支援**：繁體中文 / English
- 🔐 **用戶認證**：
  - Email/密碼登入註冊
  - Google 社交登入
  - Facebook 社交登入
  - LINE 登入（開發中）
- 🛒 **購物車系統**：即時更新、本地儲存
- 💳 **結帳流程**：完整的訂單處理

### 後台管理
- 📊 **管理儀表板**：營運數據總覽
- 📦 **商品管理**：新增、編輯、刪除商品
- 📋 **訂單管理**：訂單狀態追蹤與更新
- 👥 **權限控制**：管理員專屬權限

### 用戶功能
- 👤 **個人資料**：查看帳戶資訊
- 📜 **訂單記錄**：完整的訂單歷史與追蹤

## 技術架構

### 前端技術棧
- **框架**: Vue 3 (Composition API with `<script setup>`)
- **建置工具**: Vite
- **路由**: Vue Router
- **狀態管理**: Pinia
- **UI 組件庫**: Element Plus
- **國際化**: Vue I18n
- **樣式**: CSS Variables + 響應式設計

### 後端/資料庫
- **認證系統**: Firebase Authentication
- **資料庫**: Cloud Firestore
- **儲存**: Firebase Storage
- **分析**: Firebase Analytics

### 付款整合
- 綠界科技 ECPay（開發中）

## 專案結構

```
KOKAKU/
├── src/
│   ├── assets/              # 靜態資源
│   │   └── styles/          # 全局樣式
│   ├── components/          # Vue 組件
│   │   ├── common/          # 通用組件 (Header, Footer)
│   │   └── product/         # 產品相關組件
│   ├── views/               # 頁面組件
│   │   ├── admin/           # 管理後台頁面
│   │   ├── Home.vue
│   │   ├── Products.vue
│   │   ├── Cart.vue
│   │   └── ...
│   ├── router/              # 路由配置
│   ├── stores/              # Pinia 狀態管理
│   │   ├── user.js          # 用戶狀態
│   │   ├── cart.js          # 購物車狀態
│   │   └── products.js      # 產品狀態
│   ├── locales/             # 多語言檔案
│   │   ├── zh-TW.json
│   │   └── en.json
│   ├── firebase/            # Firebase 配置
│   ├── App.vue              # 根組件
│   └── main.js              # 應用入口
├── public/                  # 公開資源
├── .env                     # 環境變數（不提交至 Git）
├── .env.example             # 環境變數範例
├── vite.config.js           # Vite 配置
└── package.json             # 專案依賴
```

## 開始使用

### 環境需求
- Node.js >= 16.x
- npm 或 yarn

### 安裝步驟

1. **克隆專案**
   ```bash
   git clone <repository-url>
   cd KOKAKU
   ```

2. **安裝依賴**
   ```bash
   npm install
   ```

3. **環境變數設定**
   
   複製 `.env.example` 為 `.env` 並填入您的 Firebase 配置：
   ```bash
   cp .env.example .env
   ```
   
   編輯 `.env` 檔案，填入您的 Firebase 專案資訊。

4. **啟動開發服務器**
   ```bash
   npm run dev
   ```
   
   應用將在 `http://localhost:5173` 運行

5. **建置生產版本**
   ```bash
   npm run build
   ```

## Firebase 設定

### 1. 建立 Firebase 專案
1. 前往 [Firebase Console](https://console.firebase.google.com/)
2. 建立新專案或選擇現有專案
3. 在專案設定中取得 Web 應用程式配置

### 2. 啟用認證方式
1. 進入 Authentication > Sign-in method
2. 啟用以下登入方式：
   - Email/密碼
   - Google
   - Facebook（需額外設定 Facebook App）

### 3. 設定 Firestore 資料庫
1. 進入 Firestore Database
2. 建立資料庫
3. 設定安全規則（開發階段可使用測試模式）

### 4. 資料結構

**products** 集合：
```javascript
{
  name: string,
  category: string,
  description: string,
  price: number,
  stock: number,
  image: string,
  createdAt: timestamp
}
```

**orders** 集合：
```javascript
{
  userId: string,
  items: array,
  total: number,
  shipping: object,
  paymentMethod: string,
  status: string,
  createdAt: timestamp
}
```

**users** 集合：
```javascript
{
  email: string,
  displayName: string,
  role: string,
  createdAt: timestamp
}
```

## 管理員設定

要將用戶設定為管理員：
1. 進入 Firebase Console > Firestore Database
2. 找到 `users` 集合中的用戶文件
3. 將 `role` 欄位設為 `"admin"`

## 開發指南

### 新增語言翻譯
1. 編輯 `src/locales/zh-TW.json` 和 `src/locales/en.json`
2. 添加新的翻譯鍵值對
3. 在組件中使用 `$t('key')` 或 `t('key')`

### 新增產品分類
1. 更新 `src/locales/` 中的翻譯檔案
2. 在商品表單中添加新選項

### 自訂樣式
全局樣式變數定義在 `src/assets/styles/main.css`：
- CSS Variables 控制顏色、間距、字型等
- 日式風格設計基調

## 部署

### Vercel / Netlify
1. 連接 Git 儲存庫
2. 設定環境變數
3. 部署指令：`npm run build`
4. 輸出目錄：`dist`

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

## 授權
© 2026 KOKAKU. All rights reserved.

## 貢獻
歡迎提交 Issues 和 Pull Requests！

## 聯絡方式
- Email: info@kokaku.com
- Website: [KOKAKU](https://kokaku.com)
