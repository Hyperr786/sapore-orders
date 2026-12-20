# Versionen & Speicherpunkte

Vor jeder größeren Änderung wird ein **Speicherpunkt** als eigener Branch angelegt
(`speicherpunkt/…`). Damit kann man jederzeit auf den Stand davor zurück.

| Speicherpunkt (Branch) | Stand vor … |
|---|---|
| `speicherpunkt/2026-12-12a-vor-lieferung-bar-1l` | Lieferung nur Bar, 1-l-Flaschen für Lieferung |
| `speicherpunkt/2026-12-12b-vor-belag-entfernen` | „Belag entfernen“-Bereich mit Allergie-Markierung |
| `speicherpunkt/2026-12-12c-vor-ohne-schreibweise` | Einheitliche Schreibweise „ohne Tomatensoße“ |
| `speicherpunkt/2026-12-12d-vor-extra-lachs` | Lachs als Extra-Belag (3,00 €) |
| `speicherpunkt/2026-12-12e-vor-knusprig` | „gut durchgebacken“ → „knusprig“ |
| `speicherpunkt/2026-12-12f-vor-pasta-extras` | Extra-Beläge auch bei Pasta |
| `speicherpunkt/2026-12-12g-vor-pasta-sossen` | Soßen als Zusatz bei Pasta |
| `speicherpunkt/2026-12-12h-vor-pasta-ohne-sossen` | „ohne …soße“-Knöpfe bei allen Pasta-Gerichten |
| `speicherpunkt/2026-12-12i-vor-salat-extras` | Extrabeläge bei Salaten + Dressing „Balsamico“ |
| `speicherpunkt/2026-12-12j-vor-beilagen` | Beilagen Pasta/Salat/gegrilltes Gemüse bei Fisch & Fleisch |
| `speicherpunkt/2026-12-12k-vor-hinweise-pruefung` | Hinweise aller Gerichte geprüft; Dessert ohne „extra scharf“ |
| `speicherpunkt/2026-12-12l-vor-dessert-alkoholfrei` | Desserts: nur Hinweis „alkoholfrei“ |
| `speicherpunkt/2026-12-12m-vor-doppel-espresso` | Doppel Espresso 5,80 €, Kaffee mit Milch-Auswahl |
| `speicherpunkt/2026-12-12n-vor-suppen-brot` | Suppen: mit/ohne Brot + Extrabeläge |
| `speicherpunkt/2026-12-12o-vor-ton-telefon` | Küchen-Ton immer an; Telefon bei Abholung als „optional“ markiert |
| `speicherpunkt/2026-12-12p-vor-wachhalten` | Küche: Bildschirm wach halten (Wake Lock + Ersatz-Video), Ton zuverlässiger (weckt sich selbst), Hilfe-Fenster „☀ Bildschirm“ |
| `speicherpunkt/2026-12-12q-vor-stammkunden-karte` | Stammkunden-Vorlagen (Antippen = bestellen, gedrückt halten = anpassen, Rechte Kellner/Chef, Einverständnis), Chef-Kartenpflege (Suche, Bearbeiten mit Größen, Löschen mit Bestätigung + Rückgängig), Favoriten-Leiste; neue Tabelle `app_data` (update-stammdaten.sql) |
| `speicherpunkt/2026-12-12r-vor-vorlagen-preise` | Stammkunden-Vorlagen: Knopf zeigt aktuellen Preis und Namen, nachträgliche Größen → Standardgröße, Hinweis „weicht ab“ auch bei fehlenden Artikeln |
| `speicherpunkt/2026-12-12s-vor-preise-suppen` | 1-l-Flaschen freigeschaltet (Annahme 4,50 €, nur Lieferung/Bar), Chef kann Soßen-Aufpreis und 1-l-Preise im Reiter „Karte“ ändern, eigene kurze Suppen-Extraliste, Ramazzotti 4,50 € bestätigt |
| `speicherpunkt/2026-12-12t-vor-strikt-unterlagen` | Nur Vorgaben des Chefs: eigene Suppen-Extraliste und angenommener 1-l-Preis (4,50 €) zurückgenommen – Suppen wieder mit allen Extras, 1-l-Flaschen gesperrt bis der Chef den Preis einträgt |
| `speicherpunkt/2026-12-12u-vor-allergie-feld` | Allergien (Website Überarbeitung.pdf): Feld „⚠ Allergien direkt eintragen“ bei jedem Gericht mit Allergie-Option (auch beim Bearbeiten), Küche zeigt die Allergien rot und fett, auch im roten Balken |
| `speicherpunkt/2026-12-12v-vor-pizza-dessert-hinweise` | Website Überarbeitung.pdf: Pizza + Pizza Pane Hinweise „geschnitten“ und „für Kinder“, Tiramisu „alkoholfrei“/„mit Kaffee“, Panna Cotta „alkoholfrei“ + Info „nicht laktosefrei“, Zabaglione ohne „alkoholfrei“ + Info „enthält Alkohol“ |
| `speicherpunkt/2026-12-12w-vor-timer` | Website Überarbeitung.pdf: Timer läuft live bei Abholung/Lieferung (seit Bestellung) bzw. als Countdown bis zur Wunschzeit, rot wenn überfällig – in Küche und bei „Aktuell“ |
| `speicherpunkt/2026-12-12x-vor-trinkgeld-storno` | Website Überarbeitung.pdf: Trinkgeld beim Bezahlen eintragen (Chef: Kachel, Service-Team, Zahlungen, PDF), Stornos beim Chef komplett rot, Kellner-Name beim Chef groß und fett |
| `speicherpunkt/2026-12-12y-vor-trinkgeld-fussleiste` | Trinkgeld-Feld fest in der Fußleiste über „Bar/Karte bezahlt“ – auch bei langen Rechnungen ohne Scrollen sichtbar |
| `speicherpunkt/2026-12-19z-vor-pin-sicherheit` | Sicherheit: PINs raus aus config.js, Prüfung nur noch in Supabase (bcrypt, Sperre nach 5 Fehlversuchen) bzw. auf dem Laptop-Server (scrypt), Tag abschließen nur mit Chef-PIN (serverseitig), Chef-Reiter „🔒 PINs“ zum Ändern, Warnung bei alten PINs; PDF zeigt „!! ALLERGIE“ statt „?“; Meldungen verschwinden beim Abmelden |
| `speicherpunkt/2026-12-20aa-vor-pin-verwaltung` | PIN-Verwaltung: bisherige PINs bleiben gültig (keine Warnung), Chef sieht unter „🔒 PINs“ die aktuelle PIN jedes Benutzers und kann sie ändern, jeder Benutzer kann seine PIN selbst ändern („🔑 Eigene PIN ändern“ auf dem Anmeldebildschirm) |
| `speicherpunkt/2026-12-20ab-vor-pdf-allergie-zeichen` | PDF-Tagesbericht: kein Zeichen mehr vor ALLERGIE (weder „?“ noch „!!“), nur „ALLERGIE: …“ |

## Zurück auf einen Speicherpunkt

**Schnell (Website):** vercel.com → Projekt *sapore-italiano-orders* → **Deployments** →
beim gewünschten älteren Deployment **⋯ → Promote to Production** (bzw. „Instant Rollback“).

**Dauerhaft (Code):** auf GitHub den Speicherpunkt-Branch öffnen und dessen Dateien
nach `main` übernehmen – oder Claude sagen: „Setz zurück auf Speicherpunkt …“.

**Offline-Version:** zu jedem Speicherpunkt gibt es die passende ZIP
(`Sapore-Lokal_<Speicherpunkt>.zip`).
