# AI로 파일 정리하기, MCP 검색부터 CLI 이름 변경 미리 보기까지

테스트 폴더 하나만 허용하고 이름으로 PDF를 찾습니다. 변경 전후 경로를 미리 확인한 다음 드라이브에서 승인하세요.

## 키를 폴더 하나로 제한하기

서버와 [CLI](https://github.com/fanchenggang/Davflare/tree/main/cli)를 업데이트하고 가짜 데이터로 `Demo/draft.pdf` 파일을 만드세요. 계정의 API 설정에서 모든 폴더 대신 지정 폴더를 선택하고 `Demo`만 체크하세요. 하위 폴더도 포함됩니다. 읽기만 허용하고 스마트 확인을 켠 채 클라이언트마다 키를 따로 만드세요.

## 내용을 읽지 않고 PDF 찾기

[Claude 또는 Cursor를 연결](../mcp-file-management/)하고 “Demo에 있는 PDF의 이름과 크기만 보여 줘. 내용은 읽지 마”라고 요청하세요. 파일명도 모델에 전달될 수 있습니다. 터미널에서는 `DAVFLARE_SERVER`와 `DAVFLARE_KEY`를 안전하게 설정하고 가능한 작업을 확인한 다음 검색하세요.

```sh
davflare action capabilities
davflare action find '{"source":"files","path":"Demo","query":"draft.pdf"}'
```

## 이름 변경 미리 보기

Demo에서만 읽기와 수정이 가능한 키를 하나 더 만들고 스마트 확인을 유지하세요. 미리 보기에도 이 키가 필요합니다. `report.pdf`가 이미 있는지, 두 경로가 모두 Demo 안에 있는지 확인하세요.

```sh
davflare action file_move '{"path":"Demo/draft.pdf","to":"Demo/report.pdf"}' --dry-run
```

MCP의 `workspace` 도구나 `POST /api/actions`에서는 다음 인수로 미리 볼 수 있습니다.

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

## 승인 후 결과 확인하기

경로가 맞으면 같은 인수에서 `dryRun`을 빼고 반환된 `revision`과 고유한 `requestId`를 붙여 제출하세요. `pending`이면 아직 실행되지 않았습니다. 15분 안에 계정의 API 설정에서 승인하세요. 파일이 바뀌었다면 다시 미리 보세요.

`done`이 되면 항목마다 `ok`와 `skipped`를 확인하세요. 드라이브에서 `Demo/report.pdf`를 확인하고 테스트 키를 폐기하세요. 연결이 끊기면 다시 제출하기 전에 원래 작업부터 조회하세요.
