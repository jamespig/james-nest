---
title: "為什麼 Nuxt Content 需要 Better-SQLite3？ 了解 SQLite 是什麼！"
description: "探索為什麼 Nuxt Content 推薦安裝 Better-SQLite3，深入解析 SQLite 的特性以及 Better-SQLite3 如何協助 Nuxt Content。"
date: 2026-05-01
tags: ["Nuxt", "Nuxt Content", "SQLite", "Better-SQLite3", "Node.js", "資料庫"]
category: "Nuxt"
---

## 為什麼用 Better-SQLite3 ?

一開始是想要使用 Nuxt Content，在安裝後跳出是否安裝 `better-sqlite3` 的提示，選擇是的當下根本不清楚為什麼要安裝這個，所以寫了這篇文章逼自己做點功課。

## Better-SQLite3 是什麼?

在 [Better-SQLite3's GitHub](https://github.com/WiseLibs/better-sqlite3) 中的 README.md 寫道: 
> The fastest and simplest library for SQLite in Node.js.

看了這段話馬上有了第一個疑問：

### SQLite 是什麼?

根據 [SQLite 官方](https://www.sqlite.org/about.html)描述：
> SQLite is an in-process library that implements a self-contained, serverless, zero-configuration, transactional SQL database engine.
> SQLite is an embedded SQL database engine. Unlike most other SQL databases, SQLite does not have a separate server process. SQLite reads and writes directly to ordinary disk files.

一瞬間多了很多新名詞，得到更多疑問，讓我們先了解一下這些名詞的解釋：

- **in-process**: SQLite 引擎與呼叫它的應用程式 (Nuxt) 運行在同一個作業系統行程與記憶體空間中。
- **self-contained**: 該程式庫幾乎不需要依賴外部的套件或函式庫即可獨立運行。
- **serverless**: 不需要在背景啟動一個獨立的伺服器來監聽請求。
- **zero-configuration**: 使用前不需要設定伺服器環境、建立資料庫實體或配置權限。
- **transactional**: 確保在執行多筆資料庫寫入操作時，若中途發生錯誤，資料庫可以 rollback，不會造成資料損毀或不一致。
- **embedded**: 資料庫引擎直接「嵌入」到使用它的應用程式內部，成為應用程式的一部分，並由該應用程式直接控制。

簡單來說就是，與傳統 DB 不同，不需要額外伺服器部署，它的 process 與應用程式相同，可以去讀取應用程式內檔案。

### Better-SQLite3 在此基礎上延伸了什麼?

#### [better-sqlite3 vs sqlite3](https://npm-compare.com/zh-TW/better-sqlite3,sqlite3)

- **同步 API**: `better-sqlite3` 使用 **同步 API**，相較於一般 `sqlite3` 使用非同步 API，在執行大量查詢或處理大型資料時，能減少事件循環（Event Loop）的延遲並提高效率。
- **交易管理**: 允許開發者同步在上下文中執行交易操作，避免因為非同步特性可能需要複雜地管理交易的開始、提交、回滾等。

## Better-SQLite3 用在哪?

如一開始提到，因為安裝了 Nuxt Content，在安裝提示下才安裝了 Better-SQLite3，那為什麼 Nuxt Content 需要 Better-SQLite3 呢？

1. **建立暫存資料庫**: 專案啟動時，`better-sqlite3` 會建立一個暫存的資料庫檔案（或在記憶體中）。
2. **解析 Markdown**: Nuxt Content 將 `content/` 資料夾內所有的 Markdown 解析，並寫入這個 SQLite 資料庫的 Tables 與 Indexes 中。
3. **高效查詢**: 當頁面觸發 `queryContent()` 時，Nuxt Content 將請求轉為 SQLite 的查詢語法，並交由 `better-sqlite3` 在本地處理，比對快取並快速回傳結果。

## 如何使用 Better-SQLite3 ?

這部分待續...，原因是本來就是為了安裝 Nuxt Content 才安裝這個庫，使用方式也是按照 Nuxt Content 指示，並不會真的使用到相關語法，所以也就暫時不會去研究使用方法🤣。
