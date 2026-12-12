# Moderator-Homepage

Statische Website (HTML/CSS/JS, kein Build nötig) für GitHub Pages.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Hero, Über mich, Leistungen, Arbeitsweise, Kontakt |
| `impressum.html` | Impressum & Datenschutz (Vorlage) |
| `style.css` | Design (dunkel, goldene Akzente) |
| `script.js` | Mobile-Menü und Formularversand |

## 1. Platzhalter ersetzen

Suche in **allen Dateien** und ersetze:

| Platzhalter | Ersetzen durch |
|---|---|
| `Max Mustermann` / `MM` | deinen Namen / deine Initialen |
| `kontakt@deine-domain.de` | deine Mailadresse |
| `DEINE_FORM_ID` | deine Formspree-ID (Schritt 2) |
| Text „Hier ist Platz für deinen Werdegang …“ | deinen Werdegang |
| Adresse in `impressum.html` | deine ladungsfähige Anschrift |

Portraitfoto: Lege z. B. `bilder/portrait.jpg` an (Hochformat, ca. 4:5) und ersetze in `index.html`
den Block `<div class="hero-portrait hero-placeholder">…</div>` durch
`<img class="hero-portrait" src="bilder/portrait.jpg" alt="Portrait von …">`. Das Foto wird automatisch schwarz-weiß dargestellt.

Social-Media-Links: Im Footer von `index.html` (Liste `social`) weitere Einträge nach dem Muster des E-Mail-Icons ergänzen.

## 2. Kontaktformular mit Formspree einrichten

1. Auf <https://formspree.io> kostenlos registrieren (mit der Mailadresse, an die Anfragen gehen sollen).
2. **New Form** anlegen. Formspree zeigt einen Endpoint wie `https://formspree.io/f/abcdwxyz`.
3. Den Teil nach `/f/` (hier `abcdwxyz`) in `index.html` statt `DEINE_FORM_ID` eintragen.
4. Nach der Veröffentlichung einmal eine Testnachricht senden und die Bestätigungsmail von Formspree bestätigen.

Solange `DEINE_FORM_ID` noch drinsteht, zeigt das Formular einen Hinweis statt zu senden.

## 3. Auf GitHub Pages veröffentlichen (ohne Kommandozeile)

1. Auf <https://github.com> einloggen → oben rechts **+** → **New repository**.
2. Name: `DEINUSERNAME.github.io` (dann ist die Seite unter `https://DEINUSERNAME.github.io` erreichbar)
   oder ein beliebiger Name wie `moderator` (dann `https://DEINUSERNAME.github.io/moderator`).
   Sichtbarkeit **Public** (Pages ist für private Repos nur in bezahlten Plänen verfügbar).
3. Im neuen Repo: **Add file → Upload files** → alle Dateien aus diesem Ordner hineinziehen
   (`index.html`, `impressum.html`, `style.css`, `script.js`, ggf. Ordner `bilder`) → **Commit changes**.
4. **Settings → Pages** → unter *Build and deployment*: Source **Deploy from a branch**,
   Branch **main**, Ordner **/ (root)** → **Save**.
5. Nach 1–2 Minuten ist die Seite live; die Adresse steht oben auf der Pages-Einstellungsseite.

### Alternativ per Git

```powershell
git init
git add .
git commit -m "Moderator-Homepage"
git branch -M main
git remote add origin https://github.com/DEINUSERNAME/DEINUSERNAME.github.io.git
git push -u origin main
```

Danach Schritt 4 (Settings → Pages) wie oben.

## Automatisches Deployment

`.github/workflows/deploy.yml` veröffentlicht die Seite bei jedem Push auf `main` automatisch
(nur `*.html`, `*.css`, `*.js` und den Ordner `bilder/`). Voraussetzung: **Settings → Pages →
Build and deployment → Source: GitHub Actions**. Den Fortschritt siehst du im Tab **Actions**;
dort lässt sich ein Deployment auch manuell über **Run workflow** starten.

Nach Änderungen an `style.css` oder `script.js` die Versionsnummer in den Links
(`style.css?v=…`, `script.js?v=…`) in beiden HTML-Dateien erhöhen, damit Browser nicht die alte Datei aus dem Cache nehmen.

## Eigene Domain (optional)

Unter **Settings → Pages → Custom domain** eine eigene Domain eintragen und beim Domain-Anbieter
einen CNAME-Eintrag auf `DEINUSERNAME.github.io` setzen.

## Rechtliches

Für eine geschäftliche Website in Deutschland sind Impressum und Datenschutzerklärung Pflicht.
`impressum.html` ist nur eine Vorlage – bitte mit echten Angaben füllen und prüfen lassen.
Die Seite lädt bewusst keine externen Schriften oder Skripte.
