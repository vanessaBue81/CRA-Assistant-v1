// Baut cra-assistant-anforderungen.html: die Anforderungen an das Werkzeug als neutrales Dokument
// zum Weitergeben. Enthält, was das Werkzeug können soll; keine Vorgaben zu Oberfläche oder Mocks.
// Die Texte stehen hier. docs/context/anforderungen-sammlung.md dient als Gegenprobe (jede Nummer
// der Sammlung ist hier übernommen, zusammengelegt, zurückgestellt oder gestrichen),
// docs/context/user-stories.md liefert den Wortlaut der Stories. Aufruf: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const fail = (msg) => { throw new Error(msg); };

/* ---------- Inhalt ---------- */

const ABOUT = [
  ['Zweck', 'Der CRA Assistant hilft Unternehmen, ihre Pflichten aus dem Cyber Resilience Act (CRA) je Produkt zu verwalten. Er ersetzt die Tabellen, in denen das heute geschieht.'],
  ['Nutzer', 'Unternehmen, die Produkte mit Software oder Vernetzung herstellen, importieren oder unter eigener Marke verkaufen. Im Unternehmen arbeiten damit unter anderem Produktverantwortliche, Verantwortliche für CRA und Compliance, Security Champions, Einkauf und Vertrieb.'],
  ['Ablauf', 'Produkt erfassen → einstufen → Maßnahmen beantworten → Stand und offene Punkte sehen.'],
  ['Dieses Dokument', 'Beschreibt, was das Werkzeug können soll. Wie Oberfläche und Bedienung aussehen, ist bewusst nicht vorgegeben.'],
];

const CRA = [
  'Der **Cyber Resilience Act**, Verordnung (EU) 2024/2847, gilt für Produkte mit digitalen Elementen: Hardware und Software, die mit einem Gerät oder Netz verbunden wird und in der EU verkauft wird.',
  'Verantwortlich ist der **Hersteller**. Als Hersteller gilt auch, wer ein zugekauftes Produkt unter eigenem Namen verkauft. Einführer und Händler haben eigene, kleinere Pflichten.',
  '**Anhang I** enthält die Anforderungen: 14 an das Produkt (Teil I) und 8 an den Umgang mit Schwachstellen (Teil II). Der CRA sagt, was erreicht werden muss, nicht wie.',
  'Jedes Produkt fällt in eine von vier **Klassen**. Die Klasse bestimmt, wie die Konformität geprüft wird. Die Anforderungen sind für alle Klassen dieselben.',
  '**Meldepflicht** seit 11.09.2026 für aktiv ausgenutzte Schwachstellen und schwere Sicherheitsvorfälle: Frühwarnung nach 24 Stunden, Meldung nach 72 Stunden, danach ein Abschlussbericht. Alle übrigen Pflichten gelten ab 11.12.2027.',
];
const CLASSES = [
  ['Standard', 'Alles, was nicht gelistet ist', 'Der Hersteller bewertet selbst.'],
  ['Wichtig I', 'Anhang III, 19 Einträge, etwa Router, Betriebssysteme, Passwortmanager', 'Selbst nur nach harmonisierter Norm, sonst durch eine Prüfstelle.'],
  ['Wichtig II', 'Anhang III, 4 Einträge, etwa Firewalls, Hypervisoren', 'Durch eine Prüfstelle.'],
  ['Kritisch', 'Anhang IV, 3 Einträge, etwa Smart-Meter-Gateways, Chipkarten', 'Wie Wichtig II. Eine Zertifizierung kann vorgeschrieben werden, ist es bisher nicht.'],
];

const TERMS = [
  ['Anforderung', 'Eine Bestimmung der Verordnung, vor allem aus Anhang I.'],
  ['Maßnahme', 'Was ein Unternehmen konkret tut, um Anforderungen zu erfüllen, etwa „sicherer Entwicklungsprozess“. Eine Maßnahme kann mehrere Anforderungen abdecken.'],
  ['Unterpunkt', 'Prüfpunkt unter einer Maßnahme, etwa „Artefakte werden signiert“.'],
  ['Eintrag', 'Eine Zeile in Anhang III oder IV, etwa „Router“. Passt die Hauptfunktion eines Produkts dazu, folgt daraus die Klasse.'],
  ['Ebene', 'Unternehmen, Produktgruppe oder einzelnes Produkt.'],
  ['Mandant', 'Ein Kundenunternehmen im Werkzeug.'],
  ['Unterstützungszeitraum', 'Zeit, in der der Hersteller Sicherheitsupdates liefert. Mindestens fünf Jahre.'],
  ['SBOM', 'Stückliste der Software eines Produkts (Software Bill of Materials). Formate: CycloneDX, SPDX.'],
  ['CVE', 'Öffentliche Kennung einer bekannten Schwachstelle.'],
  ['Meldeplattform', 'Plattform der ENISA, über die Hersteller Meldungen einreichen. Sie hat keine Schnittstelle für andere Programme.'],
];

