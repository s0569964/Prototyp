# Screen-Konzept

## Priorisierung

### Muss
- Datum und Zeitraum auswählen
- Raumliste mit freien Räumen
- Raumdetail mit Kapazität und Ausstattung
- Reservierung mit Projektname und Projektgruppe
- Aktive Reservierung bestätigen
- Reservierung stornieren

### Sollte
- Filtern nach Gebäude, Mindestkapazität und Ausstattung
- Leere und fehlerhafte Zustände
- Übersicht aller eigenen Reservierungen

### Optional
- Mehrere Projektgruppen verwalten
- Kalenderansicht
- Dauerhafte Speicherung

## Screen 1: Raum finden

**Zweck:** Einstieg und Auswahl eines passenden freien Raums.

**Angezeigte Informationen:**
- Datum
- Startzeit und Endzeit
- Filter für Gebäude
- Mindestkapazität
- Ausstattung
- Anzahl passender Räume

**Aktionen:**
- Zeitraum ändern
- Raumfilter ändern
- Raum auswählen
- Zu „Meine Reservierungen“ wechseln

**Navigation:**
- Jeder passende Raum führt zum Raumdetail.
- Die Reservierungsübersicht ist über die Hauptnavigation erreichbar.

**Leerzustand:**
- „Keine passenden Räume gefunden.“
- Hinweis zum Erweitern des Zeitraums oder der Filter.

## Screen 2: Raumdetails

**Zweck:** Prüfung eines Raums und seines gewählten Zeitraums.

**Angezeigte Informationen:**
- Raumname
- Gebäude und Etage
- Kapazität
- Ausstattung
- Gewünschter Zeitraum
- Verfügbarkeit

**Aktionen:**
- Zurück zur Raumliste
- Reservierung beginnen

**Fehlerzustand:**
- Überschneidung oder nicht mehr verfügbar: Reservierung wird nicht angeboten und ein Hinweis erklärt die Situation.

## Screen 3: Reservierung erstellen

**Zweck:** Abschluss der Raumbuchung.

**Angezeigte Informationen:**
- Raum
- Datum
- Zeitraum

**Eingaben:**
- Projektname
- Projektgruppe

**Aktionen:**
- Reservierung bestätigen
- Zurück zum Raumdetail

**Rückmeldungen:**
- Pflichtfeldhinweis bei fehlendem Projektname oder Projektgruppe
- Erfolgsmeldung nach Anlegen der Reservierung

## Screen 4: Reservierung bestätigt

**Zweck:** Ergebnis sichtbar machen und weiterführende Verwaltung ermöglichen.

**Angezeigte Informationen:**
- Raum
- Datum
- Zeitraum
- Projektname
- Projektgruppe
- Status „Aktiv“

**Aktionen:**
- Reservierung stornieren
- Weiteren Raum suchen
- Alle eigenen Reservierungen öffnen

**Stornierungsdialog:**
- Kurz bestätigen, ob die Reservierung wirklich storniert werden soll.
- Bei Bestätigung Status „Storniert“ und Freigabe des Zeitraums.

## Screen 5: Meine Reservierungen

**Zweck:** Aktive und vergangene Reservierungen verwalten.

**Angezeigte Informationen:**
- Gruppierung nach aktiv und storniert
- Raum
- Datum
- Zeitraum
- Projektname
- Projektgruppe

**Aktionen:**
- Neue Suche starten
- Aktive Reservierung öffnen
- Aktive Reservierung stornieren

**Leerzustand:**
- „Noch keine Reservierung.“
- Deutlicher Einstieg „Raum finden“.

## Prozessübergänge

```mermaid
flowchart LR
    A[Raum finden] --> B[Raumdetails]
    B --> C[Reservierung erstellen]
    C --> D[Reservierung bestätigt]
    D --> E[Meine Reservierungen]
    A --> E
    E --> D
    E --> A
```
