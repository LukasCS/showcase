/**
 * German texts of the site: a machine-assisted translation of content/projects.ts and of the page texts in
 * content/i18n/en.ts. Every page in this language says so in a visible note (ui['translation.note']).
 * Project names, product names, code, commands and every number are kept as in the English; test/i18n.test.ts
 * compares the keys, the {placeholders} and the digits with the English.
 * Texts shown inside the projects' own apps (button labels, puzzle titles) may stay in English on purpose.
 *
 * Use: `ui` holds the page texts with {placeholders}; `localize(project)` returns a project with its texts in
 * this language; anything missing stays in English.
 */
import type { Project } from '../projects';

export const STATUS = 'machine-assisted translation' as const;
export const LANG = 'de' as const;

export const ui = {
  "meta.title": "Found Skills: ein Projekt pro Skill",
  "meta.titleTemplate": "%s · Found Skills",
  "meta.description": "{count} fertige Projekte, jedes gebaut, um einen Skill zu lernen und zu zeigen: Spiele, Tools und Backends, die Sie im Browser ausprobieren können.",
  "nav.skip": "Zum Inhalt springen",
  "nav.projects": "Projekte",
  "nav.github": "GitHub",
  "nav.language": "Sprache",
  "foot.finished": "{count} von {planned} geplanten Projekten sind fertig. Jedes wurde laufend gesehen, bevor es hier aufgeführt wurde.",
  "foot.builtWith": "Gebaut mit Next.js als einfache Dateien.",
  "foot.source": "Quellcode dieser Website",
  "home.eyebrow": "Lukas Brkovic Leighton · Ein Projekt pro Skill",
  "home.title": "Skills sind glaubwürdiger, wenn man damit spielen kann.",
  "home.lead": "Eine Liste von {planned} Skills, die Stellenanzeigen verlangen, und ein Projekt für jeden: klein, fertig und nützlich oder unterhaltsam. {count} sind fertig. {live} davon laufen direkt hier im Browser.",
  "grid.heading": "Projekte",
  "grid.all": "Alle",
  "grid.filterGroup": "Projekte filtern",
  "grid.onlyLive": "Nur was im Browser läuft",
  "grid.countAll": "Alle {count} Projekte",
  "grid.countSome": "{shown} von {count} Projekten",
  "grid.none": "Nichts passt zu beiden Filtern. Entfernen Sie einen.",
  "kind.game": "Spiele",
  "kind.tool": "Tools",
  "kind.library": "Bibliotheken",
  "kind.backend": "Backends",
  "kind.learning": "Spielend lernen",
  "card.live": "Läuft im Browser",
  "card.recorded": "Ein aufgezeichneter Lauf zum Ansehen",
  "card.noLive": "Läuft mit einem Befehl",
  "project.eyebrow": "Skill {row} des Plans: {skill}",
  "project.eyebrowExtra": "Über den Plan hinaus: {skill}",
  "project.readCode": "Code lesen",
  "project.what": "Was es ist",
  "project.noAddress": "Keine öffentliche Adresse.",
  "project.checked": "Wie es geprüft wurde",
  "project.stack": "Gebaut mit",
  "project.pictures": "Bilder",
  "project.otherProjects": "Weitere Projekte",
  "project.before": "Zurück",
  "project.next": "Weiter",
  "project.backTo": "Zurück zu",
  "project.allProjects": "allen Projekten",
  "demo.title": "Hier ausprobieren",
  "demo.stop": "Anhalten",
  "demo.start": "{name} auf dieser Seite starten",
  "demo.loadsFrom": "Es lädt von",
  "demo.iframeTitle": "{name}, laufend",
  "notFound.title": "Unter dieser Adresse gibt es keine Seite.",
  "notFound.lead": "Das Projekt wurde vielleicht umbenannt.",
  "notFound.link": "Alle Projekte sind auf der Startseite aufgeführt.",
  "translation.note": "Maschinell unterstützte Übersetzung."
} as const;

type Texts = {
  skill: string;
  tagline: string;
  summary: string[];
  checks: string[];
  noLive?: string;
  liveLabel?: string;
  shots?: Record<string, string>;
};