const RULES = [
  ['Das Werkzeug meldet nichts selbst an Behörden. Es bereitet vor, ein Mensch reicht ein.', 'Die Meldung muss vom Hersteller kommen. Ein unbemerkter Fehler im Werkzeug wäre für ihn eine verpasste Frist.'],
  ['Keine Rechtsberatung. Einstufung und Stand sind Angaben des Nutzers oder ein Vorschlag.', 'Ob ein Produkt richtig eingestuft und konform ist, entscheidet der Hersteller.'],
  ['Kein Konformitätsversprechen. Der Maßnahmenkatalog ist eine Hilfe, kein Nachweis.', 'Die Normen, an denen Konformität gemessen wird, liegen noch nicht verbindlich vor.'],
  ['Inhalte aus der Verordnung tragen Fundstelle und Stand.', 'Der Rechtsstand ändert sich. Nutzer müssen nachlesen können, worauf eine Aussage beruht.'],
  ['Daten verschiedener Mandanten sind strikt getrennt.', 'Ein Kunde darf nie Daten eines anderen sehen.'],
  ['Der Betreiber sieht keine Inhalte der Mandanten.', 'Die Inhalte zeigen, welches Produkt was nicht erfüllt.'],
  ['Nutzer und Person sind getrennt. Ein Produktverantwortlicher steht als Person in den Stammdaten und braucht keinen Zugang.', 'Verantwortliche müssen benannt werden können, ohne ein Konto zu bekommen.'],
  ['Die Oberfläche ist deutsch.', 'Die Nutzer sind deutschsprachig, und die Verordnung hat eine deutsche Amtsfassung.'],
];

