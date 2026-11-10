---
title: "登入驗證設計與取捨"
description: "比較 Session、JWT 與 Refresh Token 的驗證方式，整理登入狀態、憑證輪替及撤銷的設計取捨。"
date: 2026-11-10
category: "Backend"
tags: ["backend", "authentication", "jwt", "session"]
ogImage:
  url: ""
sitemap:
  lastmod: 2026-11-10
schemaOrg:
  - "@type": BlogPosting
    headline: "登入驗證設計與取捨"
    author:
      "@type": Person
      name: "Jamespig"
    datePublished: "2026-11-10"
---

# 登入驗證設計與取捨

使用者登入之後，後端怎麼知道接下來的請求是誰發出的？如果使用者按下登出，又該怎麼讓之前取得的憑證失效？

這兩個問題看起來很接近，實際上卻需要不同的資訊：前者需要辨認身分，後者需要知道「這次登入現在是否仍然有效」。

這篇文章想整理三種做法的差別，並討論其中一種設計：<mark>短效 JWT access token、可輪替的 refresh token，以及後端管理的 session</mark>。

以下的 15 分鐘和 7 天是用來說明取捨的設計值，不是所有系統都應採用的標準。本文描述的是設計與規劃，並不代表所有流程都已完成實作。

## 先看三種做法

假設使用者在筆電登入後開啟會員頁面，接著又送出修改名稱的請求。後端需要在每次受保護請求到來時判斷：這是誰？是否還允許這次登入？

| 做法 | 一般請求如何驗證 | 登出後已取得的憑證 | 主要取捨 |
| --- | --- | --- | --- |
| Session Cookie | 瀏覽器帶 session ID；後端查詢 session 狀態 | 撤銷 session 後，後續請求可被拒絕 | 架構直接、方便撤銷；每次請求需要取得狀態，Cookie 也需要考慮 CSRF |
| JWT access token + refresh token，API 不查撤銷狀態 | 後端驗證 JWT 簽章、期限等條件 | 已簽發的 JWT 通常仍可用到過期 | 一般請求可不查 session，適合多個服務各自驗證；撤銷既有 JWT 有延遲，refresh 輪替仍可能需要狀態 |
| JWT access token + refresh token + 後端 session | 後端先驗證 JWT，再查 session 和會員狀態 | 撤銷 session 後，後續請求可被拒絕 | 有 token 生命週期與立即撤銷能力；增加查詢、元件和輪替複雜度 |

這裡的第二種做法指的是「一般 API 請求不查撤銷狀態」，不代表整個登入系統完全沒有狀態。只要 refresh token 需要輪替、撤銷或偵測重複使用，後端通常仍需要管理相關資訊。

Cookie 是瀏覽器儲存與傳送資料的機制，JWT 是 token 格式，兩者並不是互斥的選項。JWT 也可以放在 Cookie；上表是在比較整體驗證流程，而不是把 Cookie 和 JWT 當成同一層的技術。

## 為什麼選擇混合設計？

這個設計的目標有兩個：

1. 練習 access token 和 refresh token 的生命週期。
2. 使用者登出、session 遭撤銷或帳號被停用後，讓後續受保護請求能立即被拒絕。

因此，即使 access token 是 JWT，<mark>每次受保護請求仍會查詢後端狀態</mark>。這犧牲了 JWT 可讓一般請求獨立驗證、不必查 session 的優點，也讓系統必須承擔查詢延遲、狀態儲存與可用性成本。

如果只需要一般網站登入，傳統 session Cookie 可能更簡單。如果可以接受登出後既有 access token 在短時間內繼續有效，也可以考慮不在每次 API 請求查詢 session。混合設計不是必然比較安全或比較先進，而是針對這裡的目標選擇了不同的成本。

流程如下：

```text
登入成功
  ├─ 建立 session，固定 7 天後到期
  ├─ 簽發 15 分鐘的 access token
  └─ 簽發 refresh token

呼叫受保護 API
  → 驗證 access token
  → 查詢對應的 session 和會員狀態
  → 確認有效後處理請求

access token 到期
  → 使用 refresh token 換發
  → 驗證 session，並輪替 refresh token
  → session 原本的截止時間不變
```

## Session：為什麼需要記錄「這一次登入」？

Session 代表一次由後端管理的登入狀態；session ID 則用來識別這次登入。

```text
同一位會員
├─ 筆電：session-S1
└─ 手機：session-S2
```

有了各自的 session，後端可以只撤銷筆電的登入，不必連手機一起登出。Refresh token 每次輪替都會改變；session 則提供穩定的歸屬，讓同一次登入的輪替紀錄、到期時間與撤銷狀態能關聯在一起。

規劃中的 `sessions` 欄位如下：

