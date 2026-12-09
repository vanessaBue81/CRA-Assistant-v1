# CRA Assistant: Anforderungen an das Werkzeug

> Textfassung von `archive/anforderungen/cra-assistant-anforderungen.html` (Stand 02.12.2026), ohne Gestaltung.
> Das Original bleibt unverändert in `archive/`. Bei Abweichungen gilt das Original.
> Umfang: 59 Anforderungen in 10 Themen · 13 zurückgestellt · 53 User Stories im Anhang.

## 1. Worum es geht

| | |
|---|---|
| **Zweck** | Der CRA Assistant hilft Unternehmen, ihre Pflichten aus dem Cyber Resilience Act (CRA) je Produkt zu verwalten. Er ersetzt die Tabellen, in denen das heute geschieht. |
| **Nutzer** | Unternehmen, die Produkte mit Software oder Vernetzung herstellen, importieren oder unter eigener Marke verkaufen. Im Unternehmen arbeiten damit unter anderem Produktverantwortliche, Verantwortliche für CRA und Compliance, Security Champions, Einkauf und Vertrieb. |
| **Ablauf** | Produkt erfassen → einstufen → Maßnahmen beantworten → Stand und offene Punkte sehen. |
| **Dieses Dokument** | Beschreibt, was das Werkzeug können soll. Wie Oberfläche und Bedienung aussehen, ist bewusst nicht vorgegeben. |

## 2. Der CRA in Kürze

- Der **Cyber Resilience Act**, Verordnung (EU) 2024/2847, gilt für Produkte mit digitalen Elementen: Hardware und Software, die mit einem Gerät oder Netz verbunden wird und in der EU verkauft wird.
- Verantwortlich ist der **Hersteller**. Als Hersteller gilt auch, wer ein zugekauftes Produkt unter eigenem Namen verkauft. Einführer und Händler haben eigene, kleinere Pflichten.
- **Anhang I** enthält die Anforderungen: 14 an das Produkt (Teil I) und 8 an den Umgang mit Schwachstellen (Teil II). Der CRA sagt, was erreicht werden muss, nicht wie.
- Jedes Produkt fällt in eine von vier **Klassen**. Die Klasse bestimmt, wie die Konformität geprüft wird. Die Anforderungen sind für alle Klassen dieselben.
- **Meldepflicht** seit 11.09.2026 für aktiv ausgenutzte Schwachstellen und schwere Sicherheitsvorfälle: Frühwarnung nach 24 Stunden, Meldung nach 72 Stunden, danach ein Abschlussbericht. Alle übrigen Pflichten gelten ab 11.12.2027.

| Klasse | Was dazugehört | Wer prüft |
|---|---|---|
| Standard | Alles, was nicht gelistet ist | Der Hersteller bewertet selbst. |
| Wichtig I | Anhang III, 19 Einträge, etwa Router, Betriebssysteme, Passwortmanager | Selbst nur nach harmonisierter Norm, sonst durch eine Prüfstelle. |
| Wichtig II | Anhang III, 4 Einträge, etwa Firewalls, Hypervisoren | Durch eine Prüfstelle. |
| Kritisch | Anhang IV, 3 Einträge, etwa Smart-Meter-Gateways, Chipkarten | Wie Wichtig II. Eine Zertifizierung kann vorgeschrieben werden, ist es bisher nicht. |

*Kurzfassung zur Orientierung, keine Rechtsberatung.*

## 3. Begriffe

