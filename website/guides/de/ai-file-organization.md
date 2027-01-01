# Dateien mit KI ordnen und Umbenennungen vorab prüfen

Gib dem Assistenten nur einen Testordner frei. Suche per MCP nach einer PDF-Datei und prüfe den neuen Namen in der CLI, bevor du die Änderung genehmigst.

## Zugriff auf einen Ordner begrenzen

Aktualisiere Server und [CLI](https://github.com/fanchenggang/Davflare/tree/main/cli). Lege die Testdatei `Demo/draft.pdf` ohne persönliche Daten an. Wähle in den API-Einstellungen deines Kontos die Ordner einzeln aus und markiere nur `Demo`. Unterordner sind eingeschlossen. Erlaube nur Lesezugriff, lass die intelligente Bestätigung aktiv und erstelle pro Client einen eigenen Schlüssel.

## PDF ohne Zugriff auf den Inhalt finden

[Verbinde Claude oder Cursor](../mcp-file-management/) und bitte um „Nur Namen und Größen der PDF-Dateien in Demo auflisten. Keine Inhalte lesen.“ Auch Dateinamen können beim Modell ankommen. Setze `DAVFLARE_SERVER` und `DAVFLARE_KEY` sicher im Terminal. Prüfe vor der Suche die verfügbaren Aktionen.

```sh
davflare action capabilities
davflare action find '{"source":"files","path":"Demo","query":"draft.pdf"}'
```

## Umbenennung vorab prüfen

Erstelle für Demo einen zweiten Schlüssel mit Lese- und Änderungsrechten. Lass die intelligente Bestätigung aktiv. Bereits die Vorschau benötigt diesen Schlüssel. Prüfe, ob `report.pdf` frei ist und beide Pfade in Demo liegen.

```sh
davflare action file_move '{"path":"Demo/draft.pdf","to":"Demo/report.pdf"}' --dry-run
```

Für das MCP-Werkzeug `workspace` oder `POST /api/actions` verwendest du folgenden Vorschauauftrag.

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

## Änderung genehmigen und prüfen

Stimmen die Pfade, sende dieselben Argumente ohne `dryRun`, mit der zurückgegebenen `revision` und einer eindeutigen `requestId`. Bei `pending` hast du 15 Minuten Zeit, den Auftrag in den API-Einstellungen zu genehmigen. Hat sich die Datei geändert, erstelle eine neue Vorschau.

Prüfe bei `done` für jeden Eintrag `ok` und `skipped`. Kontrolliere `Demo/report.pdf` im Speicher und widerrufe die Testschlüssel. Prüfe nach einem Verbindungsabbruch zuerst den ursprünglichen Auftrag.
