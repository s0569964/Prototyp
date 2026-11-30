# Kernprozess: Raum reservieren

## POV

**Zielgruppe:** Studierende  
**Ausgangssituation:** Mehrere Studierende benötigen einen ruhigen Ort für gemeinsame Projektarbeit.  
**Problem:** Geeignete leere Räume sind schwer zu finden.  
**Gewünschtes Ergebnis:** Eine passende freie Ressource schnell reservieren und gemeinsam nutzen.

## Prozess

- **Auslöser:** Studierende möchten einen freien Raum für Projektarbeit finden.
- **Beteiligte Rollen:** reservierende Person und Projektgruppe
- **Ausgangszustand:** Keine aktive Reservierung für den gewünschten Zeitraum

1. Studierende Person öffnet die Raumübersicht.
2. Sie gibt Datum und gewünschten Zeitraum ein.
3. Sie filtert optional Gebäude, Größe oder Ausstattung.
4. Das System zeigt freie Räume als Karten oder Liste.
5. Die Person wählt einen Raum aus.
6. Sie prüft Raumdetails und freien Zeitraum.
7. Sie gibt Projektname und Projektgruppe ein.
8. Das System prüft Verfügbarkeit und Fachregeln.
9. Bei Erfolg wird eine aktive Reservierung erstellt.
10. Das System zeigt die Reservierungsübersicht und ermöglicht Stornierung.

## Zustandsänderungen

- Raum: Der gewählte Zeitraum wechselt von `verfügbar` zu `reserviert`.
- Reservierung: Wird als `aktiv` angelegt.
- Stornierung: Reservierung wechselt zu `storniert`, der Zeitraum wird wieder `verfügbar`.

## Ergebnis

Die Studierenden haben eine bestätigte Reservierung mit Raum, Zeitraum und Projektgruppe. Diese Reservierung ist in der Übersicht auffindbar und kann storniert werden.

## Leerlauf und Fehler

- Keine passenden Räume: Hinweis und Möglichkeit zur Anpassung von Zeitraum oder Filter.
- Überschneidender Zeitraum: Reservierung wird nicht angelegt und ein Konflikt wird erklärt.
- Fehlende Eingaben: Pflichtfelder werden hervorgehoben.