| Begriff | Bedeutung |
|---|---|
| Anforderung | Eine Bestimmung der Verordnung, vor allem aus Anhang I. |
| Maßnahme | Was ein Unternehmen konkret tut, um Anforderungen zu erfüllen, etwa „sicherer Entwicklungsprozess“. Eine Maßnahme kann mehrere Anforderungen abdecken. |
| Unterpunkt | Prüfpunkt unter einer Maßnahme, etwa „Artefakte werden signiert“. |
| Eintrag | Eine Zeile in Anhang III oder IV, etwa „Router“. Passt die Hauptfunktion eines Produkts dazu, folgt daraus die Klasse. |
| Ebene | Unternehmen, Produktgruppe oder einzelnes Produkt. |
| Mandant | Ein Kundenunternehmen im Werkzeug. |
| Unterstützungszeitraum | Zeit, in der der Hersteller Sicherheitsupdates liefert. Mindestens fünf Jahre. |
| SBOM | Stückliste der Software eines Produkts (Software Bill of Materials). Formate: CycloneDX, SPDX. |
| CVE | Öffentliche Kennung einer bekannten Schwachstelle. |
| Meldeplattform | Plattform der ENISA, über die Hersteller Meldungen einreichen. Sie hat keine Schnittstelle für andere Programme. |

## 4. Rahmenbedingungen

Gelten für alles, was das Werkzeug tut.

| Rahmenbedingung | Grund |
|---|---|
| Das Werkzeug meldet nichts selbst an Behörden. Es bereitet vor, ein Mensch reicht ein. | Die Meldung muss vom Hersteller kommen. Ein unbemerkter Fehler im Werkzeug wäre für ihn eine verpasste Frist. |
| Keine Rechtsberatung. Einstufung und Stand sind Angaben des Nutzers oder ein Vorschlag. | Ob ein Produkt richtig eingestuft und konform ist, entscheidet der Hersteller. |
| Kein Konformitätsversprechen. Der Maßnahmenkatalog ist eine Hilfe, kein Nachweis. | Die Normen, an denen Konformität gemessen wird, liegen noch nicht verbindlich vor. |
| Inhalte aus der Verordnung tragen Fundstelle und Stand. | Der Rechtsstand ändert sich. Nutzer müssen nachlesen können, worauf eine Aussage beruht. |
| Daten verschiedener Mandanten sind strikt getrennt. | Ein Kunde darf nie Daten eines anderen sehen. |
| Der Betreiber sieht keine Inhalte der Mandanten. | Die Inhalte zeigen, welches Produkt was nicht erfüllt. |
| Nutzer und Person sind getrennt. Ein Produktverantwortlicher steht als Person in den Stammdaten und braucht keinen Zugang. | Verantwortliche müssen benannt werden können, ohne ein Konto zu bekommen. |
| Die Oberfläche ist deutsch. | Die Nutzer sind deutschsprachig, und die Verordnung hat eine deutsche Amtsfassung. |

## 5. Anforderungen

Die Reihenfolge stammt aus der Abstimmung im Projektteam: zuerst die Produkte gegen die Anforderungen des CRA halten (Priorität 1), dann Zulieferer (2), dann Meldungen (3). Schwachstellen sind ein Zusatz. Rollen und Mandanten sind die Grundlage für alles andere.

| Thema | Priorität | Anforderungen |
|---|---|---|
| Produkte und Gruppen | 1 | 8 |
| Klassifizierung | 1 | 3 |
| Anforderungen und Maßnahmenkatalog | 1 | 8 |
| Antworten und Nachweise | 1 | 8 |
| Stand und Auswertung | 1 | 6 |
| Zulieferer und zugekaufte Produkte | 2 | 6 |
| Meldungen | 3 | 5 |
| Schwachstellen und SBOM | Zusatz | 8 |
| Rollen und Zugriff | Grundlage | 4 |
| Mandanten und Plattform | Grundlage | 3 |

Die Nummern sind feste Kennungen. Lücken entstehen, wo Punkte zusammengelegt oder gestrichen wurden. Herkunft: Nummer der User Story im Anhang oder „Abstimmung“ im Projektteam.