// Thema: Titel, Priorität, ein Satz, Anforderungen [Nummer, Text, Stories]
const THEMES = [
  ['Produkte und Gruppen', 'Priorität 1', 'Die Liste aller Produkte eines Unternehmens und ihre Zusammenfassung zu Gruppen.', [
    ['A-01', 'Produkte anlegen, bearbeiten und auflisten.', ['US-17', 'US-34', 'US-40']],
    ['A-02', 'Stammdaten je Produkt: Name, Art (Hardware, Software oder beides), Klasse, Produktverantwortlicher, Hersteller, Zulieferer, Ende des Unterstützungszeitraums.', []],
    ['A-04', 'Herkunft je Produkt: selbst entwickelt, zugekauft und unter eigener Marke verkauft, importiert oder Handelsware.', ['US-04', 'US-27', 'US-28']],
    ['A-05', 'Produktverantwortliche als Stammdaten pflegen und je Produkt zuordnen.', ['US-18', 'US-36']],
    ['A-08', 'Ein neues Produkt aus einem bestehenden ableiten (replizieren).', ['US-17']],
    ['A-21', 'Produkte zu Gruppen zusammenfassen, als Ebene zwischen Unternehmen und Produkt, etwa nach Sparte oder Team.', ['US-16']],
    ['A-22', 'Die Gruppen legt das Unternehmen selbst fest. Ein Produkt gehört zu genau einer Gruppe.', []],
    ['A-23', 'Gruppen lassen sich gemeinsam auswerten.', ['US-16']],
  ]],
  ['Klassifizierung', 'Priorität 1', 'Jedes Produkt wird in eine der vier Klassen des CRA eingestuft.', [
    ['A-12', 'Jedes Produkt erhält eine der vier Klassen: Standard, Wichtig I, Wichtig II, Kritisch.', ['US-15']],
    ['A-13', 'Zusätzlich lässt sich der Eintrag aus Anhang III oder IV angeben. Die Angabe ist freiwillig. Ist ein Eintrag gewählt, folgt die Klasse daraus.', []],
    ['A-15', 'Einstufungshilfe: Fragen, die Schritt für Schritt zur passenden Klasse führen. Sie ist freiwillig; wer die Klasse kennt, wählt direkt. Das Ergebnis ist ein Vorschlag.', ['US-31']],
  ]],
  ['Anforderungen und Maßnahmenkatalog', 'Priorität 1', 'Was der CRA verlangt und was ein Unternehmen dafür konkret tun kann.', [
    ['A-24', 'Die Anforderungen des CRA liegen als Katalog vor: im Wortlaut der Verordnung, mit Fundstelle, vollständig nachlesbar.', []],
    ['A-25', 'Je Produkt ist sichtbar, welche Anforderungen und Maßnahmen gelten.', ['US-23']],
    ['A-34', 'Zuordnung: welche Maßnahme welche Anforderung erfüllt.', ['US-07']],
    ['A-35', 'Ein Maßnahmenkatalog wird mitgeliefert. Das Unternehmen kann eigene Maßnahmen ergänzen und festlegen, für welche Produkte sie gelten.', ['US-20', 'US-42']],
    ['A-36', 'Einzelne Maßnahmen aus dem mitgelieferten Katalog lassen sich abschalten.', []],
    ['A-37', 'Maßnahmen haben eine Art: prozessual, technisch oder personell.', ['US-43', 'US-44', 'US-45']],
    ['A-38', 'Je Maßnahme eine Beschreibung und Ausprägungen: wie tief und in welchem Umfang sie umgesetzt wird.', ['US-21']],
    ['A-44', 'Hilfestellung, welche Schritte eine sichere Entwicklung braucht.', ['US-06']],
  ]],
  ['Antworten und Nachweise', 'Priorität 1', 'Wie ein Unternehmen je Produkt angibt, was umgesetzt ist.', [
    ['A-30', 'Je Maßnahme und Produkt eine einfache Antwort: Ja, Nein oder Unbekannt.', []],
    ['A-31', 'Auf „Ja“ folgen Unterpunkte als Checkliste. Beispiel sichere Entwicklung: Build über eine Pipeline, Versionierung, Signierung, automatische Codeanalyse, vor Auslieferung keine schwere bekannte Schwachstelle.', []],
    ['A-33', 'Zu jeder Antwort lässt sich ein Nachweis hinterlegen: Text oder Datei.', []],
    ['A-39', 'Eine Maßnahme lässt sich auf drei Ebenen beantworten: für das ganze Unternehmen, für eine Produktgruppe oder für ein einzelnes Produkt.', []],
    ['A-40', 'Eine Antwort auf höherer Ebene gilt für alle Produkte darunter. Ein einzelnes Produkt kann davon abweichen.', []],
    ['A-41', 'Jede Maßnahme hat je Klasse eine Verbindlichkeit: Muss, Soll oder Optional. Grundlegende Maßnahmen sind in jeder Klasse Muss. Weitergehende sind bei Standardprodukten optional und bei wichtigen Produkten Soll oder Muss.', []],
    ['A-45', 'Maßnahmen bewerten: ob eine Maßnahme umgesetzt ist (Status) und ob sie wirkt (Wirksamkeit).', ['US-33']],
    ['A-86', 'Alle Nachweise eines Produkts sind an einer Stelle zu finden.', ['US-13']],
  ]],
  ['Stand und Auswertung', 'Priorität 1', 'Was sich aus den Antworten ablesen lässt.', [
    ['A-27', 'Je Produkt ist sichtbar, welche Maßnahmen und Anforderungen erfüllt sind und welche nicht.', ['US-01', 'US-02', 'US-22']],
    ['A-47', 'Der Stand lässt sich zusammenfassen: über alle Produkte, je Klasse und je Anforderung.', []],
    ['A-48', 'Eine Übersicht (Dashboard) zeigt den Stand auf einen Blick.', []],
    ['A-49', 'Stand je Produktverantwortlichem.', ['US-03']],
    ['A-50', 'Liste der offenen Punkte: was je Produkt noch fehlt.', []],
    ['A-55', 'Vertrieb und Service können den Stand eines Produkts nachsehen, ohne etwas zu ändern, um Kunden Auskunft zu geben.', ['US-19']],
  ]],
  ['Zulieferer und zugekaufte Produkte', 'Priorität 2', 'Produkte, die eingekauft und unter eigener Marke verkauft oder importiert werden.', [
    ['A-11', 'Zugekaufte Produkte lassen sich auch ohne eigenen Quellcode führen, bei Bedarf mit der SBOM des Zulieferers. So bleiben Schwachstellen erkennbar, auch wenn der ursprüngliche Hersteller nicht mitwirkt.', []],
    ['A-56', 'Zulieferer anlegen und pflegen.', ['US-35', 'US-41']],
    ['A-57', 'Sichtbar, welcher Zulieferer welche und wie viele Produkte liefert.', ['US-24']],
    ['A-58', 'Bewertung des Zulieferers für zugekaufte Produkte, als einfacher Fragebogen. Gemeint sind ganze Produkte, keine Software-Bibliotheken.', []],
    ['A-59', 'Eine Antwort kann sich auf den Nachweis des Zulieferers stützen: erfüllt, weil der Zulieferer es nachgewiesen hat.', []],
    ['A-61', 'Der Stand der importierten und der unter eigener Marke verkauften Produkte ist gesondert einsehbar.', ['US-04', 'US-27', 'US-28']],
  ]],
  ['Meldungen', 'Priorität 3', 'Das Werkzeug bereitet Meldungen vor und überwacht die Fristen.', [
    ['A-75', 'Eine Meldung zu einem Produkt vorbereiten: von Hand oder aus einer erkannten Schwachstelle heraus.', []],
    ['A-77', 'Eingaben: Art (aktiv ausgenutzte Schwachstelle oder schwerer Sicherheitsvorfall), Kennung (etwa CVE), Zeitpunkt der Kenntnis. Daraus berechnet das Werkzeug die drei Fristen: Frühwarnung, Meldung, Abschlussbericht.', []],
    ['A-78', 'Je Frist ist sichtbar, ob sie eingereicht, fällig oder überfällig ist.', []],
    ['A-79', 'Der Inhalt der Meldung steht zum Übertragen bereit, mit Verweis auf die Meldeplattform.', []],
    ['A-80', 'Festhalten, was wann eingereicht wurde.', []],
  ]],
  ['Schwachstellen und SBOM', 'Zusatz', 'Bekannte Schwachstellen je Produkt, ermittelt aus der Stückliste der Software.', [
    ['A-63', 'Bekannte Schwachstellen je Produkt anzeigen. Dieser Teil ist freiwillig nutzbar.', ['US-39']],
    ['A-65', 'Je Produkt eine SBOM hinterlegen: als Datei (CycloneDX, SPDX) oder über die Anbindung an ein vorhandenes Werkzeug.', ['US-11']],
    ['A-66', 'Aus einer hochgeladenen SBOM ermittelt das Werkzeug die bekannten Schwachstellen. Das funktioniert ohne eigene Automatisierung beim Unternehmen.', []],
    ['A-69', 'Täglicher Abgleich der SBOM mit öffentlichen Quellen. Das Werkzeug erkennt, wenn eine Schwachstelle als aktiv ausgenutzt gilt und damit meldepflichtig sein kann.', ['US-12']],
    ['A-70', 'In diesem Fall werden die Verantwortlichen des Produkts benachrichtigt, mit der Wahl: Meldung vorbereiten oder Betroffenheit prüfen.', []],
    ['A-72', 'Sichtbar, welche Sicherheitsprüfungen (Scans) bei welchem Produkt laufen.', ['US-09']],
    ['A-73', 'Verzeichnis der eingesetzten Open-Source-Komponenten.', ['US-38']],
    ['A-74', 'Befunde aus Prüfwerkzeugen der Entwicklung einlesen (Analyse von Code und Abhängigkeiten).', []],
  ]],
  ['Rollen und Zugriff', 'Grundlage', 'Wer was sehen und ändern darf.', [
    ['A-90', 'Jeder Nutzer erhält eine Rolle (was er darf) und einen Geltungsbereich (für welche Produkte: eines, ausgewählte, eine Gruppe oder alle).', ['US-50']],
    ['A-91', 'Rollen mindestens: Produktverantwortlicher (trägt ein, hält aktuell), übergeordnete Rolle etwa für CISO oder Compliance Manager (sieht alles), Security Champion (pflegt den Maßnahmenkatalog), Nur-Lesen für Vertrieb und Service.', []],
    ['A-93', 'Rechte an Maßnahmen: Neue Maßnahmen legt der Security Champion an. Ob eine Maßnahme für ein Produkt gilt, setzt der Produktverantwortliche. Unternehmensweite Maßnahmen setzt nur der Compliance Manager.', []],
    ['A-94', 'Nutzer lassen sich zu Gruppen zusammenfassen, die gemeinsam Zugriff auf Produkte oder Produktgruppen erhalten.', []],
  ]],
  ['Mandanten und Plattform', 'Grundlage', 'Mehrere Kundenunternehmen in einer Installation und der Bereich des Betreibers.', [
    ['A-97', 'Mehrere Mandanten in einer Installation. Neue Mandanten lassen sich anlegen.', ['US-46']],
    ['A-99', 'Zwei getrennte Bereiche: die Einstellungen eines Mandanten und die Verwaltung durch den Betreiber.', []],
    ['A-100', 'Der Betreiber pflegt die gemeinsamen Inhalte zentral: Anforderungen, Klassen und Einträge, Maßnahmenkatalog.', []],
  ]],
];

