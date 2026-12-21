# 色階與主題提案

核心錨點是 red-600、blue-800、neutral-50、neutral-900。其他階名是應用待驗證起點。

| Scale | Red | Blue | Neutral |
| --- | --- | --- | --- |
| 50 | #FFF4F2 | #F3F7FF | #FAF8F6 |
| 100 | #FEE5E1 | #E2ECFD | #F2F0EE |
| 200 | #FDCCC4 | #C8DAFB | #E3E1DE |
| 300 | #FEA79B | #A5C1F7 | #D2CFCC |
| 400 | #FD7D6F | #81A8F6 | #B8B5B2 |
| 500 | #F34C41 | #5A8BEF | #979593 |
| 600 | #E10613 | #3A6DDA | #767473 |
| 700 | #B41012 | #2652B1 | #535251 |
| 800 | #8A0E0E | #193C88 | #363535 |
| 900 | #60110E | #102A60 | #1C1C1C |
| 950 | #380E0A | #081635 | #0B0B0B |

端點為 white #FFFFFF、black #000000。Brand alias 為 `--jp-brand-primary`、`--jp-brand-secondary`、`--jp-brand-ink`、`--jp-brand-paper`。

| 語意 Token（--jp- 前綴） | Light | Dark |
| --- | --- | --- |
| surface | neutral-50 | neutral-950 |
| surface-raised | white | neutral-900 |
| surface-subtle | neutral-100 | neutral-800 |
| text | neutral-900 | neutral-50 |
| text-secondary | neutral-700 | neutral-300 |
| border-subtle | neutral-300 | neutral-800 |
| border-strong | neutral-600 | neutral-400 |
| action | red-600 | red-400 |
| action-hover | red-700 | red-300 |
| action-active | red-800 | red-500 |
| on-action | white | black |
| annotation | blue-800 | blue-300 |
| focus | blue-800 | blue-300 |

明暗映射要在實際網站驗證。neutral-600 搭配 Paper White 約 4.39:1，改用通過對比的正文色。border-subtle 適用於非必要分隔線。
