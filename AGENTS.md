### 色彩科學知識庫

遇到色彩科學／色度學問題時，先讀 `.colour-science/AGENTS.md` 的路由表，
再讀對應的 `.colour-science/references/*.md`。
不要憑記憶回答色彩學的常數與公式。
實作任何公式前，先查 `.colour-science/references/00-differences.md` 的 F 類
（教材有 5 處印刷錯誤會讓程式算錯）。

### 介面設計偏好

未來在此專案建構畫面時，預設採用簡單但有設計感的方向：先讓內容與操作清楚，
再用版面比例、字級層次、留白與少量鮮明色塊建立個性。
首頁的文字主導、克制編排可參考 https://benji.org/；借用設計原則，不照搬內容或版面。
延續 JamesPig 的紙白底與墨黑正文，訊號紅用於主要入口與展示，墨水藍用於批註。
維持文字對比，避免沒有用途的邊框、陰影、箭頭和裝飾。設計審視與實作記錄見 spec/design/。
需要滿版效果時，讓色塊貼齊容器邊緣；文字與閱讀內容仍保留適當內距。
以簡單、可維護的元件和樣式實作，動效只用於狀態回饋或幫助理解操作。

### 樣式實作

新增或修改介面樣式時，一律使用 Tailwind CSS utility classes，包含響應式排版、
互動狀態與自訂數值。沿用既有的設計 Token，動態樣式以完整的 class 名稱對應，
避免另寫 `<style scoped>`、自訂 CSS 選擇器或行內樣式。

### 文章工作流程

新增或整理 `content/blog/` 文章時，使用 `.agents/skills/prepare-blog-article/SKILL.md` 處理 YAML、分類、配色方向、修飾建議與 `<mark>` 重點標示。