const LATER = [
  ['A-20', 'Daten aus dem digitalen Produktpass übernehmen.', []],
  ['A-28', 'Anforderungen in einen Umsetzungsplan überführen.', ['US-08']],
  ['A-54', 'Geführter Fragenkatalog, der die größten Lücken zeigt.', ['US-29']],
  ['A-60', 'Fragebögen an Zulieferer: wer welchen bekommt, und ihre Auswertung.', ['US-05', 'US-30']],
  ['A-82', 'Benachrichtigungen per E-Mail oder Chat.', []],
  ['A-84', 'Konformitätserklärung aus den gepflegten Daten erzeugen.', []],
  ['A-85', 'Vorbereitung auf die externe Prüfung über einen Fragenkatalog.', []],
  ['A-87', 'CE-Unterlagen je Produkt ablegen und vorbefüllen.', ['US-25', 'US-26']],
  ['A-88', 'Risikobewertung je Produkt, mit Export.', ['US-14', 'US-32']],
  ['A-89', 'Threat Models: Hilfe beim Erstellen und Ablage.', ['US-10', 'US-37']],
  ['A-96', 'Anmeldung über das Firmenkonto (SSO). Rollen lassen sich an dessen Gruppen knüpfen.', ['US-48', 'US-51']],
  ['A-101', 'Daten und ganze Mandanten exportieren und importieren.', ['US-47', 'US-49']],
  ['A-102', 'Logo und Farben je Mandant.', ['US-52', 'US-53']],
];