| 欄位 | 要解決的問題 | 實際如何運作 |
| --- | --- | --- |
| `id` | 如何區分每一次登入？ | 每筆 session 使用 UUID；access token 和 refresh token 的紀錄可關聯到它 |
| `user_id` | 這次登入屬於誰？ | 查詢 session 時，透過它找到會員並檢查帳號狀態 |
| `created_at` | 登入何時開始？ | 記錄建立時間，也可作為固定期限的起點 |
| `expires_at` | 登入可以持續多久？ | 建立時設定為登入後 7 天；每次驗證與 refresh 都檢查，超過即拒絕 |
| `revoked_at` | 如何提前結束登入？ | 登出或其他撤銷事件發生時記錄時間；非空時拒絕後續請求 |

`revoked_at` 為空只表示沒有被標記撤銷，仍要檢查 `expires_at` 與會員狀態。到期也不代表資料會自動刪除，清理策略需要另行設計。

固定 7 天是<mark>絕對期限：refresh 不會重新計算它</mark>。這能限制單次登入的最長時間，但使用者到了期限仍需重新登入。若需要「一段時間沒有操作就登出」，還要另外設計閒置期限；固定期限不會自動提供這個能力。

## Access token：如何驗證這次 API 請求？

Access token 是客戶端呼叫受保護 API 時攜帶的憑證。這裡規劃使用 JWT：

```http
GET /me HTTP/1.1
Authorization: Bearer <access-token>
```

JWT 內可包含簽發者的聲明，驗證端透過簽章或 MAC 檢查完整性。一般簽署的 JWT 內容並沒有加密，因此不應放入密碼或其他秘密。

以下是概念範例，並非已定案的完整 claim 規格：

```json
{
  "sub": "會員 UUID",
  "session_id": "session UUID",
  "iat": 1760000000,
  "exp": 1760000900
}
```

| 欄位 | 要解決的問題 | 實際如何運作 |
| --- | --- | --- |
| `sub` | 這個 token 表示哪位使用者？ | 規劃使用會員 UUID；後端可據此識別會員 |
| `session_id` | 它屬於哪一次登入？ | 自訂 claim；後端用它查對應的 session，並確認 session 與會員的關係 |
| `iat` | token 何時簽發？ | 記錄簽發時間；是否使用及如何驗證仍待決定 |
| `exp` | token 最晚何時可以使用？ | 驗證端檢查到期時間；此設計規劃為簽發後 15 分鐘 |
| `iss` | 誰簽發了 token？ | 若採用，驗證端應比對預期的簽發者；確切值待決定 |
| `aud` | token 預期交給誰使用？ | 若採用，驗證端應比對預期對象，避免把給其他對象的 token 當成自己的 |
| `jti` | 如何識別單一 JWT？ | 可用於追蹤或去重；目前不要求使用，且它不等於 session ID |

JWT header 的 `alg` 用來標示簽章演算法；驗證端仍須使用事先允許的演算法與可信任金鑰，不能直接相信 token 自己宣稱的值。若使用 `kid`，它可協助選擇金鑰，但金鑰管理方式仍需另行設計。

### 已經登出，為什麼 JWT 還可能有效？

```text
12:00 簽發 access token，12:15 到期
12:05 使用者登出
12:10 舊 token 再次被送來
```

如果後端只驗證 JWT 的簽章與 `exp`，12:10 時它仍可能通過驗證，因為 token 本身不會知道 12:05 發生了登出。

在這個混合設計中，後端驗證完 JWT 後，還會用 `session_id` 查詢 session。<mark>若 session 已撤銷，即使 JWT 的簽章和期限仍有效，也會拒絕後續請求。</mark>清除客戶端的 token 可以讓正常操作停止，但無法單靠這個動作讓先前被複製的 token 失效。

15 分鐘縮短了單一 access token 的有效時間，但若每次請求都查 session，立即撤銷主要是由後端狀態檢查達成的。已通過檢查、正在執行的請求不保證會中斷。

## Refresh token：如何延續登入，又不讓 access token 長期有效？

如果 access token 很短效，使用者不應每 15 分鐘就重新輸入密碼。因此，在 session 仍有效的前提下，可以使用 refresh token 換發新的 access token。

這裡規劃使用高隨機性的 refresh token，並在每次成功使用後輪替：

```text
session-S1
  ├─ refresh-A：已使用
  ├─ refresh-B：已使用
  └─ refresh-C：目前尚未使用
```

Refresh token 不用於呼叫一般受保護 API，也不一定要是 JWT。後端只保存原始 token 的雜湊，而不保存原始值：收到 token 時，對輸入值計算雜湊並查找對應紀錄。這可降低資料庫內容外洩時直接取得原始 token 的風險，但無法防止已從客戶端竊取的 token 被使用。

規劃中的 `refresh_tokens` 欄位：

| 欄位 | 要解決的問題 | 實際如何運作 |
| --- | --- | --- |
| `id` | 如何辨識一筆輪替紀錄？ | 每次簽發建立獨立 UUID |
| `session_id` | 這個 token 屬於哪次登入？ | 查回 session，檢查期限、撤銷和會員狀態 |
| `token_hash` | 如何比對 token，又不保存原始值？ | 對高隨機性 token 計算雜湊並保存；請求時以輸入值計算後比對 |
| `created_at` | 這筆 token 紀錄何時建立？ | 記錄簽發時間，供追蹤和清理策略參考 |
| `used_at` | 如何知道 token 是否已被輪替使用？ | 成功換發時記錄使用時間；之後再看到相同 token，就能辨識重複使用 |

