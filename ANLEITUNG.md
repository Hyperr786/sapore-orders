# Sapore Italiano Orders – Einrichtung

**Live (ein Link für alle):** https://sapore-italiano-orders.vercel.app → Benutzer antippen → PIN  
**Restaurant-Konto (einmal pro Gerät):** team@sapore.example.com + euer Passwort  
**Datenbank:** Supabase-Projekt `sapore-orders` (Organisation „Sapore Italiano“)

Kellner-, Küchen- und Chef-App in einem. Läuft in jedem Browser (Handy, Tablet, PC), ohne Installation.

| Datei | Wofür |
|---|---|
| `index.html` | Die App |
| `config.js` | **Supabase-Daten, Mitarbeiter-PINs, Anzahl Tische** |
| `menu.js` | **Speise- und Getränkekarte mit Preisen** |
| `setup.sql` | Einmal in Supabase ausführen (Datenbank anlegen) |
| `vercel.json`, `manifest.json`, `icon-*.png` | Für Vercel und „Zum Home-Bildschirm“ |

Ohne Supabase-Daten läuft die App im **Demo-Modus** (Daten nur im eigenen Browser) – gut zum Ausprobieren.

---

## 1. Datenbank: Supabase (kostenlos)

1. Auf **supabase.com** registrieren → **New project** (Region: *Frankfurt / eu-central-1*, Passwort notieren).
2. Links **SQL Editor** → *New query* → Inhalt von `setup.sql` einfügen → **Run**.
3. **Restaurant-Konto anlegen:** *Authentication → Users → Add user → Create new user*
   E-Mail + Passwort eintragen, **Auto Confirm User** anhaken.
4. **Wichtig – Registrierung abschalten:** *Authentication → Sign In / Providers → Email* → „Allow new users to sign up“ **aus**.
   Sonst könnte sich jeder ein Konto machen und die Bestellungen lesen.
5. *Project Settings → API* (bzw. *Data API*): **Project URL** und **anon public key** kopieren
   und in `config.js` bei `supabaseUrl` und `supabaseAnonKey` eintragen.

> Hinweis: Kostenlose Supabase-Projekte werden nach ca. 1 Woche **ohne Nutzung** pausiert. Bei täglichem Betrieb passiert das nicht; sonst im Dashboard wieder starten.

## 2. Online stellen: Vercel

**Variante A – über GitHub (empfohlen):**
1. Auf github.com ein neues Repository anlegen (z. B. `sapore-orders`) → *Add file → Upload files* → alle Dateien aus diesem Ordner hochladen.
2. Auf vercel.com → **Add New → Project** → Repository importieren → Framework: **Other** → **Deploy**.
3. Fertig: z. B. `https://sapore-orders.vercel.app`. Jede Änderung auf GitHub wird automatisch neu veröffentlicht.

**Variante B – mit dem Terminal:** im Ordner `npx vercel --prod` ausführen.

## 3. Geräte einrichten

| Gerät | Adresse | PIN |
|---|---|---|
| Küchen-Tablet | `…vercel.app/kitchen` | 0000 |
| Kellner (Handy/Tablet) | `…vercel.app` | eigene PIN (Sahil = 1111) |
| Chef (Statistik, PDF) | `…vercel.app/chef` | 9999 |

- Beim ersten Öffnen fragt jedes Gerät **einmal** nach dem Restaurant-Konto (E-Mail/Passwort aus Schritt 1.3).
- Danach im Browser **„Zum Home-Bildschirm“** wählen → die App startet wie eine richtige App im Vollbild.
- Küche: einmal **„Ton aktivieren“** antippen. Das Tablet bleibt dann an, solange die App offen ist.

## 4. Ablauf im Restaurant

1. **Kellner** wählt Tisch / Abholung / Lieferung, tippt Nummern oder Gerichte an → **An Küche senden**.
2. **Küche** sieht die Bestellung sofort (mit Ton) → **Starten** → **Fertig**.
3. **Kellner** bekommt „Fertig zum Abholen“ (Ton + Vibration) → bringt das Essen → **Abgeholt & serviert**.
4. Gast zahlt → **Bezahlung** → **Bar** oder **Karte**. Mehrere Bestellungen eines Tisches können zusammen bezahlt werden.
5. Bezahlte Bestellungen verschwinden aus „Aktuell“ und sind im **Verlauf** mit allen Uhrzeiten zu finden.

