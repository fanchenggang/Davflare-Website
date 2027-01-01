# 用 AI 整理网盘文件，从 MCP 查找到 CLI 预演改名

只给助手开放一个测试目录，用文件名找到 PDF，预演重命名，再到网盘核对路径并批准操作。

## 把密钥限制在一个目录

先更新服务端和 [CLI](https://github.com/fanchenggang/Davflare/tree/main/cli)，放一个不含真实资料的 `Demo/draft.pdf`。进入「账户 → 开放接口」，把「全部目录」改成「指定目录」，只勾选 `Demo`。子目录也在授权范围内。只给读取权限，保留智能确认，每个客户端单独创建密钥。

## 只查文件名，不读正文

[连接 Claude 或 Cursor](../mcp-file-management/)，试着说「只列出 Demo 下 PDF 的文件名和大小，不要读取正文」。文件名也可能传给模型。在终端中安全设置 `DAVFLARE_SERVER` 和 `DAVFLARE_KEY`，先查密钥允许的操作，再按文件名搜索。

```sh
davflare action capabilities
davflare action find '{"source":"files","path":"Demo","query":"draft.pdf"}'
```

## 预演改名

另建一把只限 Demo 的密钥，允许读取和修改，保留智能确认。预演也需要这把密钥。检查 `report.pdf` 是否被占用，确认新旧路径都在 Demo 内。

```sh
davflare action file_move '{"path":"Demo/draft.pdf","to":"Demo/report.pdf"}' --dry-run
```

用 MCP 的 `workspace` 工具或调用 `POST /api/actions` 时，传入下面这份预演参数。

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

## 确认后检查结果

路径无误后，保持参数不变，去掉 `dryRun`，带上返回的 `revision` 和唯一的 `requestId` 提交。`pending` 表示尚未执行，需在 15 分钟内到「账户 → 开放接口 → 待确认任务」批准。文件有变动就重新预演。

任务变成 `done` 后，逐项核对 `ok` 和 `skipped`，在网盘确认 `Demo/report.pdf` 存在，再吊销测试密钥。中途断网时先查原任务，避免重复提交。
