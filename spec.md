# 規格文件 (spec.md)

## 1. 架構與選型
- **Frontend Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Vanilla CSS (CSS Modules or standard CSS)
- **State Management**: React Context + Hooks
- **AI Integration**: Groq API (TTS/STT)
- **Build Tool**: Vite
- **Package Manager**: npm

## 2. 資料模型 (Data Model)

### Word (單字)
```typescript
interface Word {
  id: string;
  text: string;       // 英文單字 (e.g., "dog")
  translation: string;// 中文翻譯 (e.g., "狗")
  category: string;   // 分類 (e.g., "Animals")
  audioUrl?: string;  // 發音檔路徑 (Optional, if pre-generated)
}
```

### Level (關卡)
```typescript
interface Level {
  id: number;         // 1-10
  backgroundImage: string; // e.g., "/assets/1.png"
  words: Word[];      // 該關卡包含的單字
}
```

### GameState (遊戲狀態)
```typescript
interface GameState {
  currentLevel: number;
  score: number;
  status: 'idle' | 'playing' | 'completed';
  currentWord?: Word; // 當前題目
}
```

## 3. 關鍵流程 (Key Flows)

### 3.1 進入遊戲
1. 用戶打開 APP。
2. 顯示歡迎畫面與「開始遊戲」按鈕。
3. 進入關卡選擇頁面 (1-10 關)。

### 3.2 關卡進行 (Game Loop)
1. 載入關卡背景與單字。
2. **模式 A (探索)**: 點擊畫面上的單字 -> 播放發音 (TTS) -> 顯示特效。
3. **模式 B (測驗)**: 
   - 系統播放單字發音 (TTS)。
   - 用戶點擊對應單字。
   - 正確: 發光、震動、加分。
   - 錯誤: 提示音、震動。
4. 完成所有單字或達到目標 -> 顯示結算 -> 下一關。

## 4. 系統脈絡圖 (Context Diagram)
[User] <-> [Web App (React)] <-> [Groq API (AI TTS/STT)]

## 5. 模組關係圖 (Frontend)
- **App**: Main Container
- **Router**: Navigation
- **Pages**:
  - Home
  - LevelSelect
  - GameBoard
- **Components**:
  - WordButton (單字按鈕)
  - EffectLayer (特效層)
  - AudioPlayer (音效播放)
- **Services**:
  - AIService (Groq API wrapper)
  - DataService (Load CSV/Assets)

## 6. 部署概觀
- Static Web Hosting (e.g., Vercel, Netlify, or Local Server)
