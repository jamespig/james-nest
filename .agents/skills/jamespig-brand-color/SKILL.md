---
name: jamespig-brand-color
description: 選用 JamesPig CIS v2.0 品牌色、設計色彩 Token、配置明暗主題或審查介面用色。
---

# JamesPig brand color

來源為 Obsidian「學習筆記／JamesPig CIS 品牌識別系統 1」，CIS v2.0（2026-12-20）。

## 已定案的色彩

| 角色 | Primitive | 精確 HEX |
| --- | --- | --- |
| Signal Red／主色與視覺焦點 | red-600 | `#E10613` |
| Ink Blue／輔色與註解 | blue-800 | `#193C88` |
| Ink Black／文字與結構 | neutral-900 | `#1C1C1C` |
| Paper White／紙張與留白 | neutral-50 | `#FAF8F6` |

以中性色承載內容，紅色用於表達、修正與主視覺，藍色用於批註與連結。純白與純黑保留為獨立端點。品牌紅與藍各自獨立於 Error 和 Info。

沿用 Primitive → Brand → Semantic。介面採語意 Token，品牌物件與海報可直接使用品牌 Token。明暗主題改用語意映射，品牌原色跨主題一致。先盤點現有專案 Token。需要延伸色或主題映射時，讀取 [色階與主題提案](references/palette.md)。

確認實際渲染的文字、按鈕各狀態、操作邊界及焦點對比。普通文字以 4.5:1、大字以 3:1 為 AA 目標。狀態需有色彩以外的提示。Success、Warning、Error、Info 及其他狀態映射仍待規劃。印刷色依紙材、設備、ICC 與打樣確認。

涉及色度學計算時，依專案 `.colour-science/AGENTS.md` 選擇參考文件，實作公式前先讀 `.colour-science/references/00-differences.md` F 類。