### 5.1 Produkte und Gruppen (Priorität 1)
Die Liste aller Produkte eines Unternehmens und ihre Zusammenfassung zu Gruppen.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-01 | Produkte anlegen, bearbeiten und auflisten. | US-17, US-34, US-40 |
| A-02 | Stammdaten je Produkt: Name, Art (Hardware, Software oder beides), Klasse, Produktverantwortlicher, Hersteller, Zulieferer, Ende des Unterstützungszeitraums. | Abstimmung |
| A-04 | Herkunft je Produkt: selbst entwickelt, zugekauft und unter eigener Marke verkauft, importiert oder Handelsware. | US-04, US-27, US-28 |
| A-05 | Produktverantwortliche als Stammdaten pflegen und je Produkt zuordnen. | US-18, US-36 |
| A-08 | Ein neues Produkt aus einem bestehenden ableiten (replizieren). | US-17 |
| A-21 | Produkte zu Gruppen zusammenfassen, als Ebene zwischen Unternehmen und Produkt, etwa nach Sparte oder Team. | US-16 |
| A-22 | Die Gruppen legt das Unternehmen selbst fest. Ein Produkt gehört zu genau einer Gruppe. | Abstimmung |
| A-23 | Gruppen lassen sich gemeinsam auswerten. | US-16 |

### 5.2 Klassifizierung (Priorität 1)
Jedes Produkt wird in eine der vier Klassen des CRA eingestuft.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-12 | Jedes Produkt erhält eine der vier Klassen: Standard, Wichtig I, Wichtig II, Kritisch. | US-15 |
| A-13 | Zusätzlich lässt sich der Eintrag aus Anhang III oder IV angeben. Die Angabe ist freiwillig. Ist ein Eintrag gewählt, folgt die Klasse daraus. | Abstimmung |
| A-15 | Einstufungshilfe: Fragen, die Schritt für Schritt zur passenden Klasse führen. Sie ist freiwillig; wer die Klasse kennt, wählt direkt. Das Ergebnis ist ein Vorschlag. | US-31 |

### 5.3 Anforderungen und Maßnahmenkatalog (Priorität 1)
Was der CRA verlangt und was ein Unternehmen dafür konkret tun kann.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-24 | Die Anforderungen des CRA liegen als Katalog vor: im Wortlaut der Verordnung, mit Fundstelle, vollständig nachlesbar. | Abstimmung |
| A-25 | Je Produkt ist sichtbar, welche Anforderungen und Maßnahmen gelten. | US-23 |
| A-34 | Zuordnung: welche Maßnahme welche Anforderung erfüllt. | US-07 |
| A-35 | Ein Maßnahmenkatalog wird mitgeliefert. Das Unternehmen kann eigene Maßnahmen ergänzen und festlegen, für welche Produkte sie gelten. | US-20, US-42 |
| A-36 | Einzelne Maßnahmen aus dem mitgelieferten Katalog lassen sich abschalten. | Abstimmung |
| A-37 | Maßnahmen haben eine Art: prozessual, technisch oder personell. | US-43, US-44, US-45 |
| A-38 | Je Maßnahme eine Beschreibung und Ausprägungen: wie tief und in welchem Umfang sie umgesetzt wird. | US-21 |
| A-44 | Hilfestellung, welche Schritte eine sichere Entwicklung braucht. | US-06 |

### 5.4 Antworten und Nachweise (Priorität 1)
Wie ein Unternehmen je Produkt angibt, was umgesetzt ist.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-30 | Je Maßnahme und Produkt eine einfache Antwort: Ja, Nein oder Unbekannt. | Abstimmung |
| A-31 | Auf „Ja“ folgen Unterpunkte als Checkliste. Beispiel sichere Entwicklung: Build über eine Pipeline, Versionierung, Signierung, automatische Codeanalyse, vor Auslieferung keine schwere bekannte Schwachstelle. | Abstimmung |
| A-33 | Zu jeder Antwort lässt sich ein Nachweis hinterlegen: Text oder Datei. | Abstimmung |
| A-39 | Eine Maßnahme lässt sich auf drei Ebenen beantworten: für das ganze Unternehmen, für eine Produktgruppe oder für ein einzelnes Produkt. | Abstimmung |
| A-40 | Eine Antwort auf höherer Ebene gilt für alle Produkte darunter. Ein einzelnes Produkt kann davon abweichen. | Abstimmung |
| A-41 | Jede Maßnahme hat je Klasse eine Verbindlichkeit: Muss, Soll oder Optional. Grundlegende Maßnahmen sind in jeder Klasse Muss. Weitergehende sind bei Standardprodukten optional und bei wichtigen Produkten Soll oder Muss. | Abstimmung |
| A-45 | Maßnahmen bewerten: ob eine Maßnahme umgesetzt ist (Status) und ob sie wirkt (Wirksamkeit). | US-33 |
| A-86 | Alle Nachweise eines Produkts sind an einer Stelle zu finden. | US-13 |

