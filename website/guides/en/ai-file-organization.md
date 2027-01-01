# Organize files with AI using MCP and the Davflare CLI

Give an assistant access to one folder, find a PDF by name and preview a rename. Check the source and destination before approving the change.

## Limit the key to one folder

Update the server and [CLI](https://github.com/fanchenggang/Davflare/tree/main/cli). Add a dummy file named `Demo/draft.pdf`. Under Account → API, change All folders to Selected folders and select only `Demo`. This includes subfolders. Keep read access and smart confirmation enabled. Give each client its own key.

## Find a PDF without reading it

[Connect Claude or Cursor](../mcp-file-management/) and ask “List PDF names and sizes in Demo. Don’t read the contents.” The assistant may see filenames. For the same search in a terminal, set `DAVFLARE_SERVER` and `DAVFLARE_KEY` securely and check the available actions first.

```sh
davflare action capabilities
davflare action find '{"source":"files","path":"Demo","query":"draft.pdf"}'
```

## Preview the rename

Create a second key scoped to Demo with read and modify access. Keep smart confirmation on. Use this key for the preview too. Check that `report.pdf` is available and the file stays in Demo.

```sh
davflare action file_move '{"path":"Demo/draft.pdf","to":"Demo/report.pdf"}' --dry-run
```

For the MCP `workspace` tool or `POST /api/actions`, use the same preview request below.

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

## Approve and check the result

If the paths look right, submit the same arguments without `dryRun`, with the returned `revision` and a unique `requestId`. A `pending` job waits for approval under Account → API for 15 minutes. If the file changes, preview again.

When the job is `done`, check each item’s `ok` and `skipped` values. Verify `Demo/report.pdf` in the drive and revoke the test keys. If the connection drops, check the original job before trying again.
