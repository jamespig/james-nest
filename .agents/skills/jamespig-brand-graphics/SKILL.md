---
name: jamespig-brand-graphics
description: 設計或審查 JamesPig 藝術指導、原始 Logo、手寫註解、輔助圖形與材質。
---

# JamesPig brand graphics

來源為 Obsidian「學習筆記／JamesPig CIS 品牌識別系統 1」，CIS v2.0（2026-12-20）。

- Swiss Modernism 提供精準網格、左對齊與留白。
- Neo-Brutalism 提供醒目紅字、字級對比、實線或局部硬陰影。
- Experimental Editorial 以出版物、索引、圖說、紙材和拼貼組織表現。
- Handwritten Accent 以少量墨水藍圈選、底線、箭頭與短註解呈現思考。紅色可用於明確的修正及強調。

直角是基礎，圓形與不規則形用於貼紙、印章與重點。普通 UI 保持乾淨，印刷材質留給合適的物件。裝飾要有用途，日期、流水號與索引應服務真實內容或敘事。沿用原始 `Jamespig.svg` 的輪廓。單色、反白、最小尺寸、安全留白與 favicon 待實際測試。

用標準 HTML/CSS 實作介面，裝飾層可用 CSS 或獨立 SVG。Rough.js 可作為手繪線段候選，使用固定 seed 並依 Nuxt hydration 需要安排初始化、resize 和清理。Rough Notation、Perfect Freehand 都需按需求驗證。手寫文字用 Patrick Hand。裝飾 SVG 設 aria-hidden，不攔截操作。有資訊的圖形提供文字替代，動作尊重 reduced motion。

起始參數待驗證。圓角 0／4／8／full，線寬 1／2／4／8px，硬陰影位移 4／8px，裝飾旋轉 3°／6°／12°。按實際焦點、對比、內容遮蔽及溢出結果選用。