### 5.5 Stand und Auswertung (Priorität 1)
Was sich aus den Antworten ablesen lässt.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-27 | Je Produkt ist sichtbar, welche Maßnahmen und Anforderungen erfüllt sind und welche nicht. | US-01, US-02, US-22 |
| A-47 | Der Stand lässt sich zusammenfassen: über alle Produkte, je Klasse und je Anforderung. | Abstimmung |
| A-48 | Eine Übersicht (Dashboard) zeigt den Stand auf einen Blick. | Abstimmung |
| A-49 | Stand je Produktverantwortlichem. | US-03 |
| A-50 | Liste der offenen Punkte: was je Produkt noch fehlt. | Abstimmung |
| A-55 | Vertrieb und Service können den Stand eines Produkts nachsehen, ohne etwas zu ändern, um Kunden Auskunft zu geben. | US-19 |

### 5.6 Zulieferer und zugekaufte Produkte (Priorität 2)
Produkte, die eingekauft und unter eigener Marke verkauft oder importiert werden.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-11 | Zugekaufte Produkte lassen sich auch ohne eigenen Quellcode führen, bei Bedarf mit der SBOM des Zulieferers. So bleiben Schwachstellen erkennbar, auch wenn der ursprüngliche Hersteller nicht mitwirkt. | Abstimmung |
| A-56 | Zulieferer anlegen und pflegen. | US-35, US-41 |
| A-57 | Sichtbar, welcher Zulieferer welche und wie viele Produkte liefert. | US-24 |
| A-58 | Bewertung des Zulieferers für zugekaufte Produkte, als einfacher Fragebogen. Gemeint sind ganze Produkte, keine Software-Bibliotheken. | Abstimmung |
| A-59 | Eine Antwort kann sich auf den Nachweis des Zulieferers stützen: erfüllt, weil der Zulieferer es nachgewiesen hat. | Abstimmung |
| A-61 | Der Stand der importierten und der unter eigener Marke verkauften Produkte ist gesondert einsehbar. | US-04, US-27, US-28 |

### 5.7 Meldungen (Priorität 3)
Das Werkzeug bereitet Meldungen vor und überwacht die Fristen.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-75 | Eine Meldung zu einem Produkt vorbereiten: von Hand oder aus einer erkannten Schwachstelle heraus. | Abstimmung |
| A-77 | Eingaben: Art (aktiv ausgenutzte Schwachstelle oder schwerer Sicherheitsvorfall), Kennung (etwa CVE), Zeitpunkt der Kenntnis. Daraus berechnet das Werkzeug die drei Fristen: Frühwarnung, Meldung, Abschlussbericht. | Abstimmung |
| A-78 | Je Frist ist sichtbar, ob sie eingereicht, fällig oder überfällig ist. | Abstimmung |
| A-79 | Der Inhalt der Meldung steht zum Übertragen bereit, mit Verweis auf die Meldeplattform. | Abstimmung |
| A-80 | Festhalten, was wann eingereicht wurde. | Abstimmung |