const QUESTIONS = [
  ['Direkt einreichen', 'A-79', 'Gewünscht ist mittelfristig, Meldungen direkt aus dem Werkzeug einzureichen. Dagegen steht die Rahmenbedingung, dass das Werkzeug nichts selbst meldet. Die Meldeplattform hat zudem keine Schnittstelle.'],
  ['Verbindlichkeit je Klasse', 'A-41', 'Der CRA unterscheidet nach Klasse nur das Prüfverfahren, nicht die Anforderungen. Welche Maßnahmen in welcher Klasse Muss, Soll oder Optional sind, ist inhaltlich noch auszuarbeiten.'],
  ['Rolle Produktverantwortlicher', 'A-91', 'Gewünscht als Rolle mit Zugang. Zugleich gilt: Der Verantwortliche eines Produkts ist eine Person in den Stammdaten und braucht keinen Zugang. Wie beides zusammengeht, ist offen.'],
  ['Replizieren', 'A-08', 'Kopie eines eigenen Produkts oder Vorlage aus einem gemeinsamen Katalog?'],
  ['Stand je Produktverantwortlichem', 'A-49', 'Wer darf den Stand der anderen Verantwortlichen sehen?'],
  ['Bewertung von Maßnahmen', 'A-45', 'Status und Wirksamkeit als zwei Angaben oder als eine Skala?'],
  ['Hersteller, Lieferant, Dienstleister', 'A-56', 'Eine Art von Eintrag mit verschiedenen Rollen oder mehrere?'],
  ['Name der Produktgruppen', 'A-21', 'Der CRA nennt die Einträge in Anhang III „Produktkategorie“. Für die eigenen Gruppen eines Unternehmens braucht es einen anderen Namen.'],
];

