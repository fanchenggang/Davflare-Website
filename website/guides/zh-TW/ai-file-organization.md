# 用 AI 整理雲端硬碟，從 MCP 搜尋到 CLI 預演重新命名

只授權助理存取一個測試資料夾，依檔名尋找 PDF，預覽重新命名的結果，再到雲端硬碟核對路徑並核准操作。

## 將金鑰限制在一個資料夾

先更新伺服器和 [CLI](https://github.com/fanchenggang/Davflare/tree/main/cli)，放入不含真實資料的 `Demo/draft.pdf`。到「帳戶 → 開放介面」將「全部目錄」改為「指定目錄」，只勾選 `Demo`。子資料夾也在授權範圍內。只開放讀取，保留智慧確認，為每個用戶端建立獨立金鑰。

## 只查檔名，不讀內文

[連接 Claude 或 Cursor](../mcp-file-management/)，試著說「只列出 Demo 下 PDF 的檔名與大小，不要讀取內文」。檔名也可能傳給模型。在終端機安全設定 `DAVFLARE_SERVER` 和 `DAVFLARE_KEY`，先查可用操作，再依檔名搜尋。

```sh
davflare action capabilities
davflare action find '{"source":"files","path":"Demo","query":"draft.pdf"}'
```

## 預演重新命名

另建一把僅限 Demo 的金鑰，允許讀取與修改，保留智慧確認。預演也需要這把金鑰。檢查 `report.pdf` 是否已存在，確認新舊路徑都在 Demo 內。

```sh
davflare action file_move '{"path":"Demo/draft.pdf","to":"Demo/report.pdf"}' --dry-run
```

使用 MCP 的 `workspace` 工具或呼叫 `POST /api/actions` 時，傳入下方的預演參數。

```json
{
  "action": "file_move",
  "args": {
    "path": "Demo/draft.pdf",
    "to": "Demo/report.pdf"
  },
  "dryRun": true
}
```

## 核准後檢查結果

確認路徑後，保留相同參數，移除 `dryRun`，附上傳回的 `revision` 和唯一的 `requestId` 送出。`pending` 代表尚未執行，請在 15 分鐘內到「帳戶 → 開放介面」核准待確認的工作。若檔案有變動，請重新預演。

工作變成 `done` 後，逐項核對 `ok` 和 `skipped`，在雲端硬碟確認 `Demo/report.pdf` 存在，再撤銷測試金鑰。連線中斷時先查原工作，避免重複送出。
