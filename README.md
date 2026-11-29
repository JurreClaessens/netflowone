# NetFlowOne, cloudcontroller voor alle merken

Prototype voor groepswerk 2 (Ontwikkeling app). Alle apparaten, cijfers, namen en het bedrijf "Demo Bedrijf" zijn verzonnen voorbeelddata. Er is geen echte koppeling met netwerkapparatuur.

## Openen
Online te bekijken via GitHub Pages, of lokaal: dubbelklik op `index.html`. Je hebt internet nodig, want Tailwind CSS (CDN) en de lettertypes (Google Fonts) worden online geladen. Een server is niet nodig.

## Pagina's
| Bestand | Inhoud |
| --- | --- |
| `index.html` | Dashboard met tellers, verkeer, apparaten per merk en meldingen |
| `apparaten.html` | Lijst voor alle merken met zoeken en filter. Klik op een naam voor het detailscherm |
| `netwerkkaart.html` | Plattegrond met kabels per locatie, en een logisch schema (Packet Tracer-stijl) |
| `meldingen.html` | Waarschuwingen van alle merken |
| `firmware.html` | Firmwarestatus en bijwerken |
| `apparaat-toevoegen.html` | Formulier. Het nieuwe apparaat verschijnt in alle lijsten |
| `werking.html` | Uitleg hoe de app met elk merk praat, en het toekomstperspectief |

## Mappen
- `css/style.css`: eigen stijlen naast Tailwind
- `js/data.js`: alle voorbeelddata (apparaten, meldingen, plattegronden, netwerkschema). Pas hier gegevens aan
- `js/art.js`: de tekeningen van router, switch, access point, firewall en cloud
- `js/shared.js`: detailscherm, meldingen onderaan, live cijfers en zoekbalk
- `js/tailwind-config.js`: kleuren en lettertypes
- `js/<pagina>.js`: code per pagina
- `images/`: logo, tekeningen van de toestellen, plattegronden en het logische schema, telkens als `.svg` en `.png` (handig voor de PowerPoint)

## Aanpassen
- Toestellen of locaties wijzigen: `js/data.js` (`devices`, `plans`, `nodes`, `edges`).
- Toegevoegde apparaten en firmware-updates worden in je browser bewaard (localStorage). Wissen kan met de ontwikkelaarstools van je browser, of door de site-gegevens te verwijderen.