export const texts: Record<string, Texts> = {
  "one-query-world": {
    "skill": "PostgreSQL",
    "tagline": "Ein Roguelike, dessen gesamte Logik SQL ist.",
    "summary": [
      "Der Client liest eine Taste, sendet eine Abfrage und gibt die Antwort aus. Alles andere geschieht in PostgreSQL: Die Höhle wird erzeugt, die Monster finden ihren Weg mit einer rekursiven Abfrage, das Sichtfeld wird berechnet, der Bildschirm wird gezeichnet, Row-Level Security hält die anderen Spieler fern, und LISTEN/NOTIFY benachrichtigt alle, die zuschauen.",
      "Beim Bauen fanden sich vier erzählenswerte Datenbankfehler, darunter ein Abfrageplan, der nie endete, und Würfel, die von seriellen IDs abhingen."
    ],
    "checks": [
      "Ein Bot spielt sechs ganze Höhlen über die drei Spielerfunktionen und gewinnt fünf.",
      "29 Tests gegen ein echtes PostgreSQL 17, auch in GitHub Actions."
    ],
    "liveLabel": "Im Browser spielen",
    "shots": {
      "one-query-world-1": "Der Bot ist im Browser aus Höhle 1 entkommen: PostgreSQL 17.5 im Tab, Tiefe 3/3, 17 Siege, Zug 238.",
      "one-query-world-2": "8 Schummelversuche als Spielerin ana, jeder von der Datenbank mit permission denied abgelehnt."
    }
  },
  "arcade-in-a-box": {
    "skill": "Docker",
    "tagline": "Fünf Spiele, acht Container, ein Befehl. Das kleinste Image gewinnt.",
    "summary": [
      "Jedes Spiel läuft in einem eigenen Container, jeder auf andere Weise gebaut: ein eigener Webserver in C (92-kB-Image), Rust, Go, nginx und Python (176 MB). Eine Lobby ist der einzige Eingang; ein Score-Dienst speichert die Highscores auf einem Volume; ein Container, der einmal läuft, misst die Tabelle der Image-Größen.",
      "Jeder Container hat ein schreibgeschütztes Dateisystem, keine Linux-Capabilities und keinen Root-Benutzer, und die Spiele liegen in einem Netzwerk ohne Weg nach draußen. Die Seite hier ist eine statische Kopie derselben Lobby und Spiele."
    ],
    "checks": [
      "39 Prüfungen: Docker wird zu jedem Container befragt, jedes Spiel wird in Chrome bis zum Ende gespielt, die Punkte überstehen down und up.",
      "Alle sieben Container stoppen in etwa 1 Sekunde; ein Spiel-Container kann das Internet nicht erreichen und seine Dateien nicht schreiben.",
      "Derselbe Lauf besteht auf dem GitHub-Linux-Runner. A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Die statische Kopie spielen",
    "shots": {
      "arcade-in-a-box-1": "Die Lobby: fünf Spiele mit dem Zustand ihrer Container, die Tabelle der Image-Größen und die Highscores.",
      "arcade-in-a-box-2": "Das Schiebepuzzle, in der Lobby gespielt; der Punktestand wird vom Score-Container gespeichert."
    }
  },
  "podpets": {
    "skill": "Kubernetes",
    "tagline": "Ein virtuelles Haustier, das ein Kubernetes-Pod ist. Sein Magen ist das Speicherlimit.",
    "summary": [
      "Eine Custom Resource namens Pet beschreibt das Haustier, und ein eigener Operator kümmert sich darum. Jede Sekunde verbraucht das Haustier mehr Speicher: Das ist sein Hunger. Füttert man es, wird der Speicher freigegeben. Vergisst man es zu füttern, stoppt der Kernel es wegen zu hohen Speicherverbrauchs, und das Haustier fällt in Ohnmacht. Löscht man seinen Pod, fällt es ebenfalls in Ohnmacht und wacht nach kurzer Pause in einem neuen Pod auf.",
      "kubectl get pets zeigt Art, Stimmung, Hunger und wie oft es ohnmächtig wurde, und die Events erzählen die Geschichte: Born, Awake, Fed, Fainted, Revived."
    ],
    "checks": [
      "13 von 13 Prüfungen auf einem echten k3s-Cluster (v1.31.4) in Docker auf dem Laptop: ein Pod wach 1,5 s nach dem Pet, gefüttert in 0,2 s, vom Kernel ausgehungert in 5,6 s.",
      "Der Lauf hier fand ein Image ohne das json-Modul, das den Operator abstürzen ließ; behoben."
    ],
    "liveLabel": "Den letzten Lauf ansehen",
    "shots": {
      "podpets-1": "Der letzte Lauf: vier Zeitmessungen, kubectl get pets mit einem wachen Wasserschwein und einem ohnmächtigen Hamster, die 13 Prüfungen und das Operator-Log."
    }
  },
  "boss-bars": {
    "skill": "Observability",
    "tagline": "Laufende Dienste als Raid-Bosse, mit Lebensbalken aus ihren Traces.",
    "summary": [
      "Vier Dienste senden OpenTelemetry-Spans. Ein Collector zählt sie, Prometheus-Regeln machen aus den Zählungen alle zwei Sekunden einen Gesundheitswert und lösen Alarme aus, Alertmanager meldet sie an die Anzeige, und Grafana stellt dieselben Zahlen als Graphen dar. Drei Knöpfe pro Boss beschädigen ihn wirklich: langsam, Fehler, niedergeschlagen.",
      "Die Anzeige nennt die Ursache des Problems und seine Opfer: Wenn oracle ausgefallen ist, wird gate von forge getroffen und forge von oracle. Ein Boss, den niemand mehr erreicht, wird als still angezeigt, nicht beschuldigt. Die veröffentlichte Seite spielt eine Aufzeichnung eines echten Laufs ab."
    ],
    "checks": [
      "31 Prüfungen auf dem Laptop und auf dem GitHub-Actions-Runner: Der Stack startet, Chrome trifft zwei Bosse, auf Balken, Urteile, Alarme und Heilung wird gewartet.",
      "9 Tests der Urteilslogik; Prometheus meldet alle 9 Regeln als gesund; alle fünf Grafana-Panels haben Daten.",
      "Traces werden gezählt, nicht gespeichert: Kein einzelner Aufruf kann geöffnet werden. A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Den aufgezeichneten Raid ansehen",
    "shots": {
      "boss-bars-1": "Oracle niedergeschlagen: oracle wird als Ursache genannt, forge und gate als seine Opfer, vault ist in Ordnung.",
      "boss-bars-2": "Das Grafana-Dashboard: Gesundheit, Aufrufe, Fehlschläge und das 95. Perzentil über die Zeit, mit markierten Alarmen."
    }
  },
  "dungeonmaster-mcp": {
    "skill": "MCP-Server",
    "tagline": "Eine Textwelt, deren Tools jeden KI-Agenten sie als Spielleiter führen lassen.",
    "summary": [
      "Ein Model-Context-Protocol-Server mit 18 Tools, 4 Ressourcen und einem Prompt. Der Agent erzählt die Geschichte; der Server hält die Fakten fest: wer wo ist, was in der Tasche ist, was die geseedeten Würfel ergaben. Ein Tool, das das Verlangte nicht kann, antwortet mit dem, was stattdessen funktionieren würde.",
      "Ein zweiter Bildschirm zeigt den Spielern den Tisch ohne die Geheimnisse des Spielleiters."
    ],
    "checks": [
      "58 Tests, die meisten davon gegen den Server als eigenen Prozess.",
      "Eine echte Agenten-Sitzung: 17 Tool-Aufrufe, keiner abgelehnt. Das Protokoll liegt im Repository.",
      "Der Spielerbildschirm in Chrome geöffnet: 6 Prüfungen."
    ],
    "liveLabel": "Die Tools im Browser aufrufen",
    "shots": {
      "dungeonmaster-mcp-1": "Der Spielerbildschirm eines laufenden Abenteuers.",
      "dungeonmaster-mcp-2": "Server und MCP-SDK im Browser: die aufgezeichnete Sitzung erneut abgespielt, 16 von 16 Antworten wie aufgezeichnet."
    }
  },
  "terraworld": {
    "skill": "Terraform",
    "tagline": "Ein eigener Terraform-Provider baut eine Voxelwelt; terraform plan zeigt den Diff.",
    "summary": [
      "resource \"world_castle\" setzt eine Burg aus Blöcken in eine Weltdatei. Erhöht man in der Konfiguration eine Mauer, listet terraform plan die Blöcke auf, die es hinzufügt, mit einer Seitenansicht der Änderung. Löscht man eine Burgdatei von Hand, baut der nächste apply sie wieder auf.",
      "Ein Browser-Viewer zeichnet die Welt aus dem State: drei Burgen, 1.314 Blöcke, drehen und zoomen."
    ],
    "checks": [
      "23 von 23 Prüfungen mit der echten terraform-CLI (v1.14.9): plan, apply, Drift und destroy, in Docker auf dem Laptop und in GitHub Actions.",
      "Der Viewer in Chrome: 3 Burgen, 1.314 Blöcke, Drehen und Zoomen zeichnen ihn neu."
    ],
    "liveLabel": "Die Welt drehen",
    "shots": {
      "terraworld-1": "Der Viewer zeichnet drei Blockburgen aus dem Terraform-State."
    }
  },
  "courtroom": {
    "skill": "LangChain und LangGraph",
    "tagline": "Drei KI-Agenten stellen ein moralisches Dilemma vor Gericht, und Sie sind die Jury.",
    "summary": [
      "Ein Ankläger und ein Verteidiger argumentieren abwechselnd, ein Richter hält Ordnung und belehrt die Jury, und der LangGraph-Graph pausiert mit interrupt, bis Sie das Urteil sprechen; dann schließt der Richter den Fall. Der Richter kürzt auch jede Rede, die ihr Wortlimit überschreitet.",
      "Die Agenten laufen mit einem freien offenen Modell auf Ihrem eigenen Computer über Ollama, ohne kostenpflichtige API. Die öffentliche Demo spielt geskriptete Prozesse ab und sagt das auch."
    ],
    "checks": [
      "Erster Lauf mit einem echten Modell auf dem Laptop: llama3.2:3b, im Median 3,39 s pro Rede, 68 Tokens/s; ein ganzer Prozess in Chrome, 6 von 6.",
      "30 Tests und 6 Seitenprüfungen in Docker und auf GitHub Actions. Das 3B-Modell überschritt in jeder Rede das Wortlimit."
    ],
    "liveLabel": "Einen geskripteten Prozess ansehen",
    "shots": {
      "courtroom-1": "Ein von llama3.2:3b geschriebener Prozess: Anklage und Verteidigung verhandeln den Fall des selbstfahrenden Autos."
    }
  },
  "100k": {
    "skill": "Go",
    "tagline": "Ein Go-Lobbyserver, der 100.000 WebSocket-Spieler in einem Prozess hielt.",
    "summary": [
      "Jeder Spieler ist eine WebSocket-Verbindung und sitzt in einem Raum mit 8 Plätzen. Der Server beantwortet Pings und gibt Chatzeilen an die anderen 7 weiter. Der WebSocket-Code nutzt nur die Go-Standardbibliothek.",
      "Ein Heap-Profil zeigte, dass der Standard-HTTP-Server nach dem Upgrade 8 KB Puffer pro Verbindung behielt. Ein eigener Handshake senkte den Speicher bei 100.000 Spielern von etwa 1,7 GB auf unter 0,7 GB."
    ],
    "checks": [
      "100.000 Spieler 60 s lang von einem Prozess auf dem Laptop gehalten (Docker, 4 CPUs): 0 fehlgeschlagen, 664.035 von 664.035 Pings beantwortet, 659 bis 684 MB, Round Trip p99 3,13 ms.",
      "14 Prüfungen: Race-Tests, zwei kleinere Läufe und die Live-Seite in Chrome, die als Spieler beitritt und chattet."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "100k-1": "Die Graphenseite spielt den Lauf ab: Die Verbindungen steigen auf 100.000, der Speicher auf etwa 680 MB."
    }
  },
  "chilegraph": {
    "skill": "GraphQL",
    "tagline": "Eine GraphQL-API über Chiles Erdbeben, Wetter und Feiertage.",
    "summary": [
      "Drei öffentliche Feeds hinter einem Schema. Eine einzige Anfrage kann fragen, welche Beben in der Nähe einer Stadt waren, wie das Wetter dort gerade ist und ob der Tag ein Feiertag war. Eine Subscription spielt die letzten Stunden ab und sendet dann jedes neue Beben einmal.",
      "Fünfzehn Wetter-Resolver werden zu einer Anfrage, ein ausgefallener Feed leert nur seine eigenen Felder, und eine Anfrage, die zu teuer werden könnte, wird abgelehnt, bevor etwas läuft. Die Engine läuft im Browser-Tab und, unverändert, hinter einem Node-Server mit Server-Sent Events."
    ],
    "checks": [
      "15 Tests gegen Antworten, die von den echten Feeds aufgezeichnet wurden, auch in einem Node-24-Container.",
      "41 Prüfungen in Chrome: im Tab, gegen den Node-Server und mit den Live-Feeds. Die veröffentlichte Seite wird mit demselben Skript geprüft.",
      "A11y Sheriff: 0 Verstöße nach einer Korrektur."
    ],
    "liveLabel": "Den Graphen fragen",
    "shots": {
      "chilegraph-1": "Eine Karte von Chile mit den letzten Erdbeben als Kreise und fünfzehn Städten mit ihrer Temperatur, neben einem Feld mit einer GraphQL-Anfrage.",
      "chilegraph-2": "Der Live-Feed unter der Karte: zwei abgespielte Beben mit Magnitude, Ort und nächster Stadt."
    }
  },
  "zoo-keeper": {
    "skill": "MLOps",
    "tagline": "Ein kleines Modell trainiert sich wöchentlich neu, mit Drift-Alarm, Canary und Rollbacks.",
    "summary": [
      "Das Modell sagt voraus, welche Spieler eines Onlinespiels nächste Woche zurückkommen. Jede Woche bewertet es die aktiven Spieler, beurteilt den Canary der letzten Woche mit einem gepaarten Test gegen den Champion, prüft auf Drift und trainiert neu. MLflow erfasst jeden Lauf und hält Champion und Challenger als Registry-Aliase.",
      "In den simulierten 12 Wochen löst ein Spiel-Patch in Woche 7 den Drift-Alarm aus, und ein Exportfehler, der die Offline-Prüfung besteht, wird von seinem Canary erkannt und in Woche 11 zurückgerollt."
    ],
    "checks": [
      "11 von 11 Prüfungen auf dem Laptop: 25 MLflow-Läufe, 13 Versionen, 9 Promotions, 2 Rollbacks; das fehlerhafte Modell wurde nie ausgeliefert.",
      "Die Aufteilung beim Ausliefern schickte 10,2 % von 3.000 Spielern zum Canary; 3.000 von 3.000 Antworten stimmten mit der Registry überein."
    ],
    "liveLabel": "Die 12 Wochen ansehen",
    "shots": {
      "zoo-keeper-1": "Genauigkeit des Champions über 12 Wochen: der Einbruch in Woche 7, die Spalten des Drift-Alarms und die Rollbacks, mit der Tabelle Woche für Woche."
    }
  },
  "latam-job-report": {
    "skill": "ETL und Datenpipelines",
    "tagline": "Stellenanzeigen aus 9 Ländern Lateinamerikas, bereinigt in DuckDB, mit Wochenbericht.",
    "summary": [
      "Extrahieren, laden, transformieren, prüfen, berichten: Jeder Tag kommt als eine Datei an, wird in einer Transaktion geladen und mit SQL bereinigt. Ländernamen in drei Sprachen, Gehälter in Landeswährung, vertauschte Minima und Maxima und erneut veröffentlichte Anzeigen werden alle korrigiert, und zehn Datenqualitätsregeln stoppen einen fehlerhaften Tag mit Exit-Code 3.",
      "Der Bericht läuft auf echten Anzeigen von Get on Board, einer Tech-Jobbörse für Lateinamerika, gelesen über deren öffentliche API: 596 offene Stellen am 2026-12-11, 318 verschiedene Anzeigen in 12 Wochen, wenn Stellen außerhalb der 9 Länder und erneut veröffentlichte Anzeigen beiseitegelassen werden. Eine synthetische Stichprobe, absichtlich unordentlich, treibt die Tests und die Zeitmessungen an."
    ],
    "checks": [
      "Auf dem Laptop in Docker: jede Zeilenzahl der Stichprobe erneut (5.571 Rohzeilen, 5.213 Anzeigen), der 84-Tage-Backfill in 5,2 bis 5,8 s, check.sh 8 von 8.",
      "Der echte Bericht, aus dem eingecheckten Snapshot neu gebaut, gleicht dem veröffentlichten; 11 Prüfungen in Chrome."
    ],
    "liveLabel": "Den Bericht öffnen",
    "shots": {
      "latam-job-report-1": "Der Wochenbericht zu echten Get-on-Board-Anzeigen: 32 Anzeigen in der Woche vom 30. Nov., Anzeigen pro Woche und Länder."
    }
  },
  "coin-flip-casino": {
    "skill": "Statistik und A/B-Tests",
    "tagline": "A/B-Tests lernen, indem man zuerst dabei verliert.",
    "summary": [
      "Drei kleine Spiele über die Arten, wie ein Experiment lügt: zu oft auf das Ergebnis schauen, es mit zu wenigen Besuchern laufen lassen und einen echten Unterschied von Glück unterscheiden. Die Spiele führen simulierte Experimente im Browser aus, während Sie zusehen.",
      "Darunter liegt eine Statistikbibliothek ohne Abhängigkeiten: ein z-Test, Konfidenzintervalle, Stichprobengröße und Teststärke."
    ],
    "checks": [
      "Auf der veröffentlichten Seite: 20-maliges Nachschauen ergibt 25,8 % falsche Gewinner, ein einziger Blick etwa 5 von 100; Stichprobengröße 3.841; Power 81 %.",
      "10 Unit-Tests, auch in GitHub Actions."
    ],
    "liveLabel": "Spielen",
    "shots": {
      "coin-flip-casino-1": "Das erste Spiel des Casinos: die Falle des Zwischendurch-Schauens.",
      "coin-flip-casino-2": "Das zweite Spiel des Casinos: wie viele Besucher genug sind."
    }
  },
  "audit-quest": {
    "skill": "Compliance",
    "tagline": "Prüft ein Repository und ein Cloud-Konto und ordnet die Nachweise SOC 2 und ISO 27001 zu.",
    "summary": [
      "32 Prüfungen: Secrets in den Dateien und in der Git-Historie, Schlüsseldateien, Berechtigungen der CI-Tokens, MFA, alte Zugriffsschlüssel, öffentliche Buckets, offenes SSH, unverschlüsselte Datenbanken und mehr. Jede wird 12 SOC-2- und 21 ISO/IEC-27001:2022-Kontrollen zugeordnet, und das Ergebnis ist ein HTML-Bericht und eine JSON-Nachweisdatei.",
      "Nur Standardbibliothek, keine Cloud-API: Die Kontoseite liest eine JSON-Beschreibung. Der Bericht sagt klar, dass das Bestehen aller Prüfungen ein System nicht konform macht."
    ],
    "checks": [
      "9 von 9 auf dem Laptop: das Prüfskript in Docker, 32 Prüfungen in den Nachweisen, der Berichtsfilter in Chrome.",
      "Es prüft sein eigenes Repository in GitHub Actions; diese Prüfung führte dazu, dass die Workflows jede Action pinnen."
    ],
    "liveLabel": "Den Demobericht lesen",
    "shots": {
      "audit-quest-1": "Der Demobericht: Übersichtsfelder für SOC 2, ISO 27001 und die 32 Prüfungen, dann die SOC-2-Kontrollen mit ihren fehlschlagenden Nachweisen."
    }
  },
  "will-it-reject-me": {
    "skill": "scikit-learn",
    "tagline": "Ein Klassifikator für meine eigenen Bewerbungen, ehrlich bewertet.",
    "summary": [
      "Vier scikit-learn-Modelle versuchen vorherzusagen, welche meiner Bewerbungen innerhalb von fünf Tagen abgelehnt werden. Bei 115 beantworteten Bewerbungen ist das beste nicht besser als Zufall, und der Bericht zeigt das, statt es zu verbergen.",
      "Gruppierte Kreuzvalidierung nach Unternehmen, ein Permutationstest, der die Auswahl des besten Modells wiederholt, eine Prüfung mit erfundenen Daten, bei denen die Wahrheit bekannt ist, und die Zahl der Bewerbungen, die nötig wäre, um mehr zu wissen. Nur Summen werden veröffentlicht."
    ],
    "checks": [
      "6 Tests, einer davon beweist, dass ein Unternehmen nie auf beiden Seiten einer Aufteilung liegt.",
      "11 Prüfungen in Chrome auf der gebauten und auf der veröffentlichten Seite.",
      "A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Den Bericht lesen",
    "shots": {
      "will-it-reject-me-1": "Der Bericht: die Antwort, vier Summen, ein Diagramm mit vier Modellen innerhalb des Zufallsbereichs und Tabellen.",
      "will-it-reject-me-2": "Das Diagramm der vier Modelle im Dunkelmodus."
    }
  },
  "jobsapp-public": {
    "skill": "FastAPI",
    "tagline": "Ein FastAPI-Server, der in Ihrem Browser-Tab läuft.",
    "summary": [
      "Ein bereinigter Ausschnitt meiner eigenen Jobsuche-App, mit einer erfundenen Person und erfundenen Anzeigen. Jede Anzeige bekommt eine Punktzahl von 0 bis 100 und einen Satz für jeden Punkt, ein angepasster Lebenslauf entsteht durch Umsortieren, und jeder Lebenslauf wird auf Skills und Zahlen geprüft, die der Master-Lebenslauf nicht zeigt.",
      "Die veröffentlichte Seite lädt die echte Python-Anwendung (FastAPI, Pydantic, SQLite) in den Tab und zeigt jede Anfrage, die sie beantwortet. Derselbe Code läuft unverändert als normaler Server."
    ],
    "checks": [
      "12 Tests mit dem Testclient von FastAPI, einer davon über die Brücke ohne Socket, die der Tab nutzt.",
      "Derselbe Besuch zweimal in Chrome, im Tab und gegen den echten Server: 41 von 41. 20 von 20 auf der veröffentlichten Seite.",
      "A11y Sheriff: 0 Verstöße auf der Startseite."
    ],
    "liveLabel": "Die App nutzen",
    "shots": {
      "jobsapp-public-1": "Die Stellenliste, beste Punktzahl zuerst, mit einem Bereich rechts, der jede Anfrage auflistet, die die Seite an die API gesendet hat.",
      "jobsapp-public-2": "Die Lebenslaufprüfung, rot: Sie fand Kubernetes und die Zahl 4.000, die der Master-Lebenslauf nicht zeigt."
    }
  },
  "a11y-sheriff": {
    "skill": "Playwright",
    "tagline": "Reitet durch eine Website und schreibt auf, was Menschen aussperrt.",
    "summary": [
      "Ein Crawler auf Playwright-Basis, der jede Seite in einem echten Browser öffnet, sie gegen Barrierefreiheitsregeln prüft (Kontrast, Tastaturfallen, Zielgrößen, Reihenfolge der Überschriften und mehr) und einen Bericht mit einem Bild jedes Verstoßes schreibt, den schlimmsten zuerst.",
      "Die anderen Projekte auf dieser Website liefen vor ihrer Veröffentlichung durch ihn. Diese Website ebenfalls."
    ],
    "checks": [
      "Gegen seine zwei veröffentlichten Testseiten: 19 Verstöße bei der Bad Bakery, 0 bei der Good Bakery, 0 im eigenen Bericht.",
      "13 Tests mit einem echten Browser, auch in GitHub Actions, das bei jedem Push beide Berichte veröffentlicht."
    ],
    "liveLabel": "Einen Bericht lesen",
    "shots": {
      "a11y-sheriff-1": "Ein Bericht des Sheriffs mit seinen nach Rang geordneten Verstößen.",
      "a11y-sheriff-2": "Ein Befund, wie der Bericht ihn zeigt: Text mit zu wenig Kontrast."
    }
  },
  "deadlock-zoo": {
    "skill": "MySQL",
    "tagline": "Acht Sperr- und Isolationsfehler hinter Glas. Knopf drücken und zusehen, wie sie beißen.",
    "summary": [
      "Jedes Exponat führt zwei echte Transaktionen gegen ein echtes MySQL aus und zeigt Schritt für Schritt, wo sie warten, scheitern oder Daten verlieren: ein Deadlock, ein Lost Update, ein Dirty Read, Write Skew, ein Gap Lock und drei weitere. Ein zweiter Knopf spielt dieselbe Geschichte mit der Korrektur ab. Nichts ist aufgezeichnet oder simuliert."
    ],
    "checks": [
      "Alle 8 Exponate in Chrome auf beide Arten gedrückt: Das Problem tritt wie beschrieben auf, mit der Korrektur nicht.",
      "18 Tests gegen ein echtes MySQL 8.4, auch in GitHub Actions."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "deadlock-zoo-1": "Das Deadlock-Exponat des Zoos, mit den Anweisungen beider Sitzungen.",
      "deadlock-zoo-2": "Das Gap-Lock-Exponat des Zoos.",
      "deadlock-zoo-3": "Die Wiedergabeseite: alle 8 Exponate in beiden Varianten gegen MySQL 8.4, mit den Urteilen."
    }
  },
  "deckless": {
    "skill": "C# und .NET",
    "tagline": "OBS-Szenen im Spiel mit globalen Hotkeys wechseln, ohne Stream Deck.",
    "summary": [
      "Eine Windows-Tray-App in C#, die Hotkeys mit RegisterHotKey registriert, damit sie auslösen, während ein Spiel den Fokus hat, und OBS über dessen WebSocket-API steuert: zu einer Szene wechseln, zurück zur vorherigen oder weiter zur nächsten. Sie spricht das Protokoll obs-websocket 5 selbst, einschließlich Passwort-Handshake, und verbindet sich neu, wenn OBS neu startet.",
      "deckless-cli führt denselben Code in einem Terminal unter Windows, macOS und Linux aus."
    ],
    "checks": [
      "Gegen ein echtes OBS 33 auf dem Laptop: Hotkeys, gedrückt während ein anderes Fenster den Fokus hatte, wechselten die Szene 40 von 40 Mal; nach einem Neustart von OBS verband es sich neu. 13 von 13.",
      "40 xUnit-Tests und 12 Kommandozeilenprüfungen gegen einen Fake-OBS-Server, auch in GitHub Actions."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "deckless-1": "OBS’ eigenes Bild seiner Programmausgabe, nachdem bei laufender Tray-App F22 gedrückt wurde: Starting Soon.",
      "deckless-2": "Die Wiedergabeseite: Build, 40 Tests, deckless-cli und die Hotkeys gegen ein echtes OBS 33, 13 von 13."
    }
  },
  "dbt-job-report": {
    "skill": "dbt",
    "tagline": "Die Jobbericht-Pipeline als dbt-Projekt: 11 Modelle, 33 Datentests und eine Doku-Site.",
    "summary": [
      "Dieselbe Bereinigung wie beim LatAm Tech Job Report, geschrieben als dbt-Modelle auf DuckDB: Staging, Core und vier wöchentliche Marts, mit Seeds für die Nachschlagetabellen, Datentests für jede Regel und zwei Unit-Tests. Eine Anzeige mit einem Datum in der Zukunft oder eine doppelte ID stoppt den Build.",
      "dbt docs generate schreibt die Dokumentation als eine HTML-Datei, die offline öffnet, mit der Lineage jedes Modells."
    ],
    "checks": [
      "dbt build PASS=53, keine Warnung und kein Fehler, 2,7 bis 3,4 s auf dem Laptop; check.sh 7 von 7.",
      "Auf der Stichprobe und auf den echten Get-on-Board-Anzeigen gleichen alle 8 Tabellen der einfachen Pipeline Zeile für Zeile (EXCEPT ALL in beide Richtungen); die Doku-Site in Chrome geprüft."
    ],
    "liveLabel": "Die Doku-Site öffnen",
    "shots": {
      "dbt-job-report-1": "Die generierte dbt-Doku-Site beim Anzeigenmodell mit seinen Spalten."
    }
  },
  "arena-de-sal": {
    "skill": "Rust",
    "tagline": "Eine Falling-Sand-Welt in Rust und WebAssembly.",
    "summary": [
      "Zehn Materialien, darunter Salz, Wasser, Sole, Dampf, Lava, Öl und Pflanzen, jedes mit ein paar kleinen Regeln pro Zelle. Zusammen tun sie, was in den Salzebenen der Atacama geschieht: Sole sinkt unter Süßwasser, die Sonne verdampft sie, und eine Salzkruste bleibt zurück. Mit dem Zeiger malen und zusehen.",
      "Etwa 500 Zeilen Rust ohne Abhängigkeiten; die WebAssembly-Datei ist 33 KB groß."
    ],
    "checks": [
      "Auf der veröffentlichten Seite: 120 Bilder pro Sekunde, keine Konsolenfehler, Malen mit dem Zeiger funktioniert.",
      "7 Rust-Tests, auch in GitHub Actions."
    ],
    "liveLabel": "Spielen",
    "shots": {
      "arena-de-sal-1": "Die Vulkanszene von Arena de Sal.",
      "arena-de-sal-2": "Die Salzseeszene von Arena de Sal."
    }
  },
  "jam-board": {
    "skill": "Django",
    "tagline": "Richtet Game Jams aus, mit einer Rangliste, die fair zu Spielen mit wenigen Wertungen ist.",
    "summary": [
      "Eine Django-Website mit den vier Phasen eines Jams: ein geheimes Thema, Einreichen, eine Abstimmungswoche, Ergebnisse. Drei Freunde, die 5 geben, schlagen nicht dreißig Fremde, die 4,6 geben: Jeder Durchschnitt wird zum Durchschnitt des Jams hingezogen, stark bei wenigen Wertungen und kaum bei vielen.",
      "Die Regeln, die nie brechen dürfen, sind Datenbank-Constraints, und die Live-Demo ist ein Snapshot, den die Website von sich selbst schreibt."
    ],
    "checks": [
      "51 Tests, einer davon ein ganzer Ablauf in einem echten Browser.",
      "Das Docker-Image wurde gebaut und ausgeführt.",
      "A11y Sheriff: 0 Verstöße auf 24 Seiten."
    ],
    "liveLabel": "Den Snapshot öffnen",
    "shots": {
      "jam-board-1": "Die Ergebnisse eines abgeschlossenen Jams: Platzierungen, angepasste Wertungen und das beste Spiel pro Kriterium.",
      "jam-board-2": "Ein Spiel wird von 1 bis 5 nach den Kriterien des Jams bewertet."
    }
  },
  "raft-royale": {
    "skill": "Verteilte Systeme",
    "tagline": "Ein Raft-Cluster, den Sie kaputtmachen dürfen.",
    "summary": [
      "Fünf Knoten einigen sich über ein Log mit einer eigenen Implementierung des Raft-Algorithmus. Den Leader beenden, das Netzwerk in zwei Teile schneiden, einen Chaos-Affen loslassen: Die Seite zeigt, was jeder Server glaubt, und ein Schiedsrichter prüft bei jedem Schritt die vier Sicherheitsregeln des Raft-Papers."
    ],
    "checks": [
      "Auf der veröffentlichten Seite: Wahl, Schreibvorgänge, ein beendeter Leader, eine Spaltung mit zwei Leadern, Heilung zu fünf gleichen Logs.",
      "14 Tests, darunter 300 zufällige Kriege mit 0 gebrochenen Regeln.",
      "Drei absichtliche Fehler im Algorithmus wurden alle von den Tests erkannt."
    ],
    "liveLabel": "Kaputtmachen",
    "shots": {
      "raft-royale-1": "Ein in zwei Teile geschnittenes Netzwerk: der alte Leader auf der kleinen Seite, ein neuer Leader auf der großen Seite gewählt.",
      "raft-royale-2": "Raft Royale mit losgelassenem Chaos-Affen."
    }
  },
  "chat-plays": {
    "skill": "Kafka",
    "tagline": "Eine Menge steuert per Abstimmung einen Rover übers Feld; jede Stimme zählt genau einmal.",
    "summary": [
      "Fünftausend simulierte Zuschauer stimmen alle zwei Sekunden ab; jede Stimme läuft durch Kafka. Zwei Zähler addieren sie und schreiben die neuen Zählungen und ihre Leseposition in einer Transaktion. Sie können mitten in einem Schreibvorgang abstürzen und zählen trotzdem jede Stimme einmal.",
      "Gemessen, während sich die Zähler an zufälligen Stellen selbst beendeten: 360.757 Stimmen gesendet, 360.757 gezählt, über 232 Abstürze hinweg. Derselbe Test ohne die Transaktion zählte 51.028 Stimmen doppelt. Die veröffentlichte Seite spielt eine Aufzeichnung eines echten Laufs ab."
    ],
    "checks": [
      "29 Prüfungen auf dem Laptop und auf dem GitHub-Actions-Runner: ein Nachweis in beiden Modi, das Live-Spiel in Chrome mit beiden Zählern über die Seite abgestürzt.",
      "16 Unit-Tests des Schiedsrichters, der Spielregeln, der Menge und der Anzeige.",
      "Ein Broker mit Replikationsfaktor 1: Exactly-once über Abstürze der Zähler hinweg, nicht über den Verlust des Brokers. A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "chat-plays-1": "Das Live-Spiel: das Feld, die Stimmen der letzten Runde und gesendet gegenüber gezählt für jede Runde.",
      "chat-plays-2": "Die Aufzeichnungsseite mit ihren Wiedergabesteuerungen und dem gemessenen Vergleich beider Schreibweisen."
    }
  },
  "one-ms-leaderboard": {
    "skill": "Redis",
    "tagline": "Eine Million Spieler und Ihr Rang in weniger als einer Millisekunde.",
    "summary": [
      "Die drei Dinge, die fast jedes Onlinespiel von Redis braucht, gebaut und gemessen: eine Rangliste auf einem Sorted Set, ein Rate Limiter ohne Race Conditions und eine Matchmaking-Warteschlange, die nie einen Spieler zwei Matches zuteilt, die letzten beiden jeweils als ein Lua-Skript. Die Seite zeigt die Zeit jedes Aufrufs."
    ],
    "checks": [
      "Mit 1.000.000 Spielern auf der Rangliste: ein Rangabruf dauert im Median 0,37 ms. 200 Anfragen im selben Augenblick gegen ein Limit von 10: genau 10 kommen durch.",
      "11 Tests gegen ein echtes Redis, auch in GitHub Actions."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "one-ms-leaderboard-1": "Die Ranglistenseite mit der Zeit jedes Redis-Aufrufs.",
      "one-ms-leaderboard-2": "20 Anfragen auf einmal: der Ratenbegrenzer lässt genau 5 durch, in einem aufgezeichneten Lauf.",
      "one-ms-leaderboard-3": "Die Wiedergabeseite: eine Million Spieler in Redis, das Serverprotokoll und die gemessenen Rang-Abfragen."
    }
  },
  "excel-dungeon": {
    "skill": "Excel (fortgeschritten)",
    "tagline": "Ein Dungeon Crawler aus Tabellenformeln, mit LAMBDA, Power Query und Makros.",
    "summary": [
      "Züge in eine Zelle eintippen, und etwa 8.700 Formeln berechnen die Kämpfe, Schlüssel, Türen, Gold und den Nebel des Krieges. Dasselbe Spiel ist auch eine einzige Formel: benannte LAMBDA-Funktionen, mit REDUCE über die Züge gefaltet, die Karte mit MAKEARRAY gezeichnet, und eine Zelle, die anzeigt, ob beide Engines übereinstimmen.",
      "Power Query lädt neue Level aus Textdateien. Die Makro-Arbeitsmappe fügt Zug-Schaltflächen, Pfeiltasten auf dem Spielblatt, Rückgängig und einen Level-Lader hinzu; die einfache Arbeitsmappe hat überhaupt keine Makros."
    ],
    "checks": [
      "410 Testspiele stimmen in LibreOffice und im echten Excel Zelle für Zelle mit einer Python-Kopie der Regeln überein; das echte Excel fand ein CHOOSE-Limit von 255 Zeichen, behoben mit HSTACK.",
      "Power Query 5 von 5 und jedes Makro 12 von 12 in einem versteckten Excel auf dem Laptop."
    ],
    "liveLabel": "Die Arbeitsmappe im Browser spielen",
    "shots": {
      "excel-dungeon-1": "Das Blatt Dungeon nach 40 Zügen: die vernebelte Karte, HP, Gold, Schlüssel und das letzte Ereignis.",
      "excel-dungeon-2": "Die Formeln der Arbeitsmappe im Browser neu berechnet, nach der gespeicherten Lösung: You escaped! Score: 80."
    }
  },
  "death-heatmap": {
    "skill": "Game- und Leveldesign",
    "tagline": "Fünf Platformer-Level, ein Designdokument und Telemetrie, wo Spieler sterben.",
    "summary": [
      "Bot-Playtester mit drei Fähigkeitsstufen spielten jede Version jedes Levels, insgesamt 5.600 Versuche, und jeder Tod wurde mit Ort und Ursache gespeichert. Die Heatmaps zeigten, was zu ändern war: ein Stachel zwei Kacheln nach einer Lücke, eine Decke, die keinen Platz zum Hüpfen ließ. Das Designdokument erklärt, warum sich jedes Level änderte und was die Zahlen taten.",
      "Die Playtester sind Bots, ein Modell menschlicher Fehler und keine Messung davon. Das Spiel zeichnet die Tode aller, die es spielen, im selben Format auf."
    ],
    "checks": [
      "Der Playtest mit festem Seed, erneut auf dem Laptop ausgeführt, lieferte alle 14 Telemetriedateien, die Zusammenfassung, die Heatmaps und beide Ergebnistabellen Byte für Byte identisch.",
      "In Chrome mit echten Tastendrücken gespielt: Bewegen, Sterben am ersten Stachel, der Tod gespeichert, die Heatmap angezeigt, Springen."
    ],
    "liveLabel": "Spielen",
    "shots": {
      "death-heatmap-1": "Das erste Level nach einem Tod, die Heatmap leuchtet um den ersten Stachel.",
      "death-heatmap-2": "Der Playtest-Bericht mit Abschlussraten pro Version und der Heatmap jeder Version."
    }
  },
  "shader-aquarium": {
    "skill": "Shader und Rendering",
    "tagline": "Zwölf von Hand geschriebene Shader, die in Ihrem Browser schwimmen.",
    "summary": [
      "Kaustiken auf Wasser, der Camanchaca-Nebel Nordchiles, ein Toon-Planet, Lava, ein Polarlicht und sieben weitere: jeder ein Fragment-Shader, keine Bilder geladen, keine Engine. Einen anklicken, um ihn groß zu sehen, neben seinem Code und einer Notiz, wie er funktioniert."
    ],
    "checks": [
      "In Headless-Chrome: alle 12 Shader kompilieren, und jede Kachel zeigt ein Bild."
    ],
    "liveLabel": "Hineinschauen",
    "shots": {
      "shader-aquarium-1": "Die Galerie mit zwölf laufenden Shadern.",
      "shader-aquarium-2": "Ein Shader in der großen Ansicht."
    }
  },
  "proof-of-score": {
    "skill": "Blockchain und Solidity",
    "tagline": "Eine Highscore-Tabelle auf einer Testchain, die jedes Spiel vor dem Speichern nachspielt.",
    "summary": [
      "Ein Solidity-Vertrag speichert einen Seed für jedes neue Snake-Spiel. Der Spieler sendet die Züge, zwei Bits pro Tick, und der Vertrag spielt das ganze Spiel noch einmal; er behält nur die Punktzahl, die sein eigenes Nachspielen ergibt, und lehnt eine falsche Punktzahl, ein doppelt gesendetes Spiel oder Züge nach dem Tod der Schlange ab.",
      "Die Seite spielt dasselbe Spiel in JavaScript, und die Tests prüfen, dass beide bei 300 zufälligen Spielen übereinstimmen. Kein echtes Netzwerk und kein Geld: Alles läuft auf einer lokalen Hardhat-Chain. Das Nachspielen kostet Gas im Verhältnis zum Spiel: 762.677 bis 2.266.880 für Spiele von 497 bis 1.582 Ticks."
    ],
    "checks": [
      "20 Tests und 21 Prüfungen auf dem Laptop in Docker; in Chrome wurden ein Bot-Spiel und ein gespieltes Spiel angenommen und eine falsche Punktzahl abgelehnt.",
      "Die veröffentlichte Seite spielt 12 von 12 aufgezeichneten Spielen bis zur Punktzahl des Vertrags nach. Sie beweist ein gültiges Spiel, nicht dass ein Mensch es gespielt hat."
    ],
    "liveLabel": "Aufgezeichnete Spiele nachspielen sehen",
    "shots": {
      "proof-of-score-1": "Die Live-Seite: das Snake-Spielfeld, die vom Vertrag gespeicherten Top 10 und die letzte Antwort.",
      "proof-of-score-2": "Die Aufzeichnungsseite spielt ein Spiel nach und zeigt, dass beide Punktzahlen übereinstimmen."
    }
  },
  "beat-grid": {
    "skill": "Vue",
    "tagline": "Eine Drum Machine, deren Songs Links sind.",
    "summary": [
      "Acht Trommeln mal sechzehn Schritte, jeder Klang wird im Moment des Abspielens von Code erzeugt. Der ganze Song wird in der Adresse gespeichert, also heißt einen Beat an jemanden schicken, einen Link schicken. Er kann auch als WAV-Datei gespeichert werden."
    ],
    "checks": [
      "Auf der veröffentlichten Seite, Ton stumm: Klicken, Ziehen, Abspielkopf, Link, Neuladen aus dem Link, ein WAV-Download, der nicht still ist.",
      "10 Unit-Tests, auch in GitHub Actions."
    ],
    "liveLabel": "Einen Beat bauen",
    "shots": {
      "beat-grid-1": "Das House-Pattern im Raster aus acht Trommeln und sechzehn Schritten.",
      "beat-grid-2": "Das Raster beim Abspielen."
    }
  },
  "login-lab": {
    "skill": "OAuth / OIDC",
    "tagline": "Eine Anmeldung Nachricht für Nachricht ansehen, dann auf sieben Arten brechen.",
    "summary": [
      "Ein OpenID-Connect-Provider und eine App, die ihm vertraut, nach den Spezifikationen in TypeScript geschrieben, ohne Auth-Bibliothek. Auf der Seite laufen beide in einem simulierten Netzwerk zusammen mit dem Browser eines Opfers und einem Angreifer, sodass jede Weiterleitung und jedes Token gezeigt werden kann.",
      "Sieben Angriffe laufen gegen neun Abwehrschalter, so wie Sie sie einstellen. Derselbe Code läuft auch als zwei echte Server."
    ],
    "checks": [
      "15 Tests: Jeder Angriff funktioniert bei ausgeschalteter Abwehr und wird von seiner eigenen Abwehr gestoppt; die Protokollregeln; eine Anmeldung über echte Sockets.",
      "19 Prüfungen in Chrome auf dem Playground und auf den echten Servern; die Playground-Prüfungen laufen auch auf der veröffentlichten Seite.",
      "A11y Sheriff: 0 Verstöße auf der Seite im Ausgangszustand."
    ],
    "liveLabel": "Das Lab öffnen",
    "shots": {
      "login-lab-1": "Eine Tabelle mit sieben Angriffen gegen neun Abwehrmaßnahmen, die Zellen, die einen Angriff stoppen, markiert.",
      "login-lab-2": "Eine Angriffskarte: gestoppt, mit den Nachrichten des Laufs aufgelistet."
    }
  },
  "gig-board": {
    "skill": "Ruby on Rails",
    "tagline": "Bands und Clubs in Nordchile buchen einander; die Datenbank verhindert Doppelbuchungen.",
    "summary": [
      "Clubs veröffentlichen ihre freien Abende, von Arica bis La Serena. Bands fragen ein Datum an, Clubs nehmen an oder lehnen ab, und Clubs können auch eine Band einladen, die ihnen gefällt. Zwanzig Leute, die im selben Moment auf Annehmen drücken, buchen trotzdem nur einen Auftritt: Die Regel steckt in der Datenbank, nicht nur im Code.",
      "Einfaches Rails 8.1 mit SQLite, serverseitig gerenderten Seiten und eigener Anmeldung. Die Race-Prüfung sendet 20 Annahmen gleichzeitig für ein Datum und 20 für eine Band an einem Datum und findet jedes Mal 1 angenommen und 19 abgelehnt."
    ],
    "checks": [
      "23 Tests (74 Assertions), die Race-Prüfung und Brakeman mit 0 Warnungen in Docker; der Lauf hier hob die Ruby-Version wegen einer gemeldeten CVE auf 3.3.14 an.",
      "11 Prüfungen in Chrome gegen den Produktions-Build: Eine Band fragt ein Datum an, der Club nimmt an, das Datum zeigt gebucht. Nicht gehostet: Es braucht einen Server."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "gig-board-1": "Die freien Termine in Nordchile mit dem Stadtfilter.",
      "gig-board-2": "Das Club-Dashboard, nachdem die Anfrage einer Band angenommen wurde.",
      "gig-board-3": "Die Wiedergabeseite: die Tests, die Race-Prüfung mit 20 Prozessen und die App in Chrome, Schritt für Schritt."
    }
  },
  "webhook-theater": {
    "skill": "Flask",
    "tagline": "Fängt Webhooks ab und spielt sie auf einer Bühne erneut ab.",
    "summary": [
      "Einen Dienst darauf richten, und jeder Webhook erscheint live auf einer Zeitleiste: Header, Body, ob seine Signatur gültig ist. Jeder davon kann an Ihren eigenen Server erneut gesendet werden, so oft der Fehler es braucht."
    ],
    "checks": [
      "Gegen die laufende App in Chrome: vier Webhooks kommen live an, Details, Signaturprüfung, erneutes Senden an einen empfangenden Server.",
      "24 Tests, auch in GitHub Actions. Das Docker-Image wurde gebaut und ausgeführt."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "webhook-theater-1": "Eine Bühne von Webhook Theater mit abgefangenen Webhooks auf ihrer Zeitleiste.",
      "webhook-theater-2": "Vier Webhooks sind auf der Live-Zeitleiste einer Bühne angekommen, in einem aufgezeichneten Lauf.",
      "webhook-theater-3": "Die Wiedergabeseite: Protokoll und Bilder des aufgezeichneten Laufs, Schritt für Schritt."
    }
  },
  "party-finder": {
    "skill": "NestJS",
    "tagline": "Lobbys mit Rollenplätzen, einem Ready-Check und einer Liste, die immer live ist.",
    "summary": [
      "Ein NestJS-Backend zum Bilden von Spielgruppen. REST für Aktionen, WebSockets für alles, was sich ändert, während man hinschaut. Die Regeln stehen in einer Klasse ohne Framework; die Zeit ist ein injizierter Provider, sodass die Tests 30 Sekunden in einer Zeile vergehen lassen."
    ],
    "checks": [
      "11 Tests der Regeln und 20 End-to-End-Tests über echtes HTTP und echte Sockets.",
      "Drei Chrome-Fenster bilden eine Gruppe auf dem gebauten Server: 16 Prüfungen.",
      "Das Docker-Image wurde gebaut und ausgeführt. A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "party-finder-1": "Drei Spieler in einem Ready-Check, mit Plätzen, Countdown und Chat.",
      "party-finder-2": "Die Liste der Lobbys, gefiltert nach Spiel und Rolle.",
      "party-finder-3": "Die Wiedergabeseite: das Serverprotokoll und die 16 Prüfungen von drei Browsern, die eine Gruppe bilden."
    }
  },
  "pixel-ui": {
    "skill": "Tailwind CSS",
    "tagline": "Fünfzig Retro-Game-Komponenten als Tailwind-Plugin.",
    "summary": [
      "Lebensbalken, Dialogfelder, Inventarplätze, Menüs und Schaltflächen, nur mit CSS gezeichnet: keine Bilder. Vier Themes, jedes auf Kontrast geprüft, und eine Einheit, die das ganze Erscheinungsbild skaliert.",
      "Jam Board auf dieser Website ist damit gebaut."
    ],
    "checks": [
      "11 Tests am kompilierten CSS und 24 Browserprüfungen auf der veröffentlichten Seite.",
      "Von GitHub in ein leeres Projekt installiert.",
      "A11y Sheriff: 0 Verstöße in allen vier Themes."
    ],
    "liveLabel": "Die Komponenten ansehen",
    "shots": {
      "pixel-ui-1": "Die Komponenten im Theme Dusk.",
      "pixel-ui-2": "Dieselben Komponenten im Theme Arcade."
    }
  },
  "boleteria": {
    "skill": "PHP und Laravel",
    "tagline": "Eventtickets mit signierten QR-Codes und einer Einlassseite, die per Handykamera scannt.",
    "summary": [
      "Käufer bekommen einen QR-Code pro Ticket; das Einlasspersonal richtet ein Handy darauf und bekommt ein großes grünes „Einlass“ oder einen roten Grund. Verkauf und Einlass sind jeweils ein bedingtes Datenbank-Update, sodass 40 Käufer, die um 50 Plätze konkurrieren, genau 50 Tickets bekommen und 20 Scans eines Tickets eine Person einlassen.",
      "Der QR-Text ist signiert, sodass ein veränderter Code abgelehnt wird, bevor die Datenbank gelesen wird. Der Lauf auf dem Laptop zeigte, dass der unter jedem QR-Code gedruckte Code am Einlass nicht eingetippt werden konnte; jetzt geht es."
    ],
    "checks": [
      "20 Tests, beide Race-Prüfungen und die QR-Codes über HTTP dekodiert und gescannt, in Docker; composer audit sauber.",
      "13 Prüfungen in Chrome: zwei Tickets gekauft, und die Fake-Kamera von Chrome spielt der Einlassseite den QR-Code eines Tickets vor: Einlass, dann Bereits verwendet. Eine echte Handykamera wurde nicht ausprobiert."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "boleteria-1": "Die Einlassseite, nachdem die Kamera ein Ticket gelesen hat: Einlass, und die Zahl der Personen drinnen.",
      "boleteria-2": "Die Ticketseite mit zwei QR-Codes und dem unter jedem gedruckten Code.",
      "boleteria-3": "Die Wiedergabeseite: 2 Tickets in Chrome gekauft und am Eingang über Chromes Testkamera eingelassen."
    }
  },
  "ledger-kata": {
    "skill": "Spring Boot",
    "tagline": "Dieselbe Zahlungsanfrage einmal, zweimal oder dreißigmal zugleich bewegt das Geld einmal.",
    "summary": [
      "Ein Zahlungs-Ledger in Spring Boot auf PostgreSQL. Jede Überweisung trägt einen Schlüssel; das Ledger beansprucht den Schlüssel, sperrt beide Konten und schreibt zwei Buchungen in einer Transaktion. Eine wiederholte Anfrage bekommt die gespeicherte Antwort und bewegt nichts. Eine Prüfung vergleicht Salden, Buchungen und das Geld in allen Konten.",
      "Gemessen mit 48 Threads: 10.376 Anfragen für 6.000 Überweisungen in 5,4 Sekunden, und die Bücher stimmen. Derselbe Ansturm ohne den Schlüssel zahlte 1.864 Schlüssel doppelt. Die Tests fanden zwei Fehler in der ersten Version: einen Deadlock zwischen Zeilensperren und Fremdschlüsselsperren und einen Betrag von 10,5, der zu 10 wurde."
    ],
    "checks": [
      "987 TestNG-Testläufe gegen ein echtes PostgreSQL, über HTTP: 16 fehlerhafte Anfragen von einem Data Provider und Anstürme von 60, 300 und 600 Anfragen aus Thread-Pools.",
      "Auf dem Laptop und bei jedem Push in GitHub Actions: die Tests, ein Nachweis in beiden Modi, die Live-Seite in Chrome mit 30 Anfragen im selben Moment (1 ausgeführt, 29 Wiederholungen).",
      "Eine Instanz des Dienstes auf einem Computer; keine Anmeldung; Schlüssel werden für immer aufbewahrt. A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "ledger-kata-1": "Die Live-Seite: die Prüf-Kacheln, acht Konten, die letzten Überweisungen und das Formular mit seinen drei Schaltflächen, die eine Anfrage wiederholen.",
      "ledger-kata-2": "Die Aufzeichnungsseite am Ende eines Laufs: 1.503 Überweisungen und das Geld in allen Konten unverändert."
    }
  },
  "bullet-stream": {
    "skill": "gRPC",
    "tagline": "Derselbe Spielverkehr über gRPC, WebSocket und REST, auf der Leitung gezählt.",
    "summary": [
      "Ein Spielserver sendet seine Geschosse 30-mal pro Sekunde, auf vier Arten: gRPC, WebSocket mit Protobuf, WebSocket mit JSON und REST mit JSON. Ein Relay zwischen Client und Server zählt jedes Byte, Header und Framing eingeschlossen.",
      "Das Ergebnis: Die Kodierung entscheidet, nicht der Transport. JSON braucht doppelt so viele Bytes wie Protobuf; gRPC und ein Protobuf-WebSocket liegen innerhalb von 1 %; REST zahlt für seine Header, wenn Nachrichten klein sind. Lokal gestartet, bewegt sich das Diagramm live."
    ],
    "checks": [
      "11 Tests: Jeder Transport liefert Tick für Tick dieselbe Welt; das Relay zählt Bytes exakt.",
      "35 Chrome-Prüfungen am Live-Diagramm und an der aufgezeichneten Seite; Diagramme und Tabelle müssen übereinstimmen.",
      "Eine Maschine über Loopback: Kein echtes Netzwerk wurde gemessen. A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Die Messungen ansehen",
    "shots": {
      "bullet-stream-1": "Vier Linien mit Bytes pro Sekunde, die Tabelle der letzten Sekunde und Balken pro Transport.",
      "bullet-stream-2": "Die aufgezeichnete Seite: Balken für beide Richtungen, die Welt, die Befunde und jede Messung."
    }
  },
  "150-in-150": {
    "skill": "Übung für Coding-Interviews",
    "tagline": "150 Interviewaufgaben, je zweimal gelöst und im Browser Schritt für Schritt gezeichnet.",
    "summary": [
      "Jede Aufgabe hat eine schnelle Lösung und eine langsame Brute Force, und die Tests führen beide mit geseedeten Zufallseingaben aus, bei den meisten 200 pro Aufgabe, und mit den schriftlichen Beispielen. Aufgaben mit mehr als einer richtigen Antwort nutzen einen Prüfer statt einfacher Gleichheit.",
      "Die Visualisierungsseite braucht keinen Server: eine Aufgabe wählen, eine eigene Eingabe als JSON eintippen und schrittweise durch Arrays, Raster, Listen, Bäume und Graphen gehen. „Mit Brute Force vergleichen“ führt beide mit Ihrer Eingabe aus und sagt, ob sie übereinstimmen."
    ],
    "checks": [
      "11 Prüfungen auf dem Laptop: die Tests, eine eingetippte Eingabe, eine fehlerhafte Eingabe abgelehnt, die Suche und die übereinstimmende Brute Force in Chrome.",
      "Die veröffentlichte Seite bestand dieselben 9 Prüfungen in Chrome. Die Zufallseingaben sind klein, damit die Brute-Force-Lösungen fertig werden."
    ],
    "liveLabel": "Die Visualisierung öffnen",
    "shots": {
      "150-in-150-1": "Die Visualisierung geht schrittweise durch eine Lösung, mit gezeichnetem Array und Variablen."
    }
  },
  "ant-colony": {
    "skill": "Scala",
    "tagline": "Jede Ameise ist ein eigener Actor: eine Pekko-Kolonie, die weiterläuft, wenn 50 abstürzen.",
    "summary": [
      "Bei jedem Tick sagt der Kolonie-Actor jeder Ameise, was sie sieht, wartet auf alle Antworten und wendet sie dann in Ameisenreihenfolge an, sodass ein Seed immer dieselbe Kolonie ergibt. Ameisen können zum Werfen von Fehlern gebracht werden; ihr Supervisor startet sie neu, und die Seite zählt die Neustarts.",
      "Gemessen auf dem Laptop in Docker mit 4 CPUs: etwa 3 Millionen Nachrichten pro Sekunde bei 1.000 bis 100.000 Ameisen, und eine Million Ameisen in 1,2 GB gehalten. Mit 500 Ameisen und Seed 1 bringt die Kolonie in 1.500 Ticks 787 Futter nach Hause."
    ],
    "checks": [
      "19 ScalaTest-Tests und 28 Prüfungen in Docker; in Chrome warf ein Klick 300 Futter ab, und „50 Ameisen krank machen“ ergab 50 Neustarts, während die Kolonie weitertickte.",
      "Die veröffentlichte Seite spielt die Aufzeichnung bis zu denselben 787 Futter ab."
    ],
    "liveLabel": "Die aufgezeichnete Kolonie ansehen",
    "shots": {
      "ant-colony-1": "Die Live-Kolonie: Ameisen, Duftspuren, Futter und die Zähler neben der Karte."
    }
  },
  "10000-cursors": {
    "skill": "Elixir",
    "tagline": "Der Cursor jedes Besuchers live auf einer Leinwand, in reinem Elixir und OTP.",
    "summary": [
      "Ein kleiner Server, nur auf OTP geschrieben: eigener HTTP- und WebSocket-Code, eine Tafel mit Positionen und Fan-out-Shards, die jeden Stapel parallel direkt in Tausende Sockets schreiben. Ein Client, der zu langsam liest, wird getrennt und verbindet sich mit einem frischen Snapshot neu, statt alle aufzuhalten.",
      "Der Lauf hier zeigte, dass jede Verbindung unter OTP 26 und 27 geschlossen wurde, während die Build-Maschine OTP 25 hatte: Der Socket-Treiber erwartet jetzt bei jedem Schreiben einen Header. Behoben und auf allen dreien getestet. Auf dem Laptop hielt es 19.000 Cursor mit 0 Fehlern."
    ],
    "checks": [
      "16 Tests unter OTP 25, 26 und 27; die Lasttest-Matrix zweimal auf dem Laptop, bis zu 19.000 Cursor, p50 66 ms.",
      "8 Prüfungen mit zwei Chrome-Fenstern: Bewegt man die Maus in einem, wird ihr Cursor im anderen gezeichnet. Nicht gehostet: Es braucht einen Server."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "10000-cursors-1": "Fenster B zeigt den Cursor von Fenster A auf der gemeinsamen Leinwand.",
      "10000-cursors-2": "Fenster A eines aufgezeichneten Laufs: 2 online und der eigene Cursor auf der gemeinsamen Fläche.",
      "10000-cursors-3": "Die Wiedergabeseite: die Prüfungen und zwei Chrome-Fenster, die ihre Cursor teilen, Schritt für Schritt."
    }
  },
  "airflow-job-report": {
    "skill": "Airflow",
    "tagline": "Die Jobbericht-Pipeline auf Airflow 3: tägliche Läufe, Retries, Backfill, Quality Gates.",
    "summary": [
      "Ein Lauf pro Tag: Extrahieren, eine Mengenprüfung, die einen Tag mit weit weniger Anzeigen als üblich stoppt, Laden, Transformieren, eine Qualitätsprüfung mit zehn Datenregeln und sonntags der Wochenbericht. Vorübergehende Fehler werden wiederholt; eine fehlgeschlagene Prüfung stoppt den Tag sofort, bevor er den Bericht erreicht.",
      "Die Prüfungen führen Airflow wirklich aus: eine Quelle, die zweimal fehlschlägt, eine, die nie antwortet, eine Anzeige mit einem Datum in der Zukunft, ein fast leerer Montag und Backfills über den Scheduler."
    ],
    "checks": [
      "Der ganze 84-Tage-Backfill auf dem Laptop: 84 von 84 Läufen, 588 Tasks, 0 Retries, jede Tabelle gleich einem direkten Lauf.",
      "Der Lauf fand eine SQLite-Race-Condition „database is locked“ in der Backfill-Reihenfolge; behoben. check.sh 8 von 8; die UI in Chrome geprüft."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "airflow-job-report-1": "Der DAG in der Airflow-UI nach dem 84-Tage-Backfill: jeder Task grün, 0 fehlgeschlagene Läufe.",
      "airflow-job-report-2": "Eine Wochenberichtsseite, die der DAG in einem aufgezeichneten Lauf aus den Beispielanzeigen schrieb: Woche vom 30. November 2026.",
      "airflow-job-report-3": "Die Wiedergabeseite: die Prüfungen und die Nachholläufe über 88 und 84 Tage durch den Scheduler, Schritt für Schritt."
    }
  },
  "damn-vulnerable-guild": {
    "skill": "Penetrationstests",
    "tagline": "Eine Gilden-Website mit zehn absichtlichen Sicherheitslücken, Write-ups, Semgrep-Regeln.",
    "summary": [
      "SQL-Injection, ungesalzenes MD5, Stored XSS, Template-Injection, Path Traversal, Command Injection, Pickle-Speicherdateien, ein fest codierter Sitzungsschlüssel, ein offener Redirect und eine fehlende Eigentümerprüfung. Jede Lücke hat ein Write-up (was sie ist, wie man sie ausnutzt, die Auswirkung, die Korrektur) und eine Semgrep-Regel mit eigenem Test.",
      "Ein Exploit-Skript greift beide Builds an. Es läuft nur auf 127.0.0.1 und verweigert jede andere Adresse."
    ],
    "checks": [
      "Auf dem Laptop: 10 von 10 Exploits funktionierten beim verwundbaren Build und 0 von 10 beim korrigierten.",
      "Semgrep markierte 11 von 11 gekennzeichneten Zeilen und nichts im korrigierten Build; 8 Unit-Tests."
    ],
    "liveLabel": "Die Ergebnisse ansehen",
    "shots": {
      "damn-vulnerable-guild-1": "Die Ergebnistabelle: jede Lücke, das Exploit-Ergebnis beim verwundbaren Build in Rot, derselbe Exploit beim korrigierten Build fehlgeschlagen in Grün, und die Semgrep-Regel."
    }
  },
  "chilean-localization": {
    "skill": "Übersetzungstools",
    "tagline": "Ein Open-Source-Spiel auf chilenisches Spanisch übersetzt, mit Glossar, Memory und OmegaT.",
    "summary": [
      "Eine chilenische Person, die GNOME Mines nutzt, bekommt heute die spanische Übersetzung aus Spanien, mit usted und Wörtern, die es nur in Spanien gibt. Diese es_CL-Übersetzung nutzt tú und die Wörter, die Chilenen verwenden, erstellt so, wie ein Lokalisierungsteam arbeitet: ein Glossar mit 21 Begriffen, Translation Memories, ein OmegaT-Projekt und ein Styleguide.",
      "Automatische Prüfungen halten das Glossar in der ganzen Datei ein und suchen nach Formen, die es nur in Spanien gibt; OmegaT baut die Übersetzung allein aus dem Memory neu auf."
    ],
    "checks": [
      "80 Einträge, alle übersetzt, 52 von 81 Segmenten anders als im Spanisch Spaniens; Glossar 71-mal verwendet mit 0 Fehlern.",
      "Auf dem Laptop füllte OmegaT 80 von 80 Einträgen in 1,4 s aus dem Memory; die Screenshots wurden erneut aus dem echten Spiel aufgenommen."
    ],
    "liveLabel": "Vorher und nachher ansehen",
    "shots": {
      "chilean-localization-1": "GNOME Mines fragt auf chilenischem Spanisch, ob ein neues Spiel gestartet werden soll.",
      "chilean-localization-2": "Die Vorher-nachher-Seite: der Bildschirm für die Spielfeldgröße im Spanisch Spaniens und in dieser Übersetzung."
    }
  },
  "stream-schedule": {
    "skill": "WordPress",
    "tagline": "Ein WordPress-Block, der zeigt, wann ein Streamer live ist, in der Zeitzone des Besuchers.",
    "summary": [
      "Ein dynamischer Block: Der Server zeichnet die Woche, eine Zeile „Jetzt live“ oder den nächsten Stream mit Countdown, und die Seite funktioniert ohne JavaScript. Ein 3-KB-Skript hält die Zeile aktuell und fügt jeden Stream in der Zeit des Besuchers hinzu. Streams über Mitternacht hinaus und Zeitumstellungen werden berücksichtigt.",
      "Die Zeitregeln sind zweimal geschrieben, in PHP und in JavaScript, und beide geben bei 3.000 Zufallsfällen dieselbe Antwort, 40 % davon nahe einer Zeitumstellung. Der Block fügt einer Seite weniger als 1 ms hinzu."
    ],
    "checks": [
      "WordPress-Coding-Standards, 9 PHP- und 8 JavaScript-Tests, die Gegenprüfung und 18 Prüfungen in WordPress 7.2, in Docker.",
      "10 Prüfungen im echten Editor in Chrome: der Block über den Inserter hinzugefügt, zwei Streams eingetippt, Vorschau, Veröffentlichen und ein Besucher in Manila, der Manila-Zeiten sieht."
    ],
    "liveLabel": "WordPress mit dem Block öffnen",
    "shots": {
      "stream-schedule-1": "Der Block im WordPress-Editor mit zwei Streams und seiner Seitenleiste.",
      "stream-schedule-2": "Die veröffentlichte Seite für einen Besucher in Manila: Jetzt live, und jeder Stream in Manila-Zeit.",
      "stream-schedule-3": "WordPress läuft im Browser-Tab mit dem Plugin: der Demo-Plan zeigt Live now.",
      "stream-schedule-4": "Die Demo-Seite im Block-Editor des WordPress im Tab, mit den vier Streams des Blocks."
    }
  },
  "docs-site": {
    "skill": "Technisches Schreiben",
    "tagline": "Dokumentation für 26 dieser Projekte, mit einem Tutorial, dessen Ausgaben alle echt sind.",
    "summary": [
      "Eine Seite pro Projekt aus seiner README, ein vollständiges Tutorial, das ein fehlerhaftes Modell erkennt, bevor Spieler es sehen, und API-Referenzen für eine HTTP-API, eine Python-API aus Docstrings und eine Kubernetes-Ressource aus ihrer CRD.",
      "Jeder Befehl im Tutorial und in der HTTP-Referenz wird beim Bauen der Website ausgeführt, und seine echte Ausgabe wird in die Seite geschrieben; ein fehlschlagender Befehl stoppt den Build. MkDocs im Strict-Modus, nichts wird von anderen Websites geladen."
    ],
    "checks": [
      "Auf dem Laptop aus den Projekten in ihrem jetzigen Stand neu gebaut: check.py 11 von 11, 14 Tutorial- und 9 HTTP-Befehle wirklich ausgeführt.",
      "5 von 5 in Chrome auf der veröffentlichten Website: jedes Projekt aufgeführt, das Tutorial, die Suche, nichts von anderen Websites."
    ],
    "liveLabel": "Die Doku lesen",
    "shots": {
      "docs-site-1": "Die Startseite der Doku-Website mit ihrer Projekttabelle."
    }
  },
  "preguntale-al-codigo": {
    "skill": "LlamaIndex",
    "tagline": "Chiles Arbeitsgesetzbuch auf Alltagsspanisch fragen; den Artikel wörtlich bekommen.",
    "summary": [
      "Der Código del Trabajo wird von LeyChile heruntergeladen, in seine 737 Artikel aufgeteilt und mit LlamaIndex und BM25 mit einem spanischen Stemmer indexiert. Eine Tabelle mit etwa 40 Alltagswörtern fügt das Wort des Gesetzbuchs hinzu, sodass vacaciones auch feriado findet.",
      "Die Antwort ist immer der Originaltext des Gesetzes mit seiner Artikelnummer, nie eine Umschreibung, und nichts braucht ein Sprachmodell, eine GPU oder eine kostenpflichtige API."
    ],
    "checks": [
      "Auf dem Laptop: das am selben Tag heruntergeladene Gesetz (737 Artikel), der richtige Artikel an erster Stelle bei 19 von 43 Fragen, unter den ersten drei bei 28.",
      "Der Lauf fand Randnotizen im zitierten Text; behoben. 9 Prüfungen in Chrome: Die Urlaubsfrage bekommt Art. 67."
    ],
    "liveLabel": "Im Browser fragen",
    "shots": {
      "preguntale-al-codigo-1": "Die Urlaubsfrage, beantwortet mit Artikel 67 des Arbeitsgesetzbuchs.",
      "preguntale-al-codigo-2": "Die Suchmaschine läuft mit Pyodide im Browser und beantwortet die Urlaubsfrage mit Art. 67."
    }
  },
  "air-drums": {
    "skill": "Computer Vision",
    "tagline": "Ein Schlagzeug, das Sie in der Luft vor Ihrer Webcam spielen.",
    "summary": [
      "Sechs Pads hängen über dem Kamerabild. Die Seite findet Ihre sich bewegenden Hände, verfolgt bis zu zwei davon und spielt ein Pad, wenn eine Hand es trifft, lauter, wenn schneller. Das Sehen ist von Grund auf geschrieben: keine Vision-Bibliothek und kein trainiertes Modell, und das Bild verlässt die Seite nie.",
      "Ein generierter Schlagzeuger spielt einen bekannten Beat, sodass Tests jeden verpassten und jeden zusätzlichen Schlag zählen können. Er spielt auch für Besucher ohne Kamera."
    ],
    "checks": [
      "13 Tests: 30 Schläge erkannt bei 20 bis 90 Bildern pro Sekunde mit Rauschen, keiner verpasst, keiner zu viel.",
      "15 Chrome-Prüfungen auf der veröffentlichten Seite; der Kamerapfad wird von einem generierten Clip gespeist, nicht von einer Kamera.",
      "Noch nicht mit einer echten Kamera und echten Händen ausprobiert. A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Schlagzeug spielen",
    "shots": {
      "air-drums-1": "Was der Computer sieht: geänderte Pixel in Gelb, Kästen darum und die zwei verfolgten Hände.",
      "air-drums-2": "Der Kamerapfad mit zwei getroffenen Pads und der Liste der letzten Schläge."
    }
  },
  "taqueria": {
    "skill": "Microservices",
    "tagline": "Eine Taco-Bestellung durch sechs Dienste: fertig oder rückgängig, nie halb erledigt.",
    "summary": [
      "Ein Dienst führt jede Bestellung als Saga aus fünf Schritten über Vorratskammer, Zahlungen, Küche und Lieferung aus. Jeder davon kann Nein sagen oder nach getaner Arbeit seine Antwort verlieren, oder der Dienst, der die Bestellung ausführt, kann mittendrin beendet werden. Jeder Dienst hat seine eigene Datenbank, und eine Prüfung vergleicht alle ihre Bücher.",
      "Gemessen mit 15 % verlorenen Antworten und einem Bestelldienst, der sich bei 1 % seiner Schritte selbst beendet: 1.000 Bestellungen, 936 wiederholte Aufrufe, 104 Abstürze, und Geld und Bestand stimmen exakt. Derselbe Lauf ohne Anfrageschlüssel belastete 125 Bestellungen doppelt. Seine Traces erscheinen in Boss Bars."
    ],
    "checks": [
      "34 Prüfungen auf dem Laptop und auf dem GitHub-Actions-Runner: ein Nachweis in beiden Modi, die Live-Seite in Chrome mit einem Absturz und verlorenen Antworten und die sechs Dienste, die in Boss Bars erscheinen.",
      "15 Unit-Tests der Saga und der Prüfung, darunter eine Saga, die nach jedem Schritt gestoppt und zurückgelesen wird.",
      "Alle Dienste laufen auf einem Computer; Zahlungen ist ein Platzhalter, der eine Zeile schreibt. A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "taqueria-1": "Die Live-Seite: die Prüf-Kacheln, die letzten Bestellungen mit ihren fünf Schritten und die Regler, die Dinge kaputtmachen.",
      "taqueria-2": "Die Aufzeichnungsseite am Ende eines Laufs mit zwei Abstürzen: Geld und Bestand stimmen."
    }
  },
  "packet-zoo": {
    "skill": "Netzwerktechnik",
    "tagline": "Ein selbst geschriebener DNS-Server, ein Traceroute mit Weltkarte und ein WireGuard-Lab.",
    "summary": [
      "zoodns ist ein autoritativer Server und ein rekursiver Resolver: Er liest und schreibt DNS-Nachrichten selbst, folgt Verweisen ab der Root, findet Nameserver, die ohne Glue kommen, und antwortet über UDP und TCP, wobei er eine für UDP zu große Antwort markiert, damit der Client über TCP erneut fragt. hops ist ein Traceroute, das unter Linux und Windows keine Administratorrechte braucht, und die Karte platziert jeden Router mit einer freien IP-Datenbank und markiert Orte, die die Round-Trip-Zeit ausschließt.",
      "Das WireGuard-Write-up geht einen aufgezeichneten Tunnel Feld für Feld durch, und eine eigene Auswertung des Noise-Handshakes gewinnt Schlüssel und Zeitstempel aus den aufgezeichneten Bytes zurück."
    ],
    "checks": [
      "Im echten Internet gab der Resolver, ausgehend von den Root-Servern, für 6 von 6 Namen dieselben Antworten wie 1.1.1.1; hops unter Windows stimmte mit tracert überein.",
      "29 von 29 Lab-Prüfungen in Docker und die Karte in Chrome; der Lauf hier fand und behob ein quer über Asien gezeichnetes Band und eine unzuverlässige Prüfung."
    ],
    "liveLabel": "Die Routenkarte öffnen",
    "shots": {
      "packet-zoo-1": "Die Routenkarte mit einer Testroute über den Pazifik, ein Hop rot markiert, und die Tabelle der Hops."
    }
  },
  "one-command-lab": {
    "skill": "Ansible",
    "tagline": "Ein Ansible-Befehl macht drei frische Ubuntu-Server zu Spiel, Monitoring und Backups.",
    "summary": [
      "Ein kleines Würfelspiel unter systemd mit eigenem Benutzer, Prometheus, das jeden Server mit fünf Alarmregeln abfragt, und tägliche restic-Backups auf einen Backup-Server, der nur Dateiübertragung erlaubt. Ein zweiter Lauf ändert nichts, und restore.yml holt die Daten zurück.",
      "Es wird gegen drei Container getestet, die als frische Server dienen: Die Playbooks laufen über SSH, dann 18 Prüfungen, darunter, dass der Alarm GameServerDown auslöst, wenn das Spiel stoppt, und erlischt, wenn es wieder da ist."
    ],
    "checks": [
      "18 von 18 in den letzten 6 Läufen hintereinander auf dem Laptop; erste Einrichtung 91 bis 104 s, Alarm in 17 bis 19 s.",
      "Offen: 2 von 9 Läufen auf dem Laptop stoppten, als das Spiel nach der zweiten Einrichtung auf die erste Anfrage nicht antwortete; die Ursache ist noch nicht gefunden."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "one-command-lab-1": "Prometheus im Labor meldet, dass GameServerDown auslöst, nachdem der Spielserver gestoppt wurde.",
      "one-command-lab-2": "Die Wiedergabeseite: drei von Ansible eingerichtete Server und die 18 Prüfungen, Schritt für Schritt."
    }
  },
  "break-fix-dojo": {
    "skill": "Linux-Administration",
    "tagline": "Zwanzig kaputte Linux-Maschinen. Sie bekommen eine Root-Shell und eine Geschichte.",
    "summary": [
      "Jedes Rätsel ist ein Container mit genau einem Fehler: eine volle Festplatte, die niemand sieht, eine gelöschte Datei, die noch Platz belegt, eine veraltete PID-Datei, ein Tippfehler in sudoers. Der Befehl check sagt Ihnen, wann die Maschine repariert ist, und dann, warum sie kaputtging.",
      "Jedes Rätsel ist durch einen Test belegt: kaputt am Anfang, repariert durch seine Lösung. Zehn lehnen außerdem eine verlockende falsche Reparatur ab, etwa chmod 777 oder den Dienst als root laufen zu lassen. Die Lösungen sind nicht im Image."
    ],
    "checks": [
      "20 von 20 Rätseln auf dem Laptop und auf dem GitHub-Actions-Runner belegt; 10 falsche Reparaturen abgelehnt.",
      "18 Prüfungen: ein Rätsel über die Shell durchgespielt, dann die Katalogseite in Chrome.",
      "Ein Container ist keine ganze Maschine: kein systemd, keine Kernel-Einstellungen, keine echten Festplatten. A11y Sheriff: 0 Verstöße."
    ],
    "liveLabel": "Die Rätsel lesen",
    "shots": {
      "break-fix-dojo-1": "Die Katalogseite mit einem Rätsel, seinen Hinweisen und seiner Nachweiszeile.",
      "break-fix-dojo-2": "Rätsel 07, Die Datenbank ist umgezogen, mit einem Hinweis und der Erklärung geöffnet."
    }
  },
  "terremoto": {
    "skill": "AWS Serverless",
    "tagline": "Ein Serverless-Alarm für Erdbeben in Chile, mit einer Kartenseite.",
    "summary": [
      "Alle paar Minuten startet ein EventBridge-Zeitplan eine Lambda-Funktion, die den USGS-Feed liest, für jedes neue Beben in Chile einen Alarm mit einer kurzen spanischen Zusammenfassung schreibt und sich merkt, was sie schon geschickt hat. Die Kartenseite kommt aus S3 und zeichnet die Beben auf einen schlichten SVG-Umriss von Chile, nach Tiefe eingefärbt.",
      "Alles ist Terraform und lief auf LocalStack in Docker, nicht auf echtem AWS, mit einer aufgezeichneten Probe des USGS-Feeds (30 Tage, 22 Beben, 12 in Chile). Der Zusammenfassungsschritt kann eine Vorlage oder ein kostenloses lokales Modell nutzen; Qwen2.5 3B fügte jeder Zusammenfassung Behauptungen hinzu, die die Daten nicht stützen, auf einer CPU wie auf der Laptop-GPU, also bleibt die Vorlage der Standard."
    ],
    "checks": [
      "11 von 11 Prüfungen auf LocalStack aus einem sauberen Start, unter Linux und auf einem Windows-Laptop: apply 14,0 s unter Linux (26,1 s auf dem Laptop), 12 Alarme für die 12 Beben in Chile, keiner beim zweiten Lauf wiederholt, und der Zeitplan schrieb die Kartendaten 55 s nach dem Löschen selbst neu (40 s auf dem Laptop).",
      "14 Offline-Tests. Einmal gegen den Live-Feed des USGS auf dem Laptop: die Funktion las 1 Beben in der Region, in Argentinien, und schrieb daher 0 Alarme, genau wie eine direkte Abfrage.",
      "Qwen2.5 3B auf Ollama schrieb 12 Zusammenfassungen: je 44,1 s auf einer Cloud-CPU, je 1,3 s auf der Laptop-GPU (34-mal schneller), und 12 von 12 sagten trotzdem, es gebe keine Schäden. Nicht gegen echtes AWS ausgeführt; Bedrock ist geschrieben, aber nie aufgerufen; CloudFront ist geschrieben, aber nicht angewendet."
    ],
    "liveLabel": "Die aufgezeichnete Karte öffnen",
    "shots": {
      "terremoto-1": "Die Kartenseite von der S3-Website in LocalStack: Beben im Norden und in der Mitte Chiles mit ihren spanischen Zusammenfassungen.",
      "terremoto-2": "Alle Beben des Monats in der Region, auch die in Argentinien und Bolivien."
    }
  },
  "jobatlas": {
    "skill": "Vektordatenbanken",
    "tagline": "Tech-Stellenanzeigen als Karte, die man nach Bedeutung durchsucht.",
    "summary": [
      "Jede der 596 echten Anzeigen von Get on Board wird auf der CPU zu einem Vektor aus 256 Zahlen, mit einem Modell, das in einem Python-Paket mitkommt. Das Kommandozeilenwerkzeug speichert sie in Qdrant und sucht nach Bedeutung, mit Filtern für Land, Remote-Art, Stufe und Gehalt.",
      "Fragt man „protect the company from hackers“, kommen Sicherheitsjobs zuerst, obwohl keiner davon „hackers“ sagt. Bei 12 Fragen in einfachen Worten erreicht die Vektorsuche 0,66 Precision at 10 und die BM25-Schlüsselwortsuche 0,34; ein mehrsprachiges MiniLM-Modell erreicht 0,76. Die statische Seite führt dieselbe Suche im Browser aus: eine Portierung des Tokenizers und des Embedders, geprüft gegen Python. Die Fragen wurden für dieses Projekt geschrieben, sie sind kein öffentlicher Benchmark."
    ],
    "checks": [
      "see_it_run.py: Qdrant in Docker, gefilterte Suchen, die Auswertung und die Seite in Chromium; 11 von 11 Prüfungen. Seite und Qdrant lieferten für 8 von 12 Fragen identische Top-10-Listen; die anderen 4 unterscheiden sich nur durch vertauschte Anzeigen, deren Scores weniger als 0,001 auseinanderliegen.",
      "14 Python-Tests mit Qdrant im lokalen Modus; der Tokenizer im Browser stimmt bei 618 von 618 Texten mit dem aus Python überein. Eine Qdrant-Suche dauert im Median 2,60 ms auf einer Linux-Build-Maschine und 14,71 ms auf dem Windows-Laptop. Nicht unter macOS ausgeführt."
    ],
    "liveLabel": "Die Karte durchsuchen",
    "shots": {
      "jobatlas-1": "Die Karte der 596 Anzeigen in 12 Regionen, benannt nach ihren typischsten Skill-Tags.",
      "jobatlas-2": "Die Suche „games plus security“: die nächsten Anzeigen sind Sicherheitsjobs, auf der Karte nummeriert.",
      "jobatlas-3": "Die Suche „build iPhone and Android apps“, nur Remote-Arbeit."
    }
  },
  "eval-arena": {
    "skill": "LLM-Evaluierung",
    "tagline": "Dieselben Aufgaben für mehrere Modelle: bewertet, gestoppt und blind abgestimmt.",
    "summary": [
      "Eine kleine Schnittstelle schickt eine Aufgabe über das Anthropic SDK oder das OpenAI SDK und zeichnet die Antwort, ihre Tokens, ihre Zeit und die Zeit bis zum ersten Token auf. Vierzig für das Projekt geschriebene Aufgaben werden von Code bewertet: Rechnen, Labels, JSON-Felder, Python-Funktionen, die in einem eigenen Prozess gegen Tests laufen, und Formatregeln.",
      "Der aufgezeichnete Lauf schickte alle 40 Aufgaben an vier kostenlose Modelle in Ollama auf einer Cloud-CPU: qwen3-0.6b erreichte 0,71, smollm2-360m 0,35, ohne einen fehlgeschlagenen Aufruf. Dieselben 40 Aufgaben liefen dann über beide SDKs auf der GPU des Laptops: alle 160 Antworten bekamen über jedes dieselbe Note, und die mittlere Antwort brauchte 0,11 bis 0,12 s gegenüber 0,80 bis 2,08 s auf der CPU. Keine kostenpflichtige API wurde aufgerufen. Die Seite spielt den CPU-Lauf als Blindabstimmung zwischen zwei Antworten ab, mit den Namen erst nach der Abstimmung und einer Elo-Wertung aus den Stimmen."
    ],
    "checks": [
      "19 Python-Tests, darunter alle 40 Aufgaben über beide SDKs gegen einen Ersatzserver, jede Note 1,0.",
      "see_it_run.py in Chromium: 15 von 15 Prüfungen auf dem Laptop mit den vier Modellen live in Ollama; 11 von 11 ohne Ollama.",
      "Die Wertungen aus der Blindabstimmung sind noch nicht gelaufen: Dafür muss ein Mensch abstimmen. Nicht ausgeführt: macOS, jede kostenpflichtige API."
    ],
    "liveLabel": "Über die Antworten abstimmen",
    "shots": {
      "eval-arena-1": "Ein blindes Paar bei einer Code-Aufgabe: zwei Antworten nebeneinander ohne Modellnamen, dazu die Abstimmknöpfe.",
      "eval-arena-3": "Die Rangliste: Punktzahl nach Aufgabenart, mittlere Zeit, Zeit bis zum ersten Token, Tokens pro Sekunde und Kosten für vier lokale Modelle.",
      "eval-arena-4": "Antworten auf die Code-Aufgabe merge-ranges mit ihren Noten und Testergebnissen."
    }
  },
  "github-archaeology": {
    "skill": "BigQuery",
    "tagline": "BigQuery-SQL, das sich durch GitHub-Ereignisse gräbt.",
    "summary": [
      "Sieben Abfragen in BigQuery Standard SQL über die Ereignistabelle von GH Archive: Bot-Aktivität, wann Menschen Code pushen, die Repositories mit den meisten Sternen, wie lange gemergte Pull Requests warteten, Repositories, die wochenlang still waren und zurückkamen, Wörter in Commit-Nachrichten und die Zeit bis zum Schließen von Issues.",
      "Der Bericht zeigt zwei echte Tage von GH Archive (10. und 11. September 2024, 48 Stundendateien, 9.925.745 Ereignisse), keinen Monat. Das unveränderte BigQuery-SQL lief über sqlglot auf DuckDB auf einem Laptop, nicht auf BigQuery oder seinem Emulator. In zwei Tagen findet die „ausgegraben“-Abfrage nichts."
    ],
    "checks": [
      "11 von 11 Prüfungen auf 112.159 erfundenen Ereignissen: Spalten des Loaders, alle 7 Abfragen übersetzt, Ergebnisse gleich dem Generator, Berichtsseite gefüllt.",
      "529.139 erfundene Ereignisse: 8 von 8 Ergebnissen gleich, 12 von 12 eingeschleuste stille Repositories gefunden, alle 7 Abfragen zusammen 0,77 s.",
      "Zwei echte Tage (5,05 GB gzip-komprimiert): 6 von 6 Ergebnisgruppen gleich einer Nachzählung ohne SQL; ganzer Lauf 460,7 s. Nicht auf BigQuery oder dem BigQuery-Emulator ausgeführt, und kein ganzer Monat wurde gelesen."
    ],
    "liveLabel": "Den Bericht öffnen (zwei echte Tage)",
    "shots": {
      "github-archaeology-1": "Die 20 Repositories mit den meisten Sternen auf GitHub am 10. und 11. September 2024, aus echten GH-Archive-Dateien."
    }
  },
  "every-chess-move": {
    "skill": "Apache Spark",
    "tagline": "Jeder Zug eines Monats Online-Schach, gezählt von Spark.",
    "summary": [
      "Spark liest eine Monatsdatei mit Partien im Format der offenen Lichess-Datenbank, teilt sie parallel in ganze Partien, entfernt die Uhr- und Engine-Kommentare und zählt jeden Zug: die Felder, auf die Figuren ziehen, wie oft der höher bewertete Spieler gewinnt, verglichen mit der Erwartung der Elo-Formel, Eröffnungen, Endspiele und welche Figur mattsetzt.",
      "Der Bericht zeigt jede gewertete Standardpartie, die im Januar 2013 auf lichess.org gespielt wurde: 121.332 Partien und 8.155.187 Züge, von Spark in 11,7 s auf 16 Kernen in einem Linux-Container gezählt. Alle 9 Gruppen von Zählungen wurden gegen python-chess geprüft, das die Partien getrennt nachspielte. Nur dieser eine Monat wurde verarbeitet."
    ],
    "checks": [
      "13 von 13 Prüfungen auf 2.000 erfundenen Partien: Entpacken, Partie- und Zugzahlen, 8 Gruppen von Zählungen gleich python-chess, Berichtsseite gefüllt.",
      "20.000 erfundene Partien: 8 von 8 Zählgruppen gleich python-chess. Echte Datei vom Januar 2013: 9 von 9 Zählgruppen gleich.",
      "Nicht ausgeführt: kein Monat nach Januar 2013 und Spark nicht direkt unter Windows (die Läufe auf dem Laptop waren in einem Linux-Container)."
    ],
    "liveLabel": "Den Bericht vom Januar 2013 öffnen",
    "shots": {
      "every-chess-move-1": "Heatmap des Zielfelds jedes Zuges in gewerteten Lichess-Partien im Januar 2013."
    }
  },
  "lakehouse-of-loot": {
    "skill": "Databricks",
    "tagline": "Schmutzige Spiel-Logs rein, saubere Delta-Tabellen und eine Bot-Liste raus.",
    "summary": [
      "Die erfundenen Logs eines kleinen Onlinespiels (3.204.868 Zeilen, mit Kopien, kaputten Zeilen, zwei Zeitformaten und Nachzüglern) laufen durch Delta-Lake-Tabellen in Bronze, Silver und Gold. Silver behält genau eine Zeile pro echtem Ereignis, kaputte Zeilen werden mit Grund beiseitegelegt, und ein erneuter Ingest fügt nichts hinzu.",
      "Ein Spark-MLlib-Modell sucht dann die 100 eingeschleusten Bots. Nur mit Timing-Merkmalen findet es 31 von 34 zurückgehaltenen Bots und markiert 5 Menschen irrtümlich, gegenüber 18 gefundenen bei einer handgeschriebenen Regel; das Gold, das die markierten Spieler weggeschickt haben, führt zu den 6 eingeschleusten Mule-Konten. Das Modell mit allen 12 Merkmalen ist fehlerfrei, was nur zeigt, dass die erfundenen Bots leicht zu unterscheiden sind. Es lief auf Delta Lake mit lokalem Spark in einem Linux-Container; Databricks selbst wurde nicht benutzt."
    ],
    "checks": [
      "14 von 14 Prüfungen: jede Schicht in einfachem Python aus den Rohdateien nachgezählt, erneuter Lauf fügt nichts hinzu, Time Travel, eingeschleuste Mules gefunden. 6 Tests.",
      "Lauf in voller Größe: 3.204.868 Zeilen rein, 3.166.873 eindeutige Ereignisse raus, 6.438 Ablehnungen, 76,4 s für die ganze Pipeline auf 16 Spark-Kernen (Laptop, Linux-Container).",
      "Nicht ausgeführt: Databricks, Auto Loader, Unity Catalog, Delta Live Tables, mehr als eine Maschine oder mehr als 1.000 Spieler."
    ],
    "liveLabel": "Den Laufbericht öffnen",
    "shots": {
      "lakehouse-of-loot-1": "Precision und Recall dreier Wege, die eingeschleusten Bots zu finden: alle Merkmale, nur Timing-Merkmale und eine Handregel."
    }
  },
  "patch-notes-search": {
    "skill": "Elasticsearch",
    "tagline": "Zweiundzwanzig Jahre Spiel-Patchnotes, auch mit Tippfehlern gefunden.",
    "summary": [
      "Die Changelogs von fünf Open-Source-Spielen (OpenTTD, Warzone 2100, FreeOrion, OpenRCT2, OpenLoco), auf vier verschiedene Arten geschrieben, werden zu 16.691 durchsuchbaren Einträgen von 2004 bis 2026. Jedes Wort einer Suche darf um ein oder zwei Buchstaben abweichen; exakte Wörter und ganze Phrasen stehen trotzdem oben, und die Suchmaschine bietet „did you mean“ an.",
      "Die Ergebnisse lassen sich nach Spiel, Art der Änderung und Jahr eingrenzen, jeweils mit Anzahl. Derselbe Code läuft auf Elasticsearch 9.5.7 und auf OpenSearch 2.19.1 über die REST-Endpunkte, die beide gemeinsam haben; die veröffentlichte Seite spielt eine Aufzeichnung echter Suchen auf Elasticsearch ab."
    ],
    "checks": [
      "see_it_run.py auf dem Laptop: 18 von 18 Prüfungen mit OpenSearch und 17 von 17 mit Elasticsearch. Alle 16.691 Einträge werden in etwa 1 s indexiert.",
      "Tippfehler-Benchmark: das gemeinte Wort in den Top 10 bei 23 von 24 Vertippern, 1 von 24 ohne Tippfehlertoleranz; „did you mean“ lag bei 21 von 24 richtig. Gleich in allen drei Läufen mit Maschine und Suchmaschine.",
      "13 Tests, 7 davon gegen eine echte Suchmaschine. Eine Suche dauerte im Median 6 ms in OpenSearch auf einer Linux-Build-Maschine. Nicht ausgeführt: ein gehosteter Elasticsearch- oder OpenSearch-Dienst."
    ],
    "liveLabel": "Die aufgezeichneten Suchen ansehen",
    "shots": {
      "patch-notes-search-1": "Eine Suche mit dem Tippfehler „multipalyer desync“: zwölf Einträge gefunden und „did you mean multiplayer desync“."
    }
  },
  "honeypot-chile": {
    "skill": "Security Operations",
    "tagline": "Ein SSH-, Telnet- und Web-Honeypot mit Sigma-Regeln, zugeordnet zu MITRE ATT&CK.",
    "summary": [
      "Drei Türen, die nur zuhören: ein SSH-Server mit einer falschen Shell, ein Telnet-Login eines Routers und eine Web-Login-Seite eines Routers. Nichts, was ein Besucher tippt, wird ausgeführt, und jeder Versuch ist eine JSON-Zeile.",
      "18 Sigma-Regeln, 3 davon zählen Ereignisse pro Adresse über die Zeit, machen aus diesen Zeilen Alarme, markiert mit ATT&CK-Techniken. Eine Kartenseite spielt den aufgezeichneten Lauf ab: woher jeder Angreifer kam, was er tippte und welche Regel anschlug.",
      "Jeder Angreifer war simuliert: neun Container in einem Netz ohne Weg ins Internet, mit erfundenen Orten auf der Karte. Er lief noch nicht auf einem echten, offen im Internet stehenden Server."
    ],
    "checks": [
      "27 von 27 Prüfungen in see_it_run.py unter Linux und auf einem Windows-Laptop: 9 von 9 simulierten Angreifern lösen genau ihre erwarteten Regeln aus, 24 Alarme aus 16 von 16 alarmierenden Regeln, 0 Alarme von anderen Adressen. 35 Unit-Tests; die Seite in Chromium geprüft.",
      "pySigma 2.4.0 las alle 18 Regeln mit 0 Fehlern. Die erzeugten Abfragen, in Elasticsearch 9.5.7 auf den 161 aufgezeichneten Ereignissen ausgeführt, fanden dieselben Angreiferadressen wie der Python-Auswerter: 16 von 16 ES|QL-Regeln, 13 von 13 Lucene-Regeln für Einzelereignisse.",
      "Nicht ausgeführt: ein echter, offen im Internet stehender Server, Orte aus der echten DB-IP-Datei, die Abfragen in einem ausgelasteten Elasticsearch mit anderen Logs."
    ],
    "liveLabel": "Den aufgezeichneten Lauf abspielen",
    "shots": {
      "honeypot-chile-1": "Die Karte nach einem Drittel des Laufs: Bögen von den erfundenen Orten der Angreifer zum Honeypot, daneben seine Alarme und Befehle.",
      "honeypot-chile-2": "Jeder simulierte Angreifer mit den Sigma-Regeln, die er ausgelöst hat, und den ATT&CK-Techniken, die die Regeln abdecken."
    }
  },
  "iam-escape-room": {
    "skill": "Cloud-Sicherheit (IAM)",
    "tagline": "Sechs absichtlich kaputte AWS-IAM-Level: aus jedem ausbrechen, dann reparieren.",
    "summary": [
      "Jedes Level ist ein echter IAM-Fehler in Terraform: ein Allow mit NotAction, PutUserPolicy auf jeden Benutzer, eine Rolle, die jedem vertraut, und drei weitere. Zu jedem gibt es einen Exploit, der eine Flagge erreicht, die er nicht erreichen sollte, eine Korrektur im selben Terraform und eine Scanner-Regel, die den Fehler vorher findet.",
      "Es läuft auf moto mit eingeschalteter IAM-Durchsetzung, nicht auf echtem AWS; LocalStack Community wurde zuerst versucht und setzt IAM nicht durch. Die Seite spielt einen aufgezeichneten Lauf Level für Level ab."
    ],
    "checks": [
      "30 von 30 Prüfungen mit einem Befehl unter Linux (21,7 s) und auf einem Windows-Laptop (25,2 s): 6 von 6 Leveln im kaputten Zustand entkommen, 6 von 6 nach der Korrektur gestoppt, Scanner-Funde 6, dann 0.",
      "8 Offline-Tests des Scanners. Der erste Lauf unter Windows dauerte 506,5 s, weil die Clients zuerst localhost über IPv6 versuchten; sie auf 127.0.0.1 zu zeigen behob es.",
      "Nicht gegen echtes AWS ausgeführt (in keinem Konto wurde etwas angelegt) und nicht unter macOS."
    ],
    "liveLabel": "Den aufgezeichneten Ausbruch ansehen",
    "shots": {
      "iam-escape-room-1": "Level 1 in der Wiedergabe: die NotAction-Berechtigung, das Protokoll des Exploits und die Flagge, die er las.",
      "iam-escape-room-2": "Level 4: eine Rolle, deren Vertrauensrichtlinie jeden sie übernehmen lässt."
    }
  },
  "tiny-corp": {
    "skill": "Windows Server und Active Directory",
    "tagline": "Eine kleine Active-Directory-Domäne in PowerShell, mit Angriff in vier Schritten.",
    "summary": [
      "PowerShell-Skripte sind geschrieben, um einen isolierten Forest aufzubauen: 22 Personen in fünf Abteilungen, Gruppen nach AGDLP verdrahtet, Tier 0 abgetrennt und jedes Konto mit einem zufälligen Passwort. Die Verzeichnislogik ist in eine Planschicht ausgelagert, die ohne Domänencontroller läuft und getestet wird.",
      "Vier häufige Fehler sind absichtlich eingebaut (ein Kerberoastable-Dienstkonto, ein Benutzer ohne Kerberos-Vorauthentifizierung, ein Passwort in einer Beschreibung und Helpdesk-Rechte zum Zurücksetzen über die Admins). Der Bericht verkettet sie von einem gewöhnlichen Konto bis zu Domain Admin und nennt für jeden die Korrektur.",
      "Am 2026-12-15 wurde das Labor wirklich auf zwei Hyper-V-VMs gebaut: Windows Server 2025 als Domänencontroller und ein Windows-11-Arbeitsplatz in der Domäne, alle 27 Konten und die vier Schwachstellen gegen den Plan geprüft. Die Angriffe wurden nicht ausgeführt."
    ],
    "checks": [
      "15 von 15 Plantests bestehen unter PowerShell 7, Windows PowerShell 5.1 und Pester 6.3.0; beide absichtlich schwachen Geheimnisse liegen in der erzeugten Liste mit 112 Wörtern.",
      "Die statische Seite zeichnet die 22 Personen, 9 Gruppen, 4 Schwachstellen und den Angriffspfad in 4 Schritten, geprüft 7 von 7 in Chromium.",
      "Echter Aufbau: Gesamtstruktur in 157 s heraufgestuft, Arbeitsplatz in 77 s beigetreten, 13 OUs, 9 Gruppen und 27 Konten wie geplant; er fand 3 Fehler, die die Tests übersehen hatten, jeder mit einem Test behoben. Nicht ausgeführt: die Angriffe."
    ],
    "liveLabel": "Die Domäne und den Angriffspfad ansehen",
    "shots": {
      "tiny-corp-1": "Die Domäne auf einen Blick: Anzahl der Personen, Admin-Konten, Gruppen, OUs, Dienstkonten und Einträge der Wortliste.",
      "tiny-corp-2": "Die vier absichtlichen Schwachstellen, jede mit ihrer ATT&CK-Technik und ihrer Korrektur."
    }
  },
  "tinydreamer": {
    "skill": "Diffusionsmodelle",
    "tagline": "Ein von Grund auf geschriebenes Diffusionsmodell, das 32x32-Pixel-Monster zeichnet.",
    "summary": [
      "Der Rauschplan, das U-Net mit Attention, die Trainingsschleife, der gleitende Mittelwert der Gewichte und der Sampler sind alle im Projekt geschrieben, in PyTorch. Es beginnt mit reinem Rauschen und entfernt es Schritt für Schritt, bis ein Monster übrig bleibt.",
      "Die Trainingsmonster zeichnet Code: vier Körperfamilien, Augen, Zähne, Hörner und Flügel, immer spiegelsymmetrisch. Die Daten sind also original, und die Regeln, denen sie folgen, lassen sich an dem messen, was das Modell zeichnet."
    ],
    "checks": [
      "Ein Lauf auf der GPU eines RTX-5090-Laptops: 6.472.195 Parameter, 60.000 Schritte zu 256 Bildern in 5.605 s.",
      "64 neue Monster erreichten 1,000 bei der Spiegelsymmetrie gegen 0,006 für Rauschen, 0,974 bei einem sauberen Hintergrund, 7 Farben gegen 6 bei den Monstern aus Code, und keines war eine Kopie der 50.000 Trainingsmonster.",
      "15 von 15 Prüfungen in tools/see_it_run.py, 11 Tests. Ein CPU-Lauf des kleinen Modells (628.299 Parameter) erreichte 0,822 bei der Symmetrie."
    ],
    "liveLabel": "Eine aufgezeichnete Zeichnung ansehen",
    "shots": {
      "tinydreamer-1": "64 Monster, die das Modell aus Rauschen gezeichnet hat, neben Monstern aus Code.",
      "tinydreamer-2": "Acht Monster, die in 1.000 Entrauschungsschritten aus dem Rauschen auftauchen.",
      "tinydreamer-3": "Der fallende Trainingsverlust und die Tabelle der Messungen gegen Monster aus Code und Rauschen."
    }
  },
  "chileno-lm": {
    "skill": "LoRA-Fine-Tuning",
    "tagline": "¿Tienes novio? wird zu ¿Tenís pololo? Ein LoRA-Adapter für chilenisches Spanisch.",
    "summary": [
      "Ein mit PEFT auf einem eingefrorenen Qwen2.5-1.5B-Instruct trainierter LoRA-Adapter macht aus neutralem Spanisch umgangssprachliches chilenisches Spanisch: Voseo, po, cachai, pololo, pega, carrete, la micro, una luca.",
      "Der parallele Datensatz wurde für das Projekt geschrieben und steht unter CC0. Sechzehn seiner siebzig Satzvorlagen werden zurückgehalten, und der Test bewertet chilenische Wörter, chilenische Grammatik und erhaltene Namen getrennt, gegen eine Wortliste, die die Grammatik nicht ändern kann."
    ],
    "checks": [
      "Auf der GPU eines RTX-5090-Laptops trainiert die LoRA 18.464.768 der 1.543.714.304 Parameter in 307,1 s. Auf 83 zurückgehaltenen Sätzen steigt chrF von 45,1 für das Basismodell allein auf 83,7, und die exakten Treffer von 0 auf 44,6 %.",
      "Die Wortliste erreicht einen etwas höheren chrF (84,5), schreibt aber keine chilenische Grammatik; die LoRA schreibt 23 % davon und behält jeden Namen.",
      "13 von 13 Prüfungen in tools/see_it_run.py, 8 Tests. Noch nicht von einem chilenischen Muttersprachler geprüft."
    ],
    "liveLabel": "Jeden Testsatz lesen",
    "shots": {
      "chileno-lm-1": "Messungen auf dem zurückgehaltenen Testsatz für die zwei Vergleichswerte, das Basismodell allein und das Basismodell mit LoRA.",
      "chileno-lm-2": "Testsätze mit ihrer Referenz und der Ausgabe des Modells.",
      "chileno-lm-3": "Der Trainingsverlust der LoRA auf der GPU."
    }
  },
  "galaxy": {
    "skill": "CUDA",
    "tagline": "Zwei Galaxien stoßen zusammen, jeder Stern zieht an jedem anderen.",
    "summary": [
      "Schwerkraft zwischen allen Paaren mit zwei im Projekt geschriebenen CUDA-Kernels: einem naiven und einem gekachelten, der jeweils 256 Sterne über den Shared Memory teilt. Dieselbe Kraftfunktion läuft auf der CPU, und jedes Backend muss mit der CPU-Referenz mit einem Thread auf 0,1 % übereinstimmen.",
      "Ein Leapfrog-Schritt erhält die Energie des Systems: Eine aufgezeichnete Kollision von 8.192 Sternen über 7.000 Schritte driftete nie um mehr als 0,024 %. Die Seite spielt diese Aufzeichnung ab und zeigt die Zeiten von CPU gegen GPU."
    ],
    "checks": [
      "Auf der GPU eines RTX-5090-Laptops braucht der gekachelte Kernel 1.218,992 ms für einen Schritt mit 1.048.576 Sternen (naiv 1.643,200 ms). Bei 16.384 Sternen braucht er 0,288 ms, gegen 189,204 ms auf einem CPU-Thread und 57,058 ms auf 24.",
      "Beide GPU-Kernels stimmen mit der CPU-Referenz überein (größte relative Abweichung 8.121e-06); 13 von 13 Prüfungen in tools/see_it_run.py auf dem Laptop.",
      "Noch kein aufgezeichneter Lauf mit 1 Million Sternen: Die Seite spielt den Lauf mit 8.192 Sternen ab."
    ],
    "liveLabel": "Die aufgezeichnete Kollision abspielen",
    "shots": {
      "galaxy-1": "Zwei Scheibengalaxien, bevor sie sich treffen, eine blau und eine orange.",
      "galaxy-2": "Der erste nahe Vorbeiflug: Gezeitenschweife, aus beiden Scheiben gezogen.",
      "galaxy-3": "Der verschmolzene Rest mit herausgeschleuderten Sternen ringsum.",
      "galaxy-5": "Zeit pro Schritt nach Anzahl der Sterne: ein CPU-Thread, 24 Threads, der naive und der gekachelte GPU-Kernel."
    }
  },
  "latam-salary-paper": {
    "skill": "Reproduzierbare Forschungsarbeit",
    "tagline": "Eine kurze Studie zu echten Stellenanzeigen, mit einem Befehl aus Rohdaten neu gebaut.",
    "summary": [
      "Die Frage: Sagen die Skill-Tags einer Stelle noch etwas über das angegebene Gehalt, wenn ihr Level und ihr Standort bekannt sind? Die Daten sind 596 echte Anzeigen von Get on Board aus dem früheren Projekt JobAtlas, 216 davon mit Gehalt. Level und Standort erklären 0,395 der Varianz des logarithmierten Gehalts; 12 Skill-Tags fügen 0,033 hinzu und sind gemeinsam nicht signifikant (Wald p = 0,787), und echte Skill-Listen schneiden nicht besser ab als gemischte (Permutationstest p = 0,483).",
      "python reproduce.py führt die Analyse aus und schreibt die Arbeit als HTML und PDF. Keine Zahl im Text ist von Hand getippt, ein zweiter Lauf schreibt byteidentische Dateien, und die Prüfungen bestätigen außerdem, dass die Aussagen, die der Text in Worten macht, noch zu den Zahlen passen."
    ],
    "checks": [
      "see_it_run.py: zwei vollständige Neuaufbauten Datei für Datei verglichen, 9 Unit-Tests, 9 Aussagen im Text gegen die Zahlen geprüft und die HTML-Seite in Chromium; 24 von 24 Prüfungen.",
      "prove.py: Die 15 Zahlen im README entsprechen einem frischen Analyselauf."
    ],
    "liveLabel": "Die Arbeit lesen",
    "shots": {
      "paper-1-title": "Die HTML-Arbeit: Titel, Autor und Abstract mit den wichtigsten Zahlen.",
      "paper-3-skill-table": "Tabelle 3: roher und bereinigter Effekt, Intervall, p-Wert und Holm-p-Wert für jeden der 12 Skills.",
      "paper-4-pdf-pages": "Zwei Seiten der PDF-Version, die Titelseite und die Resampling-Ergebnisse."
    }
  },
  "truco": {
    "skill": "React Native oder Flutter",
    "tagline": "Das chilenische Kartenspiel in Flutter, online von Browser zu Browser und ohne Server.",
    "summary": [
      "Chilenisches Truco für zwei Spieler mit Truco, Envido, Flor und den Optionen für drei 4en, wie sie im Süden Chiles gespielt werden. Man spielt gegen einen Computerspieler, gibt ein Gerät zwischen zwei Personen weiter oder spielt online: Der Gastgeber schickt einen Einladungscode, der Gast schickt einen Antwortcode zurück, und die beiden Browser sprechen direkt über einen WebRTC-Datenkanal miteinander.",
      "Die Regel-Engine ist reines Dart ohne Flutter-Importe, sodass derselbe Code in den Tests, im Browser und auf einem Handy läuft. Der Gastgeber hält die einzige Kopie des Spiels und schickt dem Gast nur dessen Sicht, sodass der Gast nie die Karten des Gastgebers erhält."
    ],
    "checks": [
      "44 automatisierte Tests: 33 für die Regeln, 6 für die Simulation und das Online-Protokoll, 5 für die Bildschirme.",
      "3.000 Computerpartien (50.039 Hände, 345.221 Züge) mit 0 Buchführungsfehlern bei den Regeln in 3,65 s; der Computerspieler gewann 991 von 1.000 Partien gegen zufällige legale Züge.",
      "Release-Webversion als statische Dateien ausgeliefert und von tools/see_it_run.py geprüft (16 von 16). Noch nicht gelaufen: eine echte Verbindung zwischen zwei Browsern, die Seite in einem echten Browser, die Android-APK (der Download des Android-SDK ist in der Build-Umgebung blockiert) und die iPhone-Version (braucht einen Mac und ein kostenpflichtiges Apple-Konto)."
    ],
    "liveLabel": "Im Browser spielen",
    "shots": {
      "truco-1": "Der Startbildschirm mit den drei Spielarten und den Regeloptionen.",
      "truco-2": "Eine Hand gegen den Computer: der erste Stich, das Spielprotokoll und das Envido-Ergebnis.",
      "truco-3": "Der Gegner ruft Truco, und der Spieler kann mit quiero, no quiero oder retruco antworten.",
      "truco-4": "Zwei Spieler an einem Gerät: Die Karten bleiben verdeckt, bis der nächste Spieler bereit ist.",
      "truco-5": "Das Ende einer Hand mit den aufgedeckten Karten des Computers."
    }
  },
  "open-source-patches": {
    "skill": "Open-Source-Beiträge",
    "tagline": "Zehn Korrekturen für offene Playwright- und Godot-Issues, mit Test oder Doku-Prüfung.",
    "summary": [
      "Vier Playwright-Fehlerkorrekturen: tsconfig-Pfade für .mts- und .cts-Testdateien, exakte paths-Schlüssel vor Wildcard-Schlüsseln, toHaveJSProperty, das weiter versucht, wenn ein Elternobjekt null ist, und das Attribut [active] in toMatchAriaSnapshot. Zu jeder gehört ein Test, der ohne die Änderung fehlschlug; die geänderten Spec-Dateien laufen in Chromium durch.",
      "Sechs Korrekturen der Godot-Klassenreferenz, aus dem Engine-Quellcode geschrieben und alle vom Klassenreferenz-Prüfer von Godot akzeptiert; die zu RegEx fügt einen Unit-Test hinzu, der in einem Godot-Build besteht, und eine C-Sonde der mitgelieferten PCRE2. Die Seite listet jedes Issue, seine Prüfungen und seinen Stand: vorbereitet, noch nicht eröffnet."
    ],
    "checks": [
      "see_it_run.py --browser: Patch-Dateien, Autoren, Issue-Nummern, aus den Logs neu aufgebaute Seitendaten, die Seite in Chromium; 18 von 18 Prüfungen. Dass sich jeder Patch auf seinen Upstream-Basis-Commit anwenden lässt, wurde beim Bauen geprüft, nicht auf diesem Laptop.",
      "prove.py: jede Zahl im README aus den gespeicherten Testlogs neu gelesen."
    ],
    "liveLabel": "Den Tracker ansehen",
    "shots": {
      "open-source-patches-1": "Der Tracker: 10 Patches vorbereitet, 0 Pull Requests eröffnet, wie die Issues ausgewählt wurden, und die ersten Issues mit ihrem Stand.",
      "open-source-patches-2": "Die Korrektur für toHaveJSProperty geöffnet: die gelaufenen Prüfungen, mit den neuen Tests, die ohne die Änderung fehlschlagen, und 66 bestandenen Tests mit ihr.",
      "open-source-patches-3": "Der Patch-Betrachter mit der Änderung an injectedScript.ts und dem neuen Test."
    }
  },
  "fan-crm": {
    "skill": "HubSpot",
    "tagline": "Gleicht die Follower eines Kanals mit dem kostenlosen HubSpot-CRM ab, mit Folgeaufgaben.",
    "summary": [
      "Eine Python-Kommandozeilen-App auf dem offiziellen HubSpot-SDK: Sie legt ihre eigenen Kontakteigenschaften an, schreibt Follower stapelweise über eine eindeutige Kennung ein oder aktualisiert sie, ordnet sie vier Fan-Stufen zu und schreibt Aufgaben und Notizen nach ihren eigenen Folgeregeln, da HubSpot-Workflows einen kostenpflichtigen Tarif brauchen.",
      "Alle Follower sind erfunden. Die Webseite spielt einen aufgezeichneten Lauf gegen einen lokalen Ersatz der HubSpot-API ab, als Aufzeichnung gekennzeichnet; ein Lauf gegen ein echtes HubSpot-Konto ist noch nicht gemacht."
    ],
    "checks": [
      "8 von 8 Prüfungen mit einem Befehl: 31 von 31 Tests, die Aufzeichnung stimmt Aufruf für Aufruf mit einem frischen Lauf überein, Follower-Daten als erfunden markiert.",
      "Sync der Woche 2: 256 Kontakte gesendet, 42 Aufgaben und 50 Notizen in 97 API-Aufrufen; ein wiederholter Sync macht 0 Aufrufe. Echtes HubSpot-Konto und Browsertest noch nicht gemacht."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "fan-crm-1": "Terminalausgabe des Syncs der Woche 2 mit den Folgeregeln, die ausgelöst wurden.",
      "fan-crm-2": "Ein Board mit Kontakten in vier Fan-Stufen-Spalten: New follower, Regular, Superfan, Lapsed."
    }
  },
  "jira-quest": {
    "skill": "Jira",
    "tagline": "Eine Forge-App für Jira, die Tickets in RPG-Quests mit XP und Rangliste verwandelt.",
    "summary": [
      "Jedes Ticket bekommt einen XP-Wert und einen Rang aus Typ, Priorität und Story Points. Das Schließen eines Tickets zahlt seinem Bearbeiter XP aus; das Wiedereröffnen nimmt sie zurück. Eine Projektseite zeigt die offenen Quests und die Gruppe mit Levels, Klassen und Erfolgen, und ein Ticket-Panel zeigt ein Ticket als Quest-Karte.",
      "Die App ist vollständig, aber noch nicht bereitgestellt: Das Bereitstellen braucht einen Forge-Login und eine Jira-Site. Die Tests und die Wiedergabe führen den Code der App gegen eine simulierte Jira-API mit erfundenen Tickets und Personen aus, und die Browserseite nutzt dieselbe Regeldatei wie die App."
    ],
    "checks": [
      "22 automatisierte Tests: Spielregeln, Trigger und Resolver gegen eine simulierte Jira-API, die Kopie der Regeln für die Site und die Wiedergabe.",
      "Aufgezeichneter Testlauf am 2026-12-16 (simuliertes Jira, erfundene Daten): 18 Ereignisse, 56 API-Aufrufe, 15 Speicherschreibvorgänge, 1.256 XP ausgezahlt und 90 zurückgenommen; ein doppeltes Ereignis schrieb nichts.",
      "Noch nicht gelaufen: forge lint, Bereitstellung und Installation, eine echte Jira-Site, die Bildschirme innerhalb von Jira."
    ],
    "liveLabel": "Den Testlauf wiedergeben oder die Regeln ausprobieren",
    "shots": {
      "jira-quest-1": "Das Quest-Board zu Beginn des aufgezeichneten Test-Sprints: 14 offene Tickets (13 Quests und ein Epic) mit Rängen und XP und eine leere Gruppe.",
      "jira-quest-2": "Bram schließt einen Bug mit S-Rang, erhält 220 XP, erreicht Level 2 und bekommt den Erfolg Dragon Slayer.",
      "jira-quest-3": "Ein geschlossenes Ticket wird wiedereröffnet und seine 90 XP werden Ana wieder abgenommen.",
      "jira-quest-4": "Das Ende des Sprints: Nur das Epic ist noch offen, und vier Helden stehen in der Rangliste.",
      "jira-quest-5": "Der Ausprobier-Tab, nachdem im Browser drei erfundene Tickets geschlossen wurden."
    }
  },
  "chile-job-market-powerbi": {
    "skill": "Power BI",
    "tagline": "Ein Power-BI-Bericht zu echten chilenischen Tech-Anzeigen, mit DAX und Zeilensicherheit.",
    "summary": [
      "596 echte Anzeigen, die am 11. Dezember 2026 bei Get on Board offen waren, werden zu einem Sternschema mit einer Brückentabelle für die Skills. 22 DAX-Measures decken Zählungen, Gehaltsperzentile, Skill-Ränge, Gehaltsaufschläge und Zeitintelligenz ab; drei Sicherheitsrollen auf Zeilenebene, eine davon dynamisch über USERPRINCIPALNAME(), bestimmen, welche Anzeigen jeder Nutzer sieht.",
      "Jedes Measure ist zusätzlich in Python geschrieben, das für 10 Filterkontexte den Wert auflistet, den Power BI zeigen sollte. Die statische Seite baut das Dashboard in schlichtem JavaScript nach und trifft alle 762 dieser Werte; die Seite sagt, welche Teile Power BI und welche die Browserkopie sind."
    ],
    "checks": [
      "see_it_run.py: Modell aus dem Rohdaten-Snapshot neu aufgebaut, 9 Python-Tests, die Browser-Measures gleich der Python-Referenz bei 762 von 762 Werten, und die Seite in Chromium für fünf Rollen und Slicer; 16 von 16 Prüfungen.",
      "Power-BI-Desktop-Build: noch nicht gelaufen (nur Windows); BUILD_STEPS.md vergleicht ihn mit denselben erwarteten Werten."
    ],
    "liveLabel": "Das Dashboard öffnen",
    "shots": {
      "dashboard-1": "Das Dashboard ohne Rolle: sechs Karten, die 15 am häufigsten gefragten Skills und das Monatsgehalt nach Level.",
      "dashboard-3": "Dasselbe Dashboard als Country Manager für Peru, Kolumbien und Ecuador gesehen: 24 Anzeigen.",
      "dashboard-4": "Die Tabelle der Skill-Gehaltsaufschläge und die Liste, welche Teile Power BI und welche die Browserkopie sind."
    }
  },
  "gravity-courier": {
    "skill": "Unity",
    "tagline": "Ein Puzzle-Plattformer: Schwerkraft umdrehen, um Pakete an Stacheln vorbeizutragen.",
    "summary": [
      "Ein von Hand geschriebenes Unity-6-Projekt: Die Regeln leben in einer engine-freien Assembly mit Ganzzahl-Rechnung, und das Spiel, das Build-Skript des Editors und die Tests haben jeweils eine eigene Assembly. Sprites und Sounds werden im Code erzeugt.",
      "Ein Routenfinder durchsucht den echten Regelcode und beweist, dass sich alle sechs Level beenden lassen. Die Webseite spielt einen aufgezeichneten Lauf dieser Routen ab, als Aufzeichnung gekennzeichnet; der Unity-WebGL-Build ist noch nicht gelaufen."
    ],
    "checks": [
      "9 von 9 Prüfungen mit einem Befehl: 28 von 28 Regeltests, alle 6 Level mit 0 Toden gelöst, die Aufzeichnung stimmt Schritt für Schritt mit einem frischen Lauf überein.",
      "Routenfinder: 231.003 Zustände in 436 ms für alle sechs Level. Unity-Build und Browsertest noch nicht gemacht."
    ],
    "liveLabel": "Den aufgezeichneten Lauf ansehen",
    "shots": {
      "gravity-courier-1": "Der Kurier trägt ein Paket durch einen Raum mit Stacheln am Boden und an der Decke.",
      "gravity-courier-2": "Der Kurier steht kopfüber unter einem Vorsprung im Level Service Shaft."
    }
  },
  "one-button-fishing": {
    "skill": "Godot",
    "tagline": "Ein Rhythmusspiel mit nur einer Taste: Auf den Beat drücken, um den Fisch zu landen.",
    "summary": [
      "Mit Godot 4.3 für eine Solo-Game-Jam zum Thema „nur ein Knopf“ gemacht. Ringe ziehen sich im Takt der Musik um den Schwimmer zusammen; ein Druck innerhalb von 50 ms ist Perfect, innerhalb von 110 ms ist Good. Drei Originallieder werden in Python synthetisiert, und dieselbe Liedatei erzeugt die Biss-Karte.",
      "Es läuft im Tab als einthreadiger WebAssembly-Export, sodass GitHub Pages es ohne besondere Header hosten kann. Die Regeln werden headless getestet, und ein Bot spielt das echte Spiel headless in der CI."
    ],
    "checks": [
      "10 von 10 Prüfungen mit einem Befehl: 10 GDScript-Tests, der Bot fängt jeden Fisch in allen 3 Liedern, der Web-Export ist einthreadig und vollständig.",
      "Bot innerhalb von 30 ms: 168 von 168 Fischen in 9 Läufen; bis zu 250 ms daneben: 50 von 168. Noch nicht in einem Browser geöffnet."
    ],
    "liveLabel": "Im Browser spielen",
    "shots": {
      "one-button-fishing-1": "Das Menü mit den drei Liedern, dem Boot und dem Schwimmer in der Dämmerung.",
      "one-button-fishing-2": "Ein gefangener Fisch springt aus dem Wasser, während sich Biss-Ringe um den Schwimmer zusammenziehen."
    }
  },
  "roadie": {
    "skill": "Salesforce (Lightning und Apex)",
    "tagline": "Ein Tourmanager für Bands auf Salesforce: Touren, Shows, Deals und Geld in einem Board.",
    "summary": [
      "Roadie ist ein Salesforce-DX-Projekt für die kostenlose Developer Edition. Touren, Spielorte, Shows und Ausgaben sind benutzerdefinierte Objekte; Apex rechnet jede Show ab (der größere Betrag aus Garantie und Abendkassen-Anteil an den Ticketeinnahmen), und ein Trigger lehnt Doppelbuchungen, Termine außerhalb der Tour und überverkaufte Spielorte ab. Ein Lightning-Tourboard zeigt Einnahmen, Auszahlung, Ausgaben, Netto und Auslastung pro Tour.",
      "Die Demoseite führt die echten Lightning Web Components, kompiliert mit Open-Source-LWC, gegen eine JavaScript-Kopie der Apex-Logik über erfundene Daten aus. Sie ist keine Aufzeichnung einer Org: Die Apex-Tests und das Deployment in eine Developer-Edition-Org sind noch nicht gelaufen."
    ],
    "checks": [
      "see_it_run.py: Apex-Parsing von 12 Dateien, Metadaten-Konvertierung mit der sf-CLI (50 Dateien), 14 Jest-Tests, 5 Tests der Ersatzlogik, ein byteidentischer Neuaufbau der Seite und die Seite in Chromium; 21 von 21 Prüfungen.",
      "prove.py: Die 13 Zahlen im README entsprechen einem frischen Lauf.",
      "Noch nicht gelaufen: die 21 Apex-Testmethoden und die Abdeckung, die eine Org brauchen."
    ],
    "liveLabel": "Das Tourboard öffnen",
    "shots": {
      "roadie-1-tour-board": "Das Tourboard: links drei Touren, rechts die Salt and Static Tour mit ihren Geld-Kacheln und sechs Shows.",
      "roadie-2-double-booking-refused": "Eine zweite Show am 2. März wird mit der Meldung abgelehnt: „This tour already has a show on that date.“ (Meldung der App, auf Englisch).",
      "roadie-3-show-added": "Eine Show am 7. März hinzugefügt; die Kacheln für Auszahlung und Netto haben sich verschoben.",
      "roadie-4-over-budget": "Die Winter Coast Run, mit einer Budgetüberschreitung von 600 $ angezeigt."
    }
  },
  "showcase-analytics": {
    "skill": "PostHog",
    "tagline": "PostHog für diese Seite, ohne personenbezogene Daten, mit Funnel- und Retention-Bericht.",
    "summary": [
      "posthog-js läuft nur, wenn der Build einen Projektschlüssel bekommt: Seitenaufrufe plus zwei Ereignisse, „Hier ausprobieren“ gedrückt und ein Filter benutzt. Keine Cookies, keine Personenprofile, keine Sitzungsaufzeichnung, und jede Adresse wird ohne ihren Query-String gesendet.",
      "Die Berichtsseite zeigt einen Funnel und die wöchentliche Retention aus einem CSV-Export. Ihre Zahlen sind simuliert: 120 geskriptete Besucher schickten ihre Ereignisse durch den echten Code an einen lokalen Ersatz für PostHog, und die Seite sagt das."
    ],
    "checks": [
      "see_it_run.py: Die Patches lassen sich anwenden und bestehen, Ereignisse über den Ersatz, keine Cookies oder Query-Strings, nichts gesendet mit Do Not Track oder ohne Schlüssel, Bericht neu aufgebaut, Seite in Chromium, Commit-Autoren; 30 von 30 Prüfungen.",
      "prove.py: Jede Zahl im README neu gemessen, einschließlich eines frischen Laufs der 120 geskripteten Besucher."
    ],
    "liveLabel": "Den Bericht ansehen (simulierte Daten)",
    "shots": {
      "showcase-analytics-1": "Der Bericht, als simulierte Daten gekennzeichnet: 120 Besucher, 84,2 % öffneten eine Projektseite, 59,2 % drückten „Hier ausprobieren“, und die Tabelle der wöchentlichen Retention.",
      "showcase-analytics-2": "Seitenaufrufe pro Woche, die am häufigsten gestarteten Demos und die benutzten Filter.",
      "showcase-analytics-3": "Der Bericht im Dunkelmodus: Seitenaufrufe nach Sprache und die Liste dessen, was die Seite sendet."
    }
  },
  "merch-drop": {
    "skill": "Shopify",
    "tagline": "Ein Shopify-Theme mit App für einen Merch-Drop auf Zeit: Countdown und gesperrter Button.",
    "summary": [
      "Das Theme zählt bis zur Drop-Zeit herunter und hält den Add-to-cart-Button bis dahin gesperrt, und entsperrt ihn ohne Neuladen. Die App speichert die Drop-Zeit in einem Metafeld des Shops, plant die Drop-Produkte im Online Store ein und ergänzt einen Countdown-Block für jedes Online-Store-2.0-Theme.",
      "Die Band und ihre sechs Produkte sind erfunden. Die Vorschau rendert die eigenen Liquid-Dateien des Themes mit LiquidJS und sagt das auf jeder Seite; der Lauf in einem Shopify-Entwicklungsshop ist noch nicht gemacht."
    ],
    "checks": [
      "see_it_run.py: Theme Check für das Theme und den App-Block, Theme-Paket, App-Build, 19 App-Tests, 15 Vorschauseiten, 14 Browserprüfungen, Commit-Autoren; 13 von 13 Prüfungen.",
      "prove.py: Jede Zahl im README neu gemessen."
    ],
    "liveLabel": "Die Shop-Vorschau ausprobieren (nicht der Shopify-Shop)",
    "shots": {
      "merch-drop-1": "Startseite der Vorschau: Tour merch 2027 mit einem Countdown von 1 Tag 2 Stunden bis zum Drop und den vier Drop-Produkten.",
      "merch-drop-2": "Comet Tail Tee vor dem Drop: der Countdown und ein grauer, gesperrter Button mit der Aufschrift Not yet.",
      "merch-drop-3": "Comet Tail Tee zur Drop-Zeit: The drop is live, Größe M hinzugefügt und der Warenkorb bei 1.",
      "merch-drop-4": "Der Drop-countdown-Block der App, dargestellt mit seinen Standardeinstellungen."
    }
  },
  "maze-voice": {
    "skill": "Robotik (ROS)",
    "tagline": "Einen Labyrinth-Roboter per Sprache steuern, offline, in ROS 2 und im Browser.",
    "summary": [
      "Sagen Sie „forward two“, „turn right“ oder „go home“, und der Roboter fährt durch das Labyrinth. Sprache wird offline von PocketSphinx in Text umgewandelt, beschränkt auf die Sätze, die der Roboter versteht, und ein kleiner Controller macht aus jedem Befehl Radgeschwindigkeiten, hält vor Wänden an und plant den Weg nach Hause.",
      "Die ROS-2-Knoten und die Gazebo-Welt sind geschrieben, aber noch nicht gelaufen, weil sich ROS 2 dort, wo das Projekt gebaut wurde, nicht installieren ließ. Derselbe Python-Kern steuert einen 2D-Simulator, der gelaufen ist, und die Browserseite führt eine JavaScript-Kopie davon aus, die ein Test identisch hält."
    ],
    "checks": [
      "57 automatisierte Tests: Parser, Controller, Übereinstimmung von Browser und Python, Welt und Paketdateien, Sprache und eine Wiedergabe des aufgezeichneten Logs.",
      "Offline-Sprache: 128 von 156 synthetisierten Befehlen richtig (82,1 %), 75 von 78 bei der US-englischen Stimme, Median 30,4 ms pro Satz.",
      "Aufgezeichneter Lauf des 2D-Simulators am 2026-12-16: 19 von 19 gesprochenen Befehlen richtig, Ziel erreicht, 0 Wandberührungen. Noch nicht gelaufen: ROS-2-Knoten, Gazebo, Vosk, ein echtes Mikrofon."
    ],
    "liveLabel": "Den 2D-Simulator steuern oder die Aufzeichnung ansehen",
    "shots": {
      "maze-voice-1": "Das Labyrinth am Start, der Roboter auf dem Feld START und eine leere Liste gehörter Befehle.",
      "maze-voice-2": "Nach sechs getippten Befehlen ist der Roboter einen Teil der Route gefahren; sein Weg ist blau eingezeichnet.",
      "maze-voice-3": "Der Befehl „forward five“ läuft gegen eine Wand, und der Roboter hält davor an.",
      "maze-voice-4": "Der aufgezeichnete Lauf zur Hälfte, mit den transkribierten Befehlen und dem Aufzeichnungs-Hinweis.",
      "maze-voice-5": "Der aufgezeichnete Lauf am Ende: der Roboter auf dem Feld GOAL."
    }
  },
  "cielo": {
    "skill": "Google Cloud",
    "tagline": "Eine Sternguck-Vorhersage für die Atacama auf Cloud Run, Firestore und Pub/Sub.",
    "summary": [
      "Jeden Morgen ruft ein geplanter Job einen Cloud-Run-Dienst auf, der mit einem kleinen scikit-learn-Modell die Bewölkung der nächsten sieben Nächte an fünf Orten in Nordchile vorhersagt, die dunklen Stunden und das Mondlicht aus astronomischen Formeln berechnet und pro Nacht eine Bewertung von 0 bis 100 in Firestore speichert. Ein Pub/Sub-Push schickt das Ergebnis an den Dienst zurück, der für jede lohnende Nacht einen Alarm speichert.",
      "Er lief auf den offiziellen Firestore- und Pub/Sub-Emulatoren ohne Google-Konto; ein lokaler Timer ersetzt Cloud Scheduler. Die Wetterdaten sind simuliert, weil die Build-Maschine Open-Meteo nicht erreichen konnte; ein Skript holt die echte Historie zum Nachtrainieren."
    ],
    "checks": [
      "17 von 17 Prüfungen auf den Emulatoren: 35 Vorhersagen in Firestore, der Pub/Sub-Push speicherte 9 Alarme, der zweite geplante Lauf aktualisierte dieselben Dokumente.",
      "25 Tests. Sonne und Mond auf 0,01 und 0,4 Grad genau wie die Bibliothek ephem. Nicht auf dem echten Google Cloud und nicht mit echten Wetterdaten ausgeführt."
    ],
    "liveLabel": "Die aufgezeichnete Vorhersage öffnen",
    "shots": {
      "cielo-1": "Das Vorhersageraster über sieben Nächte für fünf Orte in Nordchile, nach Bewertung eingefärbt, aus dem aufgezeichneten Lauf.",
      "cielo-2": "Der Rechner im Tab mit einer Neumondnacht in San Pedro de Atacama und 7,67 Stunden mondloser Dunkelheit."
    }
  },
  "voz": {
    "skill": "Azure",
    "tagline": "Ein Sprachdolmetscher Spanisch–Englisch aus Azure Functions mit Warteschlangen.",
    "summary": [
      "Man schickt eine WAV-Datei auf Spanisch oder Englisch und bekommt die gesprochene Übersetzung zurück. Eine HTTP-Funktion speichert das Audio als Blob und stellt einen Auftrag in die Warteschlange; drei von der Warteschlange ausgelöste Funktionen hören ihn dann mit Whisper small, übersetzen ihn mit Qwen3 1.7B und sprechen ihn mit einer Piper-Stimme, wobei jedes Ergebnis in den Auftragsdatensatz geschrieben wird.",
      "Er lief auf der Azure-Functions-Laufzeit mit Azurite und ohne Azure-Konto. Azure Speech und Azure OpenAI wurden durch freie Modelle auf derselben Maschine ersetzt. Die spanische Eingabe ist synthetische Sprache; die zwei menschlichen Aufnahmen sind englisch."
    ],
    "checks": [
      "35 von 35 Prüfungen auf der Functions-Laufzeit mit Azurite: 8 Anfragen durch alle drei Warteschlangenschritte, im Median je 6,3 s, danach leere Warteschlangen.",
      "1 Wortfehler in 85 Wörtern auf den Proben; chrF 73,2 (Spanisch nach Englisch) und 80,2 (Englisch nach Spanisch) auf 12 Satzpaaren. 16 Tests. Nicht auf Azure selbst ausgeführt."
    ],
    "liveLabel": "Den aufgezeichneten Lauf abspielen",
    "shots": {
      "voz-1": "Drei aufgezeichnete Aufträge: spanische Sprache hinein, die Abschrift, die englische Übersetzung und die gesprochene englische Ausgabe mit Wellenformen.",
      "voz-2": "Die Wiedergabe der Warteschlange mit Abschreiben, Übersetzen und Sprechen für acht Anfragen, darunter die Liste der bestandenen Prüfungen."
    }
  },
  "pocketseismo": {
    "skill": "Swift",
    "tagline": "Ein Seismometer im Taschenformat: Beben erkennen, Wellen messen, Magnitude schätzen.",
    "summary": [
      "Ein Swift-Paket tut, was ein seismologischer Dienst mit einer Station tut: Es filtert die Bewegung mit einem Bandpass, löst bei einem Sprung im Verhältnis von Kurzzeit- zu Langzeitenergie (STA/LTA) aus, bestimmt die Ankunft der P- und S-Wellen, leitet aus deren Zeitabstand die Entfernung ab und schätzt mit einem simulierten Wood-Anderson-Seismografen die Lokalmagnitude. Die Seite spielt einen aufgezeichneten Lauf dieses Swift-Codes auf einer echten Seismografen-Aufnahme und auf simulierten Beben ab und sagt das oben.",
      "Dasselbe Paket wird unter Linux getestet und unverändert von einer iPhone-App mit SwiftUI und CoreMotion benutzt. GitHub Actions baut die iPhone-App auf macOS ohne Signatur, auf einem Telefon ist sie aber nicht gelaufen. Die Seite ist eine Wiedergabe, weil das Swift-WebAssembly-SDK dort, wo sie entstand, nicht heruntergeladen werden konnte."
    ],
    "checks": [
      "Auf einer echten dreiachsigen Seismografen-Aufnahme (Station RJOB, Bayern, Beispieldaten von ObsPy) stimmen der Swift-Bandpass mit SciPy und der Swift-STA/LTA mit ObsPy auf 1e-11 überein, mit identischen Auslösezeiten (tools/prove.py).",
      "500 simulierte Beben der Magnitude 4 bis 6 in 10 bis 120 km: 284 ausgelöst, Magnitudenfehler im Mittel 0,02 und höchstens 0,19, Entfernungsfehler im Mittel 0,8 km (tools/prove.py).",
      "14 von 14 Swift-Tests unter Linux und 11 von 11 Prüfungen der Wiedergabeseite in Chromium ohne Fenster. SwiftWasm, die iPhone-App auf einem Telefon und ein echtes Telefon bei einem echten Beben sind noch nicht getestet."
    ],
    "liveLabel": "Die Aufzeichnung abspielen",
    "shots": {
      "pocketseismo-1": "Die echte RJOB-Aufnahme, bei der das Auslöseverhältnis mit dem Eintreffen des Bebens steigt.",
      "pocketseismo-2": "Ein simuliertes Beben der Magnitude 5 in 40 km Entfernung, mit den gefundenen Ankünften, Entfernung und Magnitude.",
      "pocketseismo-3": "Ein Beben der Magnitude 5,8 in 95 km Entfernung, mit markierten P- und S-Ankünften."
    }
  },
  "snow-day": {
    "skill": "Snowflake",
    "tagline": "Schnee und Frost in Seattle und New York aus NOAA-Daten, mit Snowpark und Streamlit.",
    "summary": [
      "Eine Snowpark-for-Python-Pipeline macht aus 2.922 Tagen NOAA-Wetter Monats- und Winterübersichten, Serien von Frosttagen (ein ROW_NUMBER-Fenster) und eine einzeilige Schneeregel, die auf 2012-2014 gewählt und auf 2015 bewertet wurde.",
      "Jede Umformung läuft im lokalen Testmodus von Snowpark und wird gegen reines pandas geprüft, ein Snowflake-Konto wird also nicht gebraucht. Die Streamlit-App läuft mit stlite in der Seite; das Snowflake-SQL (Stages, Rollen, eine Zeilenzugriffsregel pro Stadt) ist geschrieben, nicht ausgeführt."
    ],
    "checks": [
      "5 von 5 Prüfungen mit einem Befehl: 30 von 30 Tests (2 Fehler des lokalen Testmodus als xfail festgehalten), ein neuer Lauf ergibt dieselben 7 Dateien, streamlit run antwortet auf die Statusabfrage.",
      "Schneeregel auf 2015, einem nie gesehenen Jahr: 17 von 20 Schneetagen, Präzision 0,61, Trefferquote 0,85. Nicht auf einem Snowflake-Konto ausgeführt."
    ],
    "liveLabel": "Die App öffnen",
    "shots": {
      "snow-day-1": "Die App im Browser: Schneetage, Frosttage und die längste Frostserie für New York und Seattle.",
      "snow-day-2": "Schneetage pro Monat und die Frage „Wird es schneien“, die für ein Tageshoch von 3 C mit Regen oder Schnee 82 % antwortet.",
      "snow-day-3": "Präzision, Trefferquote und F1 der Schneeregel nach Temperatur, über der Tabelle der längsten Frostserien."
    }
  },
  "hud-kit": {
    "skill": "Figma",
    "tagline": "Ein Designsystem für Spiel-HUDs: Tokens, 8 Komponenten, Figma- und Penpot-Plugins.",
    "summary": [
      "Design-Tokens im W3C-Format (ein Grundsatz und zwei Themes, Cyan und Amber) und 8 HUD-Komponenten mit 32 Varianten, als Daten gehalten. Ein Figma-Plugin und ein Penpot-Plugin lesen dieselben Daten und bauen Variablen oder Token-Sets, Themes, Textstile oder Typografien und die Komponenten, wobei jede Ebene an ihre Tokens gebunden ist.",
      "Das Penpot-Plugin lief in Penpot 2.20.0, selbst gehostet in Docker und ohne jedes Konto; dieser Lauf wurde aufgezeichnet und wird auf einer zweiten Seite, penpot-run/, abgespielt. Das Figma-Plugin ist gegen eine Figma-Attrappe getestet und noch nicht in Figma gelaufen, weil Figma eine Anmeldung verlangt."
    ],
    "checks": [
      "50 Tests: 27 für das Figma-Plugin gegen eine Figma-Attrappe (unverändert) und 23 für das Penpot-Plugin gegen eine Penpot-Attrappe, mit strenger Typprüfung gegen die Plugin-Typen beider Programme.",
      "Aufgezeichneter Lauf in Penpot 2.20.0 am 2026-12-18: 13 von 13 Prüfungen; 74 Tokens, 9 Typografien, 8 Komponenten mit 32 Varianten und 380 Token-Bindungen; der Themenwechsel färbt die Arbeitsfläche um; der Export liefert alle 73 Tokens zurück.",
      "Noch nicht ausgeführt: das Figma-Plugin in Figma (Anmeldung nötig), der Penpot-Lauf unter Windows 11."
    ],
    "liveLabel": "Tokens und Komponenten öffnen",
    "shots": {
      "hud-kit-1": "Die Seite HUD Kit im lokalen Penpot nach dem Plugin-Lauf: 8 Komponenten mit ihren Varianten und eine Vorschautafel, Theme Cyan.",
      "hud-kit-2": "Die Komponente Health Bar in Penpot, 4 Varianten, nachdem das Plugin das Token-Theme auf Amber umgestellt hat.",
      "hud-kit-3": "Das Tokens-Feld von Penpot mit aktivem Theme HUD / Amber und den Farb-Tokens, die das Plugin angelegt hat."
    }
  },
  "desert-compass": {
    "skill": "Kotlin",
    "tagline": "Der Lauf der Sonne und die hellsten Sterne für jeden Ort und jede Zeit.",
    "summary": [
      "Man wählt Ort und Zeit, und die Seite zeichnet den Tageslauf der Sonne und die 1.630 hellsten Sterne des Yale Bright Star Catalogue so, wie sie über diesem Ort stehen; durch Ziehen am Himmel sieht man sich um. Die Astronomie ist in Kotlin nach Meeus, Astronomical Algorithms, geschrieben und nach WebAssembly übersetzt, läuft also im Tab ohne Server.",
      "Dasselbe Kotlin-Modul läuft für die Tests auf der JVM und wird mit einer Android-App geteilt, deren Kompass und Neigungssensoren die Ansicht drehen. GitHub Actions baut die Android-App und die Compose-Webversion; auf einem Telefon ist die App noch nicht gelaufen."
    ],
    "checks": [
      "Die Sonnenrichtung gegen Skyfield mit der Ephemeride JPL DE421, jede Stunde von 2025 bis 2030 über Iquique: größte Abweichung 0,010 Grad über 52.584 Zeitpunkte (tools/prove.py).",
      "15 von 15 Unit-Tests, darunter die Rechenbeispiele aus Meeus sowie Sonnenauf- und -untergang auf 30 s genau zur Ephemeride an 5 Tagen.",
      "8 von 8 Prüfungen der gebauten Seite in Chromium ohne Fenster: Sonnenhöhe auf 0,001 Grad an der Referenz, 837 Sterne über dem Horizont, Ziehen dreht die Ansicht um den erwarteten Winkel. GitHub Actions baut APK und Compose-Webversion; die Sensoren des Telefons sind noch nicht getestet."
    ],
    "liveLabel": "Den Himmel öffnen",
    "shots": {
      "desert-compass-1": "Nacht über Iquique mit Blick nach Süden, mit den Südsternen und ihren Namen.",
      "desert-compass-2": "Die untergehende Sonne im Westen über Iquique, mit ihrer Bahn und den markierten Stunden.",
      "desert-compass-3": "Die ganze Sonnenbahn zur Dezembersonnenwende, mittags fast senkrecht über dem Ort."
    }
  },
  "on-air-light": {
    "skill": "Embedded / IoT (ESP32)",
    "tagline": "ESP32-Firmware: Lampe leuchtet beim Streamen rot, auf emuliertem ESP32.",
    "summary": [
      "Ein Ring aus 16 LEDs: Drei Viertel werden rot und atmen, solange der Stream läuft, und das letzte Viertel zeigt das neueste Ergebnis von GitHub Actions (Bernstein läuft, Grün bestanden, Violett fehlgeschlagen). Ein PC oder ein CI-Job meldet es der Lampe über eine kleine Web-API mit Token.",
      "Die Firmware lief auf QEMU von Espressif, einem freien Emulator des ESP32, mit emuliertem Ethernet statt WLAN; die berechneten LED-Farben wurden auf der seriellen Schnittstelle ausgegeben und werden auf der Seite abgespielt. Auf einem echten Board oder LED-Ring ist sie noch nicht gelaufen."
    ],
    "checks": [
      "330 Prüfungen auf dem Host unter AddressSanitizer und UndefinedBehaviorSanitizer, 200.000 gefuzzte HTTP-Anfragen und 30.000 beschädigte GitHub-Antworten ohne Absturz, 19 Prüfungen im Simulator.",
      "Aufgezeichneter Lauf auf QEMU von Espressif am 2026-12-17: 9 von 9 Web-Anfragen beantwortet, 12 von 12 LED-Zustandsprüfungen, 25 Bilder pro Sekunde, höchster geschätzter Strom 387 mA.",
      "Der Board-Build (WLAN, mDNS, LED-Treiber) übersetzt mit ESP-IDF 6.1 und Arduino-ESP32 4.0.0. Noch nicht ausgeführt: ein echter ESP32, echte LEDs, WLAN, das Abfragen von GitHub."
    ],
    "liveLabel": "Den aufgezeichneten QEMU-Lauf ansehen",
    "shots": {
      "on-air-light-1": "Stream läuft: zwölf LEDs rot, nachdem die Firmware die Stream-Anfrage mit 200 beantwortet hat.",
      "on-air-light-2": "CI läuft: Eine bernsteinfarbene LED wandert durch das letzte Viertel, während der Stream rot bleibt.",
      "on-air-light-3": "Das Ende des Laufs: Stream aus, CI grün, und die 12 Prüfungen, die bei diesem Lauf bestanden wurden."
    }
  },
  "job-market-model": {
    "skill": "Looker",
    "tagline": "Ein semantisches Malloy-Modell echter LatAm-Tech-Stellen, das im Browser läuft.",
    "summary": [
      "Das Modell sitzt auf dem DuckDB-Warehouse, das der LatAm Tech Job Report aus 318 echten Anzeigen von Get on Board baut: Quellen mit Joins zu Ländern und Fähigkeiten, Dimensionen, Kennzahlen, verschachtelte Sichten und ein Dashboard. Anzeigenzahlen und Gehaltsmittel bleiben auch über den Eins-zu-viele-Join der Fähigkeiten richtig.",
      "Auf der Live-Seite übersetzt Malloy das Modell im Tab in SQL und DuckDB-WASM führt es aus, mit dem SQL zu jeder Abfrage und einem Feld für neue Abfragen. 698 Werte sind gegen einfaches SQL geprüft, und dasselbe Modell ist als LookML geschrieben, aber nicht ausgeführt, weil Looker kostenpflichtig ist."
    ],
    "checks": [
      "8 von 8 Prüfungen mit einem Befehl: Warehouse mit der Pipeline aus Zeile 17 neu gebaut, 698 Malloy-Werte gleich einfachem SQL, 11 von 11 Abfragen identisch auf DuckDB-WASM und der DuckDB-Datei.",
      "Seite in Chromium unter Windows 11 geprüft; Looker nicht ausgeführt (kostenpflichtig)."
    ],
    "liveLabel": "Das Dashboard öffnen",
    "shots": {
      "job-market-model-1": "Dashboard aus einem echten DuckDB-WASM-Lauf: 318 Anzeigen, 90 Firmen, Anzeigen pro Woche und die wichtigsten Fähigkeiten, SQL vorn.",
      "job-market-model-2": "Länderprofile: jedes Land mit seinen fünf wichtigsten Fähigkeiten und seinen Arbeitsformen, aus zwei verschachtelten Malloy-Sichten.",
      "job-market-model-3": "Eine in die Seite getippte und im Tab ausgeführte Abfrage: Anzeigenzahl und mittleres Gehalt je Gehaltsstufe."
    }
  },
  "draft-desk": {
    "skill": "Helpdesk-Apps",
    "tagline": "Entwirft Antworten auf Helpdesk-Tickets aus Hilfeartikeln, in Zammad.",
    "summary": [
      "Wenn ein Kunde in Zammad (Open Source, in Docker) ein Ticket eröffnet, ruft ein Trigger einen signierten Webhook auf. Draft Desk durchsucht die Wissensdatenbank mit BM25 und hängt dem Ticket einen Antwortentwurf als interne Notiz an, oder sagt, dass kein Artikel passt, und überlässt das Ticket einem Menschen.",
      "Die Live-Seite spielt einen aufgezeichneten echten Lauf gegen Zammad 7.3.1 ab und lässt denselben Entwerfer im Browser ausprobieren; ein Paritätstest hält die Browser-Fassung an der Python-Fassung fest."
    ],
    "checks": [
      "6 von 6 Prüfungen mit einem Befehl: 29 von 29 Unit-Tests, im Testsatz 24 von 24 Mal der richtige Artikel zuerst bei 0 falschen Entwürfen, ein echtes Zammad-Ticket erhält eine entworfene Notiz.",
      "Zammad hat keine Seitenleiste für Erweiterungen, die Seitenleiste ist daher eine eigene Seite und nicht in die Ticketansicht eingebettet. Keine echten Kundentickets verwendet."
    ],
    "liveLabel": "Wiedergabe und Demo öffnen",
    "shots": {
      "draft-desk-1": "Ein Ticket in der echten Weboberfläche von Zammad mit dem Antwortentwurf als interner Notiz und dem geprüften Artikel.",
      "draft-desk-2": "Die Wiedergabeseite: 8 Tickets eröffnet, 8 Notizen gepostet, 4 Antworten entworfen, 4 an einen Menschen gegeben, Median 4,7 Sekunden.",
      "draft-desk-3": "Die Seitenleiste mit der Frage des Kunden, der vorgeschlagenen Antwort und den geprüften Artikeln."
    }
  },
  "bodega": {
    "skill": "SAP",
    "tagline": "Ein Lager-App für zwei Lager auf SAP CAP, Fiori-elements-UI ohne Server.",
    "summary": [
      "Ein CAP-OData-V4-Dienst auf SQLite hält Produkte, Bestand je Lager und ein Bewegungsprotokoll. Der Bestand ändert sich nur über die Aktionen Wareneingang, Ausgabe und Umlagerung, die es ablehnen, mehr auszugeben, als ein Lager hat.",
      "Liste und Objektseite von Fiori elements entstehen allein aus Annotationen. Auf der Live-Seite spielt ein Service Worker den OData-Dienst mit einer Attrappe, und 50 Tests prüfen, dass die Attrappe dieselben Anfragen genau wie der echte CAP-Server beantwortet."
    ],
    "checks": [
      "7 von 7 Prüfungen mit einem Befehl: 67 von 67 Tests (17 Dienst-Tests, 50 Vergleiche Attrappe gegen CAP), UI5-Linter ohne Befund, Wareneingang über HTTP mit cds-serve.",
      "Die Live-Seite wurde in Chrome geöffnet: Liste und Produktseite werden mit der Attrappe gezeichnet. SAP BTP noch nicht ausgeführt."
    ],
    "liveLabel": "Die App öffnen",
    "shots": {
      "bodega-1": "Die Fiori-elements-Liste mit 16 Produkten, Bestand, Mindestbestand und farbigem Bestandsstatus.",
      "bodega-2": "Die Seite eines Produkts, LED bulb 9 W: seine Daten, der Bestand je Lager und die Bewegungshistorie."
    }
  },
  "grokking-lab": {
    "skill": "Forschung zum maschinellen Lernen",
    "tagline": "Ein kleiner Transformer generalisiert spät: wann, und was er gelernt hat.",
    "summary": [
      "Ein von Hand in PyTorch geschriebener Transformer mit einer Schicht wird auf (a + b) mod 97 mit einem Teil aller Zahlenpaare trainiert. Die Trainingspaare lernt er früh, bei ungesehenen Paaren versagt er noch; Tausende Schritte später springt seine Genauigkeit darauf. Dieser Effekt heißt Grokking.",
      "Ablationen mit Kontrollen aus zufälligen Frequenzen prüfen, was das trainierte Modell rechnet: Seine Einbettung nutzt wenige Sinus- und Kosinusfrequenzen. Das reproduziert und erweitert veröffentlichte Arbeiten; es ist keine neue Entdeckung."
    ],
    "checks": [
      "Hauptlauf: Trainingsgenauigkeit von 99 % erstmals bei Schritt 150, Genauigkeit auf zurückgehaltenen Paaren bei Schritt 8.250; Endgenauigkeit auf 6.586 nie trainierten Paaren: 100,0 %.",
      "3 von 48 Frequenzen tragen 98,1 % der Einbettungsenergie. Behält man nur sie, bleibt die Genauigkeit bei 100,0 %, entfernt man sie, bei 1,0 %, entfernt man ebenso viele zufällige, bei 100,0 % (Mittel aus 5).",
      "Eine Kosinusformel über diese Frequenzen erklärt 98,5 % der Varianz der Ausgabewerte; mit zufälligen Frequenzen 0,0 %."
    ],
    "liveLabel": "Den Bericht lesen",
    "shots": {
      "grokking-lab-1": "Genauigkeit und Verlust über 20.000 Trainingsschritte: Die Trainingspaare werden sofort gelernt, ungesehene Paare viel später.",
      "grokking-lab-2": "Energie der trainierten Einbettung je Fourier-Frequenz: fast alles bei k = 1, 10 und 45.",
      "grokking-lab-3": "Raster der mittleren Schrittzahl bis 99 % Genauigkeit nach Weight Decay und Anteil der zum Training genutzten Paare."
    }
  }
};

/** The project with every reader-facing text in this language; anything missing stays in English. */
export function localize(project: Project): Project {
  const t = texts[project.slug];
  if (!t) return project;
  return {
    ...project,
    skill: t.skill,
    tagline: t.tagline,
    summary: t.summary,
    checks: t.checks,
    noLive: project.noLive ? (t.noLive ?? project.noLive) : undefined,
    live: project.live ? { ...project.live, label: t.liveLabel ?? project.live.label } : undefined,
    shots: project.shots.map((shot) => ({ ...shot, alt: t.shots?.[shot.file] ?? shot.alt })),
  };
}

/** Puts values into a ui text: fill(ui['grid.countAll'], { count: 61 }). */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
