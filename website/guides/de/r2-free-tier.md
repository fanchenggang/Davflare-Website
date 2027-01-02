# Cloudflare R2 kostenlos nutzen – 10 GB und Anfrage-Limits

R2 Standard bietet monatlich 10 GB-Monate, 1 Million Anfragen der Klasse A und 10 Millionen der Klasse B kostenlos. Auch der ausgehende Datenverkehr ist gratis.

## Kostet es etwas, wenn ich an einem Tag über 10 GB komme?

Für den Speicher zählt der **Durchschnitt der täglichen Höchstwerte** über 30 Abrechnungstage. Liegt der Höchstwert an 20 Tagen bei 8 GB und an 10 Tagen bei 14 GB, ergibt das genau 10 GB-Monate. Der Speicher kostet dann 0 USD.

Alle Standard-Buckets eines Kontos teilen sich das Freikontingent. Ein weiterer Bucket erhöht es nicht. Für Infrequent Access gibt es kein Freikontingent.

## Wie viele Fotos passen in den kostenlosen Speicher?

Belegen deine Notizen den ganzen Monat 6 GB, bleiben 4.000 MB frei. Das reicht für **etwa 1.000 weitere Fotos mit je 4 MB**. Bei einem leeren Konto wären es etwa 2.500. Die Rechnung setzt 1 GB mit 1.000 MB gleich und lässt Vorschaubilder, alte Kopien und Dateien im Papierkorb außen vor.

[Öffne das Beispiel mit 6 GB im R2-Kostenrechner](../r2-storage-costs/#r2=standard,6,30000,150000,0,4) und ersetze 4 MB durch die durchschnittliche Größe deiner Fotos. Der Rechner zeigt dir, wie viele noch hineinpassen.

## Warum fallen unter 10 GB Kosten an?

Das Auflisten und Hochladen von Dateien (LIST und PUT) zählt zur Klasse A. Lesen und Abrufen von Metadaten (GET und HEAD) gehören zur Klasse B. Beim Synchronisieren einer Datei können mehrere Anfragen entstehen.

Cloudflare rundet jede Klasse getrennt auf volle Millionen auf. Selbst bei nur 6 GB Speicher kosten **1.000.001 Anfragen der Klasse A nach Abzug des Freikontingents 4,50 USD**. Bei 10.000.001 Anfragen der Klasse B fallen 0,36 USD an. Auch bei kostenlosem Datentransfer zählen die Leseanfragen.

[Die erste kostenpflichtige Anfrage der Klasse A nachrechnen](../r2-storage-costs/#r2=standard,6,1000001,150000,0,4)

## Wie vermeide ich unerwartete Kosten?

Prüfe vor dem Import die Speichernutzung und beide Anfragezahlen für das gesamte Konto. Ziehe den Platz für andere Buckets ab und plane Reserven für Vorschaubilder und laufende Uploads ein. Trage den Rest als Speicherlimit in den Einstellungen von Davflare ein. Das Limit erfasst weder Anfragen noch Schreibvorgänge anderer Programme.

[Offizielle R2-Preise und Rundungsregeln](https://developers.cloudflare.com/r2/pricing/) · [Persönliches R2-Laufwerk einrichten](../deploy-cloudflare-workers/)