`used_at` 為空不代表 token 一定可用，還必須確認 session 有效、會員可用，並檢查相關限制。

### 輪替如何偵測重複使用？

假設使用者以 refresh-A 成功換發，後端將 A 標為已使用，並發出 refresh-B。如果之後有人再次送出 A，表示舊 token 被重複使用；可能是 token 外洩，也可能是合法客戶端重試或多個分頁同時換發。

目前規劃偵測到重複使用時<mark>撤銷該 session，要求重新登入</mark>。這能限制後續使用，但不能單憑這次事件判斷哪個請求來自攻擊者，因此可能誤傷合法使用者。

更新舊紀錄與建立新紀錄需要在同一個資料庫交易中處理，並搭配適當的鎖定或原子更新，避免同一個 token 並行成功使用兩次。多分頁協調、回應遺失後的重試，以及如何降低誤判，仍需實作與測試。

## 為什麼同時設 15 分鐘和 7 天？

兩個期限管理的範圍不同：

- <mark>Access token：15 分鐘。</mark> 限制單一 access token 的使用時間；到期後需重新換發。期限較短會增加 refresh 頻率。
- <mark>Session：固定 7 天。</mark> 限制同一次登入最長可持續多久；即使 refresh 成功，也不延長這個上限。

例如 11 月 10 日 12:00 登入，session 在 11 月 17 日 12:00 到期。即使 11 月 17 日 11:55 才換發 access token，12:00 之後的受保護請求仍會因 session 到期被拒絕，refresh 也不能再延長登入。

是否在簽發時就把 access token 的 `exp` 限制在 session 截止時間以內，仍是待確認的實作細節；不論如何，後端都需要檢查 session 的期限。

## 登出、停用與密碼變更

不同事件可以撤銷不同範圍：

- <mark>登出目前裝置：</mark>撤銷目前 session，其他 session 保持有效。
- <mark>登出所有裝置：</mark>撤銷該會員的所有 session。
- <mark>修改或重設密碼：</mark>規劃撤銷所有 session，降低舊登入繼續使用的風險。
- <mark>停用帳號：</mark>後續受保護請求和 refresh 都應被拒絕。

這些效果依賴後端實際完成狀態更新與驗證檢查。只撤銷 refresh token，並不會自動讓已發出的 JWT 立即失效。

## 瀏覽器保存憑證時，要注意哪些設定？

Access token 放在前端記憶體、refresh token 放在 HttpOnly Cookie，是曾考慮的方向，但尚未定案。實際做法需要依網站與 API 的網域、是否使用 SSR，以及登入和登出流程決定。

| 設定 | 要解決的問題 | 實際作用與限制 |
| --- | --- | --- |
| `Authorization: Bearer` | 如何將 access token 帶到 API？ | 由客戶端在請求 header 中附帶 token |
| `Set-Cookie`／`Cookie` | 如何設定並送回 Cookie？ | 伺服器透過 `Set-Cookie` 設定，瀏覽器在符合條件時透過 `Cookie` 送回 |
| `HttpOnly` | 如何降低 JavaScript 直接讀取 Cookie 的機會？ | 限制 JavaScript 讀取 Cookie 值；但 XSS 仍可能透過瀏覽器發送帶憑證的請求 |
| `Secure` | 如何避免 Cookie 經一般 HTTP 傳送？ | 限制 Cookie 透過安全連線傳送；正式環境需搭配 HTTPS |
| `SameSite` | 如何限制部分跨站請求攜帶 Cookie？ | 依設定限制瀏覽器附帶 Cookie；仍需依實際流程設計 CSRF 防護 |
| `Max-Age`／`Expires` | 瀏覽器要保存 Cookie 多久？ | 控制瀏覽器端保存時間，不取代後端對 token 和 session 的期限檢查 |
| `Path` | 哪些路徑的請求會附帶 Cookie？ | 限定傳送範圍；若登出也需要該 Cookie，設定時須涵蓋登出端點 |
| `Domain` | 哪些網域可以接收 Cookie？ | 控制 Cookie 的網域範圍；應依實際網域決定，避免不必要地擴大範圍 |
| `credentials: include` | 跨來源 `fetch` 如何要求攜帶 Cookie？ | 是客戶端設定之一；還要配合 Cookie 規則及正確的 CORS 設定 |

Cookie 由瀏覽器自動附帶時，要特別考慮 CSRF。`SameSite` 可以提供部分防護，但不能在不了解整體流程的情況下，直接視為完整解決方案。

## 參考資料

- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
- [RFC 7519：JSON Web Token](https://www.rfc-editor.org/rfc/rfc7519)
- [RFC 9700：OAuth 2.0 Security Best Current Practice](https://www.rfc-editor.org/rfc/rfc9700)
- [Supabase：User sessions](https://supabase.com/docs/guides/auth/sessions)