Reine Getränke-Bestellungen gehen nicht an die Küche (änderbar in `config.js` → `drinksToKitchen: true`).

## 5. Tagesabschluss (Chef)

`/chef` → **PDF herunterladen** (Umsatz, Bar/Karte, Bestseller, Wartezeiten, alle Bestellungen mit Uhrzeiten)
→ danach **Tag abschließen & löschen**. Erst nach dem PDF lässt sich ein Tag löschen.
Nicht abgeschlossene Tage bleiben gespeichert und können später exportiert werden.

## Wichtig

- Das PDF ist eine **interne Übersicht, kein Kassenbeleg**. Bezahlungen und Belege laufen weiter über die normale (zertifizierte) Kasse. Ob und wie das System genutzt werden darf, mit dem Steuerberater klären.
- Bei Lieferungen werden Name, Adresse und Telefon gespeichert – mit dem Tagesabschluss werden sie gelöscht.
- PINs schützen nur vor Verwechslung unter Kollegen. Der eigentliche Schutz ist das Restaurant-Konto pro Gerät.

## Küchen-Gerät: Bildschirm & Ton
- Oben in der Küche stehen zwei Anzeigen: **🔔 Ton an** und **☀ Bildschirm an**. Grün = alles gut.
- Orange („Einmal tippen …“) erscheint z. B. nach einem Neuladen: einmal irgendwo auf den Bildschirm tippen.
- Die App hält den Bildschirm selbst wach (wo das Gerät es erlaubt) und weckt den Ton bei jeder neuen Bestellung wieder auf.
- Einmalig am Küchen-Gerät einstellen: automatische Sperre / Bildschirm-Timeout auf **Nie** bzw. so lang wie möglich, Lautstärke hoch, Lautlos aus, Gerät am Ladekabel. Tipp auf **☀** zeigt diese Hinweise auch in der App.

## Stammkunden (Abholung & Lieferung)
- **Anlegen:** Bei einer Abholung/Lieferung am Ende „⭐ Als Stammkunde speichern“ ankreuzen und bestätigen, dass der Kunde einverstanden ist. Der Stammkunde ist zuerst **nur für den Kellner sichtbar**, der ihn angelegt hat.
- **Bestellen:** Auf der Startseite unter „⭐ Stammkunden“ den Kunden **antippen** → Daten und Bestellung sind ausgefüllt, nur noch bestätigen.
- **Anpassen:** Kunden **gedrückt halten** (oder ⋯) → „Diese Bestellung anpassen“. Am Ende wählen: „Nur diese Bestellung“ (Vorlage bleibt) oder „Vorlage dauerhaft aktualisieren“.
- **Chef:** Reiter „⭐ Stammkunden“ – alle sehen, bearbeiten, löschen, neu anlegen und mit „👥 Für alle freigeben“ an alle Kellner geben. Freigegebene Vorlagen kann nur der Chef dauerhaft ändern.
- **Datenschutz:** Gespeichert werden nur Name, Telefon, bei Lieferung die Adresse und die Bestellvorlage. Stammkunden liegen getrennt von den Tagesbestellungen; „Tag abschließen“ löscht sie nicht. Nicht mehr benötigte Kunden löschen (Filter „Über 12 Monate nicht genutzt“).

## Karte bearbeiten (Chef)
- Reiter „📋 Karte“: Suche nach Nummer oder Name, Artikel antippen → Name, Beschreibung, Preis oder Größen/Einheiten (z. B. 0,5 l · 2,0 l) ändern.
- Löschen: „🗑 Löschen“ → „Wirklich löschen?“ nochmal tippen. Danach 8 Sekunden „↩ Rückgängig“; gelöschte Artikel stehen unter „🗑 Gelöscht“ und können wieder auf die Karte.
- „↺ Original“ setzt einen Artikel auf den Stand aus menu.js zurück.

## Favoriten (Kellner)
- Über der Karte erscheint „⭐ Häufig“ mit den Artikeln, die dieser Kellner auf diesem Gerät am häufigsten bestellt.