### 5.8 Schwachstellen und SBOM (Zusatz)
Bekannte Schwachstellen je Produkt, ermittelt aus der Stückliste der Software.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-63 | Bekannte Schwachstellen je Produkt anzeigen. Dieser Teil ist freiwillig nutzbar. | US-39 |
| A-65 | Je Produkt eine SBOM hinterlegen: als Datei (CycloneDX, SPDX) oder über die Anbindung an ein vorhandenes Werkzeug. | US-11 |
| A-66 | Aus einer hochgeladenen SBOM ermittelt das Werkzeug die bekannten Schwachstellen. Das funktioniert ohne eigene Automatisierung beim Unternehmen. | Abstimmung |
| A-69 | Täglicher Abgleich der SBOM mit öffentlichen Quellen. Das Werkzeug erkennt, wenn eine Schwachstelle als aktiv ausgenutzt gilt und damit meldepflichtig sein kann. | US-12 |
| A-70 | In diesem Fall werden die Verantwortlichen des Produkts benachrichtigt, mit der Wahl: Meldung vorbereiten oder Betroffenheit prüfen. | Abstimmung |
| A-72 | Sichtbar, welche Sicherheitsprüfungen (Scans) bei welchem Produkt laufen. | US-09 |
| A-73 | Verzeichnis der eingesetzten Open-Source-Komponenten. | US-38 |
| A-74 | Befunde aus Prüfwerkzeugen der Entwicklung einlesen (Analyse von Code und Abhängigkeiten). | Abstimmung |

### 5.9 Rollen und Zugriff (Grundlage)
Wer was sehen und ändern darf.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-90 | Jeder Nutzer erhält eine Rolle (was er darf) und einen Geltungsbereich (für welche Produkte: eines, ausgewählte, eine Gruppe oder alle). | US-50 |
| A-91 | Rollen mindestens: Produktverantwortlicher (trägt ein, hält aktuell), übergeordnete Rolle etwa für CISO oder Compliance Manager (sieht alles), Security Champion (pflegt den Maßnahmenkatalog), Nur-Lesen für Vertrieb und Service. | Abstimmung |
| A-93 | Rechte an Maßnahmen: Neue Maßnahmen legt der Security Champion an. Ob eine Maßnahme für ein Produkt gilt, setzt der Produktverantwortliche. Unternehmensweite Maßnahmen setzt nur der Compliance Manager. | Abstimmung |
| A-94 | Nutzer lassen sich zu Gruppen zusammenfassen, die gemeinsam Zugriff auf Produkte oder Produktgruppen erhalten. | Abstimmung |

### 5.10 Mandanten und Plattform (Grundlage)
Mehrere Kundenunternehmen in einer Installation und der Bereich des Betreibers.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-97 | Mehrere Mandanten in einer Installation. Neue Mandanten lassen sich anlegen. | US-46 |
| A-99 | Zwei getrennte Bereiche: die Einstellungen eines Mandanten und die Verwaltung durch den Betreiber. | Abstimmung |
| A-100 | Der Betreiber pflegt die gemeinsamen Inhalte zentral: Anforderungen, Klassen und Einträge, Maßnahmenkatalog. | Abstimmung |

## 6. Zurückgestellt

Gewünscht, aber nicht für die erste Fassung.

| Nr. | Anforderung | Herkunft |
|---|---|---|
| A-20 | Daten aus dem digitalen Produktpass übernehmen. | Abstimmung |
| A-28 | Anforderungen in einen Umsetzungsplan überführen. | US-08 |
| A-54 | Geführter Fragenkatalog, der die größten Lücken zeigt. | US-29 |
| A-60 | Fragebögen an Zulieferer: wer welchen bekommt, und ihre Auswertung. | US-05, US-30 |
| A-82 | Benachrichtigungen per E-Mail oder Chat. | Abstimmung |
| A-84 | Konformitätserklärung aus den gepflegten Daten erzeugen. | Abstimmung |
| A-85 | Vorbereitung auf die externe Prüfung über einen Fragenkatalog. | Abstimmung |
| A-87 | CE-Unterlagen je Produkt ablegen und vorbefüllen. | US-25, US-26 |
| A-88 | Risikobewertung je Produkt, mit Export. | US-14, US-32 |
| A-89 | Threat Models: Hilfe beim Erstellen und Ablage. | US-10, US-37 |
| A-96 | Anmeldung über das Firmenkonto (SSO). Rollen lassen sich an dessen Gruppen knüpfen. | US-48, US-51 |
| A-101 | Daten und ganze Mandanten exportieren und importieren. | US-47, US-49 |
| A-102 | Logo und Farben je Mandant. | US-52, US-53 |

