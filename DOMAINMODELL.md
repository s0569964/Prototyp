# Domainmodell

## Annahmen

1. Studierende reservieren Räume für Projekte eines Hochschulcampus.
2. Der Kernprozess läuft für eine Person oder eine Projektgruppe.
3. Eine Reservierung umfasst einen Raum, einen Zeitraum und einen Titel.
4. Konflikte werden ausgeschlossen: Jeder Raum kann zu einem Zeitpunkt nur einmal reserviert sein.
5. Die Demonstration verwendet konsistente Beispieldaten und benötigt kein Backend.

## Fachliche Begriffe

| Begriff | Definition |
|---|---|
| Studierende Person | Eine Person, die einen Raum für Projektarbeit sucht oder reserviert. |
| Projektgruppe | Eine Gruppe Studierender, die gemeinsam in einem Raum arbeiten möchte. |
| Raum | Ein nutzbarer Campus-Raum mit festen Eigenschaften. |
| Verfügbarkeit | Zeitslots, in denen ein Raum nicht reserviert ist. |
| Reservierung | Die verbindliche Zuweisung eines Raums an eine Projektgruppe für einen Zeitraum. |
| Projekt | Die gemeinschaftliche Aufgabe, für die ein Raum reserviert wird. |

## Domainobjekte

### Raum

- Attribute: Name, Gebäude, Etage, Kapazität, Ausstattung
- Zustände: verfügbar, reserviert
- Aktionen: suchen, nach Eigenschaften filtern
- Beziehungen: hat Verfügbarkeiten und Reservierungen

### Reservierung

- Attribute: Raum, Startzeit, Endzeit, Projektname, Projektgruppe
- Zustände: aktiv, storniert
- Aktionen: erstellen, anzeigen, stornieren
- Beziehungen: gehört zu Raum und Projektgruppe

### Projektgruppe

- Attribute: Name, Mitglieder
- Zustände: aktiv
- Aktionen: auswählen, Mitglieder verwalten
- Beziehungen: besitzt Reservierungen

### Verfügbarkeitsfenster

- Attribute: Raum, Startzeit, Endzeit
- Aktionen: auswählen
- Beziehungen: gehört zu einem Raum

## Fachliche Regeln

- Eine Reservierung darf nur innerhalb eines freien Zeitfensters liegen.
- Zwei aktive Reservierungen desselben Raumes dürfen sich zeitlich nicht überschneiden.
- Die Dauer liegt zwischen 30 Minuten und vier Stunden.
- Eine Reservierung benötigt einen Projektnamen und eine Projektgruppe.
- Stornierte Reservierungen setzen den Zeitraum wieder frei.

```mermaid
erDiagram
    RAUM ||--o{ RESERVIERUNG : "wird gebucht"
    RAUM ||--o{ VERFUEGBARKEITSFENSTER : "stellt bereit"
    PROJEKTGRUPPE ||--o{ RESERVIERUNG : "bucht"
    VERFUEGBARKEITSFENSTER }o--|| RAUM : "gehört zu"
```
