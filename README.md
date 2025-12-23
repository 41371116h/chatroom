# 即時聊天室 - Next.js + Firebase

這是一個使用 Next.js 和 Firebase Realtime Database 建立的即時聊天室應用程式。

## 功能特色

- 使用者名稱輸入功能
- 即時訊息傳送與接收
- 自動捲動到最新訊息
- 訊息時間戳顯示
- 響應式設計，支援桌面與行動裝置
- 使用 Tailwind CSS 打造美觀介面

## 技術棧

- **框架**: Next.js 15 (App Router)
- **語言**: TypeScript
- **資料庫**: Firebase Realtime Database
- **樣式**: Tailwind CSS
- **即時通訊**: Firebase SDK

## 專案結構

```
chatroom/
├── app/
│   ├── page.tsx              # 首頁：使用者名稱輸入
│   └── chat/
│       └── page.tsx          # 聊天室頁面
├── components/
│   ├── MessageList.tsx       # 訊息列表組件
│   └── MessageInput.tsx      # 訊息輸入組件
├── lib/
│   ├── firebase.ts           # Firebase 初始化設定
│   └── types.ts              # TypeScript 型別定義
├── .env.local                # 環境變數（需自行建立）
└── .env.local.example        # 環境變數範本
```

## 安裝與設定

### 1. 安裝依賴套件

```bash
npm install
```

### 2. 設定 Firebase

#### 步驟 1: 建立 Firebase 專案

1. 前往 [Firebase Console](https://console.firebase.google.com/)
2. 點擊「新增專案」
3. 輸入專案名稱並完成設定流程

#### 步驟 2: 建立 Realtime Database

1. 在 Firebase Console 中，選擇您的專案
2. 點擊左側選單的「Realtime Database」
3. 點擊「建立資料庫」
4. 選擇資料庫位置（建議選擇 asia-southeast1）
5. 選擇安全性規則模式：
   - **測試模式**：允許所有讀寫（適合開發測試）
   - **鎖定模式**：拒絕所有讀寫（需手動設定規則）

#### 步驟 3: 取得 Firebase 設定

1. 在 Firebase Console 中，點擊專案設定（齒輪圖示）
2. 向下捲動到「您的應用程式」區域
3. 點擊「</>」圖示新增 Web 應用程式
4. 輸入應用程式名稱，然後點擊「註冊應用程式」
5. 複製 Firebase SDK 設定程式碼中的設定物件

#### 步驟 4: 設定環境變數

1. 複製 `.env.local.example` 為 `.env.local`：

```bash
cp .env.local.example .env.local
```

2. 開啟 `.env.local` 檔案，填入您的 Firebase 設定值：

```env
NEXT_PUBLIC_FIREBASE_API_KEY=你的_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=你的_專案ID.firebaseapp.com
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://你的_專案ID-default-rtdb.firebaseio.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=你的_專案ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=你的_專案ID.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=你的_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=你的_APP_ID
```

**重要提醒**: `.env.local` 檔案已加入 `.gitignore`，不會被提交到 Git。請勿將此檔案公開分享。

#### 步驟 5: 設定安全性規則（選用但建議）

在 Firebase Console 的 Realtime Database 頁面，點擊「規則」分頁，可以設定以下規則：

```json
{
  "rules": {
    "messages": {
      ".read": true,
      ".write": true
    }
  }
}
```

**注意**: 以上規則允許所有人讀寫，僅適合開發測試。生產環境建議搭配 Firebase Authentication 設定更嚴格的規則。

## 執行專案

### 開發模式

```bash
npm run dev
```

開啟瀏覽器，前往 [http://localhost:3000](http://localhost:3000)

### 建置生產版本

```bash
npm run build
npm run start
```

## 使用說明

1. **輸入使用者名稱**：在首頁輸入您的名稱（1-20 個字元）
2. **進入聊天室**：點擊「進入聊天室」按鈕
3. **發送訊息**：在底部輸入框輸入訊息，按下「發送」或使用 Ctrl+Enter 快捷鍵
4. **即時接收**：所有連線使用者的訊息會即時顯示
5. **登出**：點擊右上角「登出」按鈕返回首頁

## 主要功能實作

### Firebase Realtime Database 整合

- 使用 `onValue()` 監聽即時訊息更新
- 使用 `push()` 寫入新訊息到資料庫
- 使用 `query()` 和 `limitToLast()` 限制載入最新 100 則訊息
- 自動依時間戳排序訊息

### 使用者體驗優化

- 自動捲動到最新訊息
- 訊息發送時的載入狀態
- 自己與他人訊息的視覺區分
- 響應式設計，支援各種螢幕尺寸

## 資料庫結構

```
messages/
  ├── -MessageID1/
  │   ├── username: "使用者名稱"
  │   ├── text: "訊息內容"
  │   └── timestamp: 1234567890
  ├── -MessageID2/
  │   └── ...
```

## 常見問題

### Q: 訊息無法發送或接收？

A: 請檢查：
1. `.env.local` 檔案中的 Firebase 設定是否正確
2. Firebase Realtime Database 是否已建立
3. 安全性規則是否允許讀寫
4. 瀏覽器控制台是否有錯誤訊息

### Q: 如何清空聊天紀錄？

A: 前往 Firebase Console > Realtime Database，手動刪除 `messages` 節點下的資料。

### Q: 如何部署到生產環境？

A: 建議使用 [Vercel](https://vercel.com) 部署：
1. 將專案推送到 GitHub
2. 在 Vercel 匯入專案
3. 在 Vercel 專案設定中加入環境變數
4. 部署完成

## 進階功能建議

- 新增 Firebase Authentication 實作使用者認證
- 實作訊息刪除功能
- 新增圖片上傳功能
- 實作聊天室多房間功能
- 新增已讀/未讀狀態
- 實作使用者線上狀態顯示

## 授權

MIT License

## 相關資源

- [Next.js 官方文件](https://nextjs.org/docs)
- [Firebase 官方文件](https://firebase.google.com/docs)
- [Tailwind CSS 文件](https://tailwindcss.com/docs)