## 7. Offene Fragen

Punkte, die vor der Umsetzung zu klären sind. Für v1 gelten die Entscheidungen aus dem Datenmodell (siehe `requirements.md`, Abschnitt 7).

| Frage | Bezug | Beschreibung |
|---|---|---|
| Direkt einreichen | A-79 | Gewünscht ist mittelfristig, Meldungen direkt aus dem Werkzeug einzureichen. Dagegen steht die Rahmenbedingung, dass das Werkzeug nichts selbst meldet. Die Meldeplattform hat zudem keine Schnittstelle. |
| Verbindlichkeit je Klasse | A-41 | Der CRA unterscheidet nach Klasse nur das Prüfverfahren, nicht die Anforderungen. Welche Maßnahmen in welcher Klasse Muss, Soll oder Optional sind, ist inhaltlich noch auszuarbeiten. |
| Rolle Produktverantwortlicher | A-91 | Gewünscht als Rolle mit Zugang. Zugleich gilt: Der Verantwortliche eines Produkts ist eine Person in den Stammdaten und braucht keinen Zugang. Wie beides zusammengeht, ist offen. |
| Replizieren | A-08 | Kopie eines eigenen Produkts oder Vorlage aus einem gemeinsamen Katalog? |
| Stand je Produktverantwortlichem | A-49 | Wer darf den Stand der anderen Verantwortlichen sehen? |
| Bewertung von Maßnahmen | A-45 | Status und Wirksamkeit als zwei Angaben oder als eine Skala? |
| Hersteller, Lieferant, Dienstleister | A-56 | Eine Art von Eintrag mit verschiedenen Rollen oder mehrere? |
| Name der Produktgruppen | A-21 | Der CRA nennt die Einträge in Anhang III „Produktkategorie“. Für die eigenen Gruppen eines Unternehmens braucht es einen anderen Namen. |

## Anhang: User Stories

Die 53 ursprünglichen Stories im Wortlaut, mit der Anforderung, in der sie aufgehen.

