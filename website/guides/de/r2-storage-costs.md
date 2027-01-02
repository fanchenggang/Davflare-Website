# Cloudflare R2-Kostenrechner mit Freikontingent

Berechne deine R2-Kosten nach Abzug der 10 kostenlosen GB-Monate bei Standard. Prüfe Restplatz und Anfragekosten und vergleiche 100 GB mit 1 TB.

## Verbrauch eingeben

Gib den Monatsverbrauch aller Buckets im Konto ein, ohne das Freikontingent abzuziehen. Verwende den Durchschnitt der täglichen Höchstwerte. Zwei Buckets mit 8 und 4 GB über den ganzen Monat ergeben 12 GB-Monate. Trage die Anzahl der Anfragen ein. LIST und PUT gehören zu A, GET und HEAD zu B.

[Kostenloser R2-Speicher und Limits für Anfragen](../r2-free-tier/) · [Kosten von R2 und S3 vergleichen](../r2-vs-s3/)

## Freimengen und Rundung

Standard enthält monatlich 10 GB-Monate, 1 Mio. A- und 10 Mio. B-Anfragen. Runde erst auf volle GB-Monate und Millionen auf und ziehe dann die Freimenge ab. Bei 1.000.001 Schreibvorgängen wird eine Million berechnet.

A und B kosten pro Million bei Standard 4,50 und 0,36 USD, bei Infrequent Access 9 und 0,90 USD plus 0,01 USD pro abgerufenem GB. Ausgehender Datenverkehr ist kostenlos. Bei Tarifwechsel oder Sondervertrag gilt die Rechnung.

[Offizielle R2-Preise](https://developers.cloudflare.com/r2/pricing/) · 2027-01-01

## Limit einstellen

Lege in den Einstellungen das Speicherlimit fest. Plane Reserven für andere Buckets und Uploads ein. Zusätzliche Schreibvorgänge über dem Limit scheitern, Lesen bleibt möglich. Anfragen, Workers-Kosten und externe Schreibvorgänge sind davon ausgenommen.

## Platz freigeben

Papierkorb, Vorschaubilder, gehostete Bilder, veröffentlichte Kopien und offene Uploads zählen mit. Prüfe vor dem Leeren, was du noch brauchst. Stoppe Uploads und kontrolliere offene Übertragungen vor einer Neuberechnung.

[Kosten und Methoden für Obsidian](../obsidian-sync-options/#step-3)

## Lohnt sich Infrequent Access für ein Backup mit 1 TB?

Wähle „1 TB Backup“. Das Beispiel speichert 1.000 GB einen Monat lang und umfasst 100.000 Schreib- und eine Million Leseanfragen. Mit vollem Freikontingent zahlst du bei Standard für 990 GB. Das ergibt **18,32 USD** zu 0,0185 USD je GB und Monat oder **14,85 USD** zum alten Preis von 0,015 USD.

Wechsle zu Infrequent Access und belasse den Abruf bei 20 GB. Zu 10 USD für Speicher kommen 9,90 USD für Anfragen und 0,20 USD für den Abruf. Mit **20,10 USD** ist diese Variante hier teurer. Vergleiche auch den Fall mit weniger Lesezugriffen oder einer vollständigen Wiederherstellung.
