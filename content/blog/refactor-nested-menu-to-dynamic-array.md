---
title: 重構巢狀選單：從「扁平化」重構為「動態陣列」
description: 深入分析如何透過資料結構重構，解決多層級連動選單中的索引管理與邏輯冗餘問題，提升程式碼的可維護性。
category: 技術實踐
tags: ['Vue3', '重構', 'Frontend']
date: 2026-05-08
---

## 前端架構優化：將巢狀飲品選單從「扁平化」重構為「動態陣列」

在開發如飲品點餐系統這類具有多層級連動（如：大類 > 系列 > 品項）的選單時，前端開發者常面臨一個抉擇：應該配合後端 API 格式使用「扁平化變數」，還是為了 UI 靈活性採用「物件陣列」？

本文紀錄開發經驗，展示我如何重構。

---

後端所提供的菜單 API (beverageGroupTypeList) 採巢狀遞迴設計，包含 isGroup 判定與多層級列表：
```JSON
"beverageGroupTypeList": [
  {
    "isGroup": true,
    "value": "原味茶",
    "beverageList": [
      { "value": "高山金萱茶", "industryList": [] }
    ]
  },
  {
    "isGroup": true,
    "value": "鮮果茶飲",
    "beverageList": [
      { "value": "橙香", "beverageList": [{ "value": "翡翠" }] }
    ]
  }
]
```
且後端在儲存結果時，要求的是「路徑」與「最終節點」的解構格式：

標準兩層：`groupPath: ["原味茶"]`, `typeCode: "高山金萱茶`"

特殊三層：`groupPath: ["鮮果茶飲", "橙香"]`, `typeCode: "翡翠"`

自定義輸入：`groupPath: [], typeCode: "其他"`, `otherDesc: "使用者手填"`

這種 「前端選單需要遞迴顯示」 與 「後端儲存需要扁平路徑」 的規格差異，正是導致原始程式碼陷入索引管理地獄的主因。

### 1. 痛點剖析：傳統扁平化架構的侷限

在原作者的實作中，為了配合表單驗證框架，常會看到類似下方的資料結構：

```javascript
// ❌ 原始做法：扁平化變數，難以維護與擴展
const formData = ref({
  beverageType0: '原味茶',
  subBeverageType0: '高山金萱茶',
  beverageType1: '鮮果茶飲',
  subBeverageType1: '橙香',
  thirdBeverageType1: '翡翠',
  // 當需要刪除第一組時，必須手動將 1 的值挪動到 0，邏輯極度脆弱
})
```

**這種做法會導致：**
- **索引管理的噩夢**：手動維護 `type0`、`type1` 等後綴索引，增加刪除與遞補的邏輯難度。
- **樣板代碼冗餘**：在 HTML 模板中無法簡單使用 `v-for`，因為每個欄位綁定的名稱都不同。
- **驗證邏輯碎片化**：必須針對每一組重複定義幾乎相同的驗證規則。

---

### 2. 重構後架構：以「物件陣列」為核心

重構後的思維是將每一組飲品選擇視為一個獨立的物件，封裝在響應式陣列中。

#### 核心資料結構

```javascript
// ✅ 重構後：結構化物件陣列
const beverageSelections = ref([
  {
    mainTypeCode: '',   // 大類 (如：鮮果茶飲)
    subTypeCode: '',    // 子類 (如：橙香)
    thirdTypeCode: '',  // 品項 (如：翡翠)
    otherDesc: ''       // 自定義備註
  }
])
```

#### 資料轉換層 (Transformer)

為了對接後端 API（通常只要求傳回路徑或最後一個節點），我們建立了明確的轉換邏輯：

```javascript
// 送出 API 前的整理：將前端 UI 狀態轉化為後端規格
const requestData = beverageSelections.value.map((info) => {
  if (info.mainTypeCode === '其他') {
    return { groupPath: [], typeCode: '其他', otherDesc: info.otherDesc };
  } 
  
  if (info.mainTypeCode === '鮮果茶飲') {
    // 處理三層選單
    return {
      groupPath: [info.mainTypeCode, info.subTypeCode],
      typeCode: info.thirdTypeCode,
      otherDesc: ''
    };
  }

  // 處理標準兩層選單
  return {
    groupPath: [info.mainTypeCode],
    typeCode: info.subTypeCode,
    otherDesc: ''
  };
});
```

---

### 3. 重構後的優點分析

#### A. 模板渲染極致簡化
利用陣列特性，我們可以使用單一的 `v-for` 完成所有渲染，不再需要手寫重複的選單區塊：

```html
<div v-for="(selection, index) in beverageSelections" :key="index">
  <select v-model="selection.mainTypeCode" @change="handleMainTypeChange(index)">
    <option v-for="opt in mainOptions" :value="opt.value">{{ opt.label }}</option>
  </select>

  <select v-if="selection.mainTypeCode === '鮮果茶飲'" v-model="selection.thirdTypeCode">
    <option v-for="opt in getThirdTypeOptions(index)" :value="opt.value">{{ opt.label }}</option>
  </select>
</div>
```

#### B. 連動邏輯的一致性
連動邏輯（例如清空子層選項）只需傳入 `index` 即可精確操作對應物件，不再需要動態拼接變數名稱：

```javascript
const handleMainTypeChange = (index) => {
  const item = beverageSelections.value[index];
  item.subTypeCode = '';    // 直接操作物件屬性
  item.thirdTypeCode = '';
  if (item.mainTypeCode !== '其他') item.otherDesc = '';
};
```

#### C. 靈活的增減機制
新增或刪除一組選單，現在只需要操作標準陣列方法，完全不需擔心索引遞補問題：

```javascript
const removeSelection = (index) => {
  if (beverageSelections.value.length > 1) {
    beverageSelections.value.splice(index, 1);
  }
};
```

---

### 4. 技術總結

透過這次重構，我們成功實現了 **「UI 狀態」** 與 **「傳輸狀態」** 的解耦。

| 維度 | 扁平化架構 (Before) | 陣列化架構 (After) |
| :--- | :--- | :--- |
| **可維護性** | 低，索引變動容易引發 Bug | 高，邏輯集中且內聚 |
| **開發效率** | 低，需撰寫大量重複 HTML | 高，重複利用模板邏輯 |
| **擴充性** | 限制於預設的組數 | 支援無限組數動態增減 |

## 結論
這種陣列化的設計模式，讓程式碼從「命令式（告訴程式如何改名）」轉化為「宣告式（告訴程式資料狀態）」。 
在此記錄自己的處理方法，希望這個實踐能為未來的我及觀看者處理類似複雜表單時提供一些靈感！