| Nr. | Story | Anforderung |
|---|---|---|
| US-01 | Als Produktverantwortlicher möchte ich sehen, welche meiner Produkte welchen Umsetzungsstand haben, damit ich den Fortschritt der CRA-Umsetzung pro Produkt nachvollziehen kann. | A-27 |
| US-02 | Als Verantwortlicher für die CRA-Compliance möchte ich den Umsetzungsstand für jedes einzelne Produkt sehen können, damit ich den Gesamtstatus der Compliance überwachen kann. | A-27 |
| US-03 | Als Produktverantwortlicher möchte ich für jeden Produktverantwortlichen sehen können, wie der Umsetzungsstand ist, damit ich Verantwortlichkeiten und Fortschritte transparent nachvollziehen kann. | A-49 |
| US-04 | Als Verantwortlicher für unsere Importprodukte möchte ich den Umsetzungsstand für die Importprodukte sehen können. | A-04, A-61 |
| US-05 | Als Einkaufsverantwortlicher möchte ich wissen welchen Lieferanten ich welchen Fragebogen zu senden muss | A-60 |
| US-06 | Als Entwicklungsleiter möchte ich eine Hilfestellung bekommen, welche Schritte für eine sichere Entwicklung notwendig sind, damit Entwicklungsvorgaben systematisch umgesetzt werden können. | A-44 |
| US-07 | Als CRA-Verantwortlicher möchte ich wissen, welche gesetzlichen Anforderungen mit welchen Maßnahmen erfüllt werden können, damit ich regulatorische Anforderungen in konkrete Umsetzungsmaßnahmen übersetzen kann. | A-34 |
| US-08 | Als Nutzer möchte ich Anforderungen in unterschiedliche Kategorien herunterbrechen und in einen Umsetzungsplan überführen können, damit die CRA-Anforderungen strukturiert abgearbeitet werden können. | A-28 |
| US-09 | Als Security Champion möchte ich sehen, welche Security-Scans bei welchen Produkten durchgeführt werden, damit ich den Sicherheitsstatus der Produkte überwachen kann. | A-72 |
| US-10 | Als Nutzer möchte ich für Produkte eine Hilfestellung bei der Erstellung von Threat Models erhalten, damit Risiken systematisch analysiert werden können. | A-89 |
| US-11 | Als Nutzer möchte ich für jedes Produkt die aktuelle SBOM anhängen oder referenzieren können, damit die Softwarezusammensetzung dokumentiert und nachweisbar ist. | A-65 |
| US-12 | Als Security Champion möchte ich mithilfe der SBOM überprüfen können, ob mein Produkt (meldepflichtige) Schwachstellen besitzt | A-69 |
| US-13 | Als Produktverantwortlicher möchte ich alle Nachweise für das Produkt an einer Stelle parat haben | A-86 |
| US-14 | Als Produktverantwortlicher möchte ich mir automatisiert einen Risiko-export für mein Produkt ziehen können. | A-88 |
| US-15 | Als CRA-Verantwortlicher möchte ich für jedes Produkt eine Kategorie gemäß CRA angeben können, damit Produkte regulatorisch korrekt eingestuft werden. | A-12 |
| US-16 | Als Nutzer möchte ich Produkte zu verschiedenen Produktclustern zusammenstellen können, damit ich sie logisch gruppieren und gemeinsam auswerten kann. | A-21, A-23 |
| US-17 | Als Nutzer möchte ich ein neues Produkt anlegen oder aus dem Produktkatalog replizieren können, damit Produkte effizient verwaltet und wiederverwendet werden können. | A-01, A-08 |
| US-18 | Als Nutzer möchte ich für jedes Produkt den Produktverantwortlichen identifizieren können, damit Zuständigkeiten eindeutig dokumentiert sind. | A-05 |
| US-19 | Als Vertriebler möchte ich meinen Kunden auf Anfrage zu allen von uns gekauften Produkten eine Aussage zur CRA Compliance liefern können | A-55 |
| US-20 | Als Verantwortlicher für die CRA compliance möchte ich für jede gesetzliche Anforderung Maßnahmen anlegen können. | A-35 |
| US-21 | Als Verantwortlicher für die CRA Compliance möchte ich eine Beschreibung und Ausprägung für jede Maßnahme anlegen können | A-38 |
| US-22 | Als Produktverantwortlicher möchte ich sehen welche Maßnahmen für mein Produkt erfüllt sind | A-27 |
| US-23 | Als Produktverantwortlicher möchte ich sehen welche Maßnahmen ich für mein Produkt erfüllen muss | A-25 |
| US-24 | Als Einkaufsverantwortlicher möchte ich sehen können, welche Dienstleister wie viele Produkte liefern, damit ich Lieferantenbeziehungen und Abhängigkeiten nachvollziehen kann. | A-57 |
| US-25 | Als Verantwortlicher für die CE-Kennzeichnung möchte ich die CE aller Produkte einsehen und anhängen können, damit Konformitätsnachweise zentral verfügbar sind. | A-87 |
| US-26 | Als Verantwortlicher für die CE-Kennzeichnung möchte ich mithilfe einer Maske die CE für ein Produkt vorausfüllen können | A-87 |
| US-27 | Als Verantwortlicher für den Vertrieb von Fremdprodukten möchte ich sehen, welche Fremdprodukte compliant sind, damit ich nur konforme Produkte vertreiben kann. | A-04, A-61 |
| US-28 | Als Verantwortlicher für White-Label-Produkte möchte ich sehen, welche Produkte compliant sind, damit ich den Compliance-Status dieser Produkte nachvollziehen kann. | A-04, A-61 |
| US-29 | Als Nutzer möchte ich mithilfe eines einfachen geführten Fragenkatalogs feststellen können, wo meine größten Lücken sind, damit ich Prioritäten in der CRA-Umsetzung erkennen kann. | A-54 |
| US-30 | Als Nutzer möchte ich Lieferanten-Questionnaires durchführen können, damit ich Zulieferer bewerten kann. | A-60 |
| US-31 | Als Nutzer möchte ich eine Produkteinstufung durchführen können, damit Produkte passend eingeordnet werden. | A-15 |
| US-32 | Als Nutzer möchte ich eine Risikobewertung durchführen können, damit ich Risiken systematisch erfassen und bewerten kann. | A-88 |
| US-33 | Als Nutzer möchte ich eine Maßnahmenbewertung durchführen können, damit ich den Status und die Wirksamkeit von Maßnahmen nachvollziehen kann. | A-45 |
| US-34 | Als Nutzer möchte ich ein Produktinventar pflegen können, damit Produktlisten und deren Umsetzungsstände zentral verwaltet werden. | A-01 |
| US-35 | Als Nutzer möchte ich ein Zulieferinventar pflegen können, damit Informationen zu Lieferanten zentral erfasst werden. | A-56 |
| US-36 | Als Nutzer möchte ich Produktverantwortliche verwalten können, damit Zuständigkeiten nachvollziehbar hinterlegt sind. | A-05 |
| US-37 | Als Nutzer möchte ich Threat Models als Objekte ablegen können, damit diese zentral dokumentiert und wieder auffindbar sind. | A-89 |
| US-38 | Als Nutzer möchte ich ein OSS-Inventar mit Open-Source-Komponenten führen können, damit eingesetzte Open-Source-Bestandteile dokumentiert sind. | A-73 |
| US-39 | Als Nutzer möchte ich optional ein Schwachstellenrepository nutzen können, damit bekannte Schwachstellen zentral erfasst werden. | A-63 |
| US-40 | Als Nutzer möchte ich eine Maske zur Produkterfassung nutzen können, damit ich Produkte strukturiert anlegen und bearbeiten kann. | A-01 |
| US-41 | Als Nutzer möchte ich eine Maske zur Lieferantenerfassung nutzen können, damit ich Lieferanten strukturiert anlegen und bearbeiten kann. | A-56 |
| US-42 | Als Nutzer möchte ich eine Maßnahmenliste einsehen können, damit ich verfügbare Maßnahmen nachvollziehen kann. | A-35 |
| US-43 | Als Nutzer möchte ich prozessuale Maßnahmen verwalten können, damit organisatorische Anforderungen abgebildet werden. | A-37 |
| US-44 | Als Nutzer möchte ich technische Maßnahmen verwalten können, damit technische Sicherheitsanforderungen dokumentiert werden. | A-37 |
| US-45 | Als Nutzer möchte ich personelle Maßnahmen verwalten können, damit personalseitige Anforderungen erfasst werden. | A-37 |
| US-46 | Als Admin / Hoster der Plattform möchte ich verschiedene Mandanten anlegen können | A-97 |
| US-47 | Als Admin / Hoster der Plattform möchte ich Mandanten exportieren und importieren können | A-101 |
| US-48 | Als Admin / Hoster möchte ich Nutzer per SSO authentisieren | A-96 |
| US-49 | Als Nutzer möchte ich alle Daten exportieren und importieren können | A-101 |
| US-50 | Als Admin / Hoster möchte ich Rollen und Berechtigungen verwalten können | A-90 |
| US-51 | Als Admin / Hoster möchte ich Rollen und Berechtigungen an SSO-Gruppen knüpfen können | A-96 |
| US-52 | Als Admin / Hoster möchte ich für jeden Mandanten ein eigenes Logo festlegen können | A-102 |
| US-53 | Als Admin / Hoster möchte ich für jeden Mandanten eine eigene Farbgebung festlegen können | A-102 |
