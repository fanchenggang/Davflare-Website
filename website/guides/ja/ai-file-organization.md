# AI でファイル整理、MCP で検索して CLI で名前の変更をプレビュー

テスト用フォルダだけをアシスタントに公開し、ファイル名で PDF を探します。変更前後のパスを確認してからドライブで承認します。

## キーの範囲を限定する

サーバーと [CLI](https://github.com/fanchenggang/Davflare/tree/main/cli) を更新し、ダミーの `Demo/draft.pdf` を用意します。アカウントの API 設定で全フォルダから個別指定に切り替え、`Demo` だけを選びます。サブフォルダも含まれます。読み取りだけを許可し、スマート確認を有効にしたままクライアントごとにキーを作ります。

## 本文を読まずに PDF を探す

[Claude または Cursor に接続](../mcp-file-management/)して「Demo にある PDF の名前とサイズだけを一覧にして。本文は読まないで」と頼みます。ファイル名もモデルに送られる可能性があります。端末で `DAVFLARE_SERVER` と `DAVFLARE_KEY` を安全に設定し、利用可能な操作を確認してから検索します。

```sh
davflare action capabilities
davflare action find '{"source":"files","path":"Demo","query":"draft.pdf"}'
```

## 名前の変更をプレビューする

Demo に限定した別のキーを作り、読み取りと変更を許可します。スマート確認は有効のままにします。プレビューにもこのキーが必要です。`report.pdf` が未使用で、両方のパスが Demo 内にあることを確認します。

```sh
davflare action file_move '{"path":"Demo/draft.pdf","to":"Demo/report.pdf"}' --dry-run
```

MCP の `workspace` ツールまたは `POST /api/actions` では次の引数でプレビューできます。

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

## 承認して結果を確認する

パスが正しければ引数を維持し、`dryRun` を外して、返された `revision` と一意の `requestId` を付けて送信します。`pending` は実行前です。15 分以内にアカウントの API 設定で承認します。ファイルに変更があれば再度プレビューします。

`done` になったら各項目の `ok` と `skipped` を確認します。ドライブで `Demo/report.pdf` を確認し、テスト用キーを失効させます。通信が切れた場合は再送前に元のジョブを確認します。