// Aus der Sammlung in eine andere Anforderung aufgegangen
const MERGED = { 'A-03': 'A-02', 'A-07': 'A-02', 'A-14': 'A-13', 'A-16': 'A-15', 'A-17': 'A-15', 'A-18': 'A-13', 'A-26': 'A-24', 'A-32': 'A-30', 'A-42': 'A-41', 'A-43': 'A-35', 'A-62': 'A-11', 'A-64': 'A-63', 'A-67': 'A-66', 'A-68': 'A-66', 'A-71': 'A-69', 'A-76': 'A-75', 'A-92': 'A-91', 'A-95': 'A-90' };
// Nicht übernommen: Vorgaben zur Darstellung, Randthemen, oder als offene Frage geführt
const DROPPED = ['A-06', 'A-09', 'A-10', 'A-19', 'A-29', 'A-46', 'A-51', 'A-52', 'A-53', 'A-81', 'A-83', 'A-98', 'A-103', 'A-104'];

/* ---------- Gegenprobe ---------- */

const parse = (text) => {
  const out = [];
  let cur = null;
  for (const line of text.split('\n')) {
    const h = line.match(/^#{2,3} (.+)$/);
    if (h) { cur = { title: h[1].trim(), rows: [] }; out.push(cur); continue; }
    if (cur && line.startsWith('|')) {
      const cells = line.slice(1, line.lastIndexOf('|')).split('|').map((c) => c.trim());
      if (cells.every((c) => /^-+$/.test(c))) { cur.rows.pop(); continue; }
      cur.rows.push(cells);
    }
  }
  return out;
};
const sammlung = read('docs/context/anforderungen-sammlung.md');
const known = parse(sammlung).filter((s) => /^3\.\d+ /.test(s.title)).flatMap((s) => s.rows.map((r) => r[0]));
const stand = (sammlung.match(/\*\*Stand:\*\* (\d{4})-(\d{2})-(\d{2})/) || fail('Stand fehlt')).slice(1).reverse().join('.');
const main = THEMES.flatMap((t) => t[3]);
const all = [...main, ...LATER];
const ids = all.map((r) => r[0]);
const seen = [...ids, ...Object.keys(MERGED), ...DROPPED];
for (const id of known) if (seen.filter((x) => x === id).length !== 1) fail(`${id} aus der Sammlung ist nicht genau einmal eingeordnet`);
for (const id of seen) if (!known.includes(id)) fail(`${id} gibt es in der Sammlung nicht`);
for (const [from, to] of Object.entries(MERGED)) if (!ids.includes(to)) fail(`${from} zeigt auf ${to}, das hier fehlt`);
for (const [, id] of QUESTIONS) if (!ids.includes(id)) fail(`Offene Frage verweist auf ${id}, das hier fehlt`);

const storyRows = (parse(read('docs/context/user-stories.md')).find((s) => s.title === 'Die Stories') || fail('Stories fehlen')).rows;
const stories = storyRows.map(([id, , text]) => ({ id, text, reqs: all.filter((r) => r[2].includes(id)).map((r) => r[0]) }));
if (stories.length !== 53) fail('Erwartet 53 Stories, gefunden ' + stories.length);
for (const s of stories) if (!s.reqs.length) fail(`${s.id} ist keiner Anforderung zugeordnet`);
for (const r of all) for (const u of r[2]) if (!stories.some((s) => s.id === u)) fail(`${r[0]} nennt unbekannte ${u}`);

/* ---------- HTML ---------- */

const typo = (s) => s.replace(/„([^"„“]*)"/g, '„$1“');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(typo(s)).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const ref = (id) => `<a href="#${id.toLowerCase()}">${id}</a>`;
const table = (cls, head, rows) => `<table class="${cls}">${head ? `<thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.join('')}</tbody></table>`;
const reqRow = ([id, text, us]) => `<tr id="${id.toLowerCase()}"><td class="id">${id}</td><td>${inline(text)}</td><td class="src">${us.length ? us.map(ref).join(', ') : 'Abstimmung'}</td></tr>`;
const reqTable = (rows) => table('req', ['Nr.', 'Anforderung', 'Herkunft'], rows.map(reqRow));
const slug = (i) => `thema-${i + 1}`;

const SECTIONS = [
  ['zweck', 'Worum es geht'],
  ['cra', 'Der CRA in Kürze'],
  ['begriffe', 'Begriffe'],
  ['rahmen', 'Rahmenbedingungen'],
  ['anforderungen', 'Anforderungen'],
  ['spaeter', 'Zurückgestellt'],
  ['fragen', 'Offene Fragen'],
];
const h2 = (id) => { const i = SECTIONS.findIndex((s) => s[0] === id); return `<h2 id="${id}"><span class="no">${i + 1}</span>${SECTIONS[i][1]}</h2>`; };

const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CRA Assistant: Anforderungen an das Werkzeug</title>
<style>
${fs.readFileSync(path.join(here, 'styles.css'), 'utf8')}
</style>
</head>
<body>
<main class="doc">
<h1>CRA Assistant: Anforderungen an das Werkzeug</h1>
<p class="meta">Stand ${stand} · ${main.length} Anforderungen in ${THEMES.length} Themen · ${LATER.length} zurückgestellt · ${stories.length} User Stories im Anhang</p>
<ul class="toc">
  ${SECTIONS.map(([id, t], i) => `<li><a href="#${id}"><span class="no">${i + 1}</span>${t}</a></li>`).join('')}
  <li><a href="#stories"><span class="no">A</span>Anhang: User Stories</a></li>
</ul>

${h2('zweck')}
${table('kv', null, ABOUT.map(([k, v]) => `<tr><td class="k">${k}</td><td>${inline(v)}</td></tr>`))}

${h2('cra')}
<ul class="points">${CRA.map((p) => `<li>${inline(p)}</li>`).join('')}</ul>
${table('kv cls', ['Klasse', 'Was dazugehört', 'Wer prüft'], CLASSES.map(([a, b, c]) => `<tr><td class="k">${a}</td><td>${inline(b)}</td><td>${inline(c)}</td></tr>`))}
<p class="small">Kurzfassung zur Orientierung, keine Rechtsberatung.</p>

${h2('begriffe')}
${table('kv', null, TERMS.map(([k, v]) => `<tr><td class="k">${k}</td><td>${inline(v)}</td></tr>`))}

${h2('rahmen')}
<p>Gelten für alles, was das Werkzeug tut.</p>
${table('kv rules', ['Rahmenbedingung', 'Grund'], RULES.map(([a, b]) => `<tr><td class="k">${inline(a)}</td><td>${inline(b)}</td></tr>`))}

${h2('anforderungen')}
<p>Die Reihenfolge stammt aus der Abstimmung im Projektteam: zuerst die Produkte gegen die Anforderungen des CRA halten (Priorität 1), dann Zulieferer (2), dann Meldungen (3). Schwachstellen sind ein Zusatz. Rollen und Mandanten sind die Grundlage für alles andere.</p>
${table('themes', ['Thema', 'Priorität', 'Anforderungen'], THEMES.map(([t, p, , rows], i) => `<tr><td><a href="#${slug(i)}">${t}</a></td><td>${p.replace('Priorität ', '')}</td><td class="num">${rows.length}</td></tr>`))}
<p class="small">Die Nummern sind feste Kennungen. Lücken entstehen, wo Punkte zusammengelegt oder gestrichen wurden. Herkunft: Nummer der User Story im Anhang oder Abstimmung im Projektteam.</p>
${THEMES.map(([t, p, intro, rows], i) => `<h3 id="${slug(i)}"><span>${t}</span><span class="h3meta">${p}</span></h3>
<p class="intro">${inline(intro)}</p>
${reqTable(rows)}`).join('\n')}

${h2('spaeter')}
<p>Gewünscht, aber nicht für die erste Fassung.</p>
${reqTable(LATER)}

${h2('fragen')}
<p>Punkte, die vor der Umsetzung zu klären sind.</p>
${table('kv', null, QUESTIONS.map(([t, id, text]) => `<tr><td class="k">${t}<span class="at">${ref(id)}</span></td><td>${inline(text)}</td></tr>`))}

<h2 id="stories"><span class="no">A</span>Anhang: User Stories</h2>
<p>Die ${stories.length} ursprünglichen Stories im Wortlaut, mit der Anforderung, in der sie aufgehen.</p>
${table('req us', ['Nr.', 'Story', 'Anforderung'], stories.map((s) => `<tr id="${s.id.toLowerCase()}"><td class="id">${s.id}</td><td>${inline(s.text)}</td><td class="src">${s.reqs.map(ref).join(', ')}</td></tr>`))}
</main>
</body>
</html>
`;

const out = path.join(here, 'cra-assistant-anforderungen.html');
fs.writeFileSync(out, html);
console.log(`${path.relative(root, out)}: ${(html.length / 1024).toFixed(0)} KB`);
console.log(`${main.length} Anforderungen in ${THEMES.length} Themen, ${LATER.length} zurückgestellt, ${stories.length} Stories`);
console.log(`Aus der Sammlung (${known.length}): ${Object.keys(MERGED).length} zusammengelegt, ${DROPPED.length} nicht übernommen`);
