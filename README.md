# Earth right now

The Earth as it is lit at this moment, with live clouds, as an interactive globe in the browser. It is a static web page made with three.js: open it, embed it in your own site or dashboard, or host a copy yourself. No account, key or server needed.

**[Open the globe](https://c-kick.github.io/hnl-earth-live/)**

[![The globe centred on Europe with day, night, clouds and city lights, a sidebar with controls, and the Moon at the top right](docs/overview.jpg)](https://c-kick.github.io/hnl-earth-live/)

| | |
|---|---|
| ![City lights of the US East Coast at night, with dawn on the horizon](docs/trip-us-east-coast.jpg)<br>Trip: the US East Coast before dawn | ![The Mediterranean by day, with clouds and their shadows](docs/trip-mediterranean.jpg)<br>Trip: the Mediterranean by day |
| ![The sun rising over the dark Earth behind a thin blue and orange atmosphere](docs/trip-sunrise.jpg)<br>Trip: sunrise from orbit | ![Earth and the Moon side by side, with the sun's path as a dashed line](docs/moon.jpg)<br>Earth and Moon together, to scale |

- [What it shows](#what-it-shows)
- [Use it](#use-it)
- [URL options](#url-options)
- [Home Assistant card](#home-assistant-card)
- [Host your own copy](#host-your-own-copy)
- [Data and privacy](#data-and-privacy)
- [Licence and credits](#licence-and-credits)

## What it shows

- **Sun:** computed in the browser every second.
- **Clouds:** EUMETSAT's global infrared mosaic, one scan every 3 hours, fetched by the browser.
- **Moon:** real position, phase and distance, computed in the browser (within about 0.3°). On large screens it is shown at the top right as seen from Earth, north up. Tapping it opens a view of Earth and Moon together, with true sizes and distance.
- **Atmosphere:** single scattering (Rayleigh, Mie, ozone) with the real optical depth, drawn 2.6 times thicker than it really is, so that it can be seen.
- **Cloud shadows:** cast away from the sun onto land, sea, haze and lower cloud. The cloud height is exaggerated 4 to 5 times, as true shadows would be a pixel or two wide.
- **Sun's path:** dashed line along the latitude where the sun passes straight overhead today, with a marker at its current position. Can be switched off.
- **Moonlight:** lights the night side from the Moon's true direction, scaled by its phase, so there is none where the Moon is down or near new moon. Much brighter than in reality. Has a slider.
- **Land at night:** a slider that lifts the dark side so that coastlines stand out. Not physical; 0 is the realistic look.
- **Trip:** slow flights at low altitude with a tilted horizon, like the space screensavers on an Apple TV. The first one passes over your start location, then a sunrise, then about twenty regions in random order, all with the current light and clouds. Some places are only visited by day. The arrows at the bottom, or the arrow keys, go to the next or previous flight. Tap anywhere else or press Esc to stop. Starts by itself after 30 seconds without input; `?idle` changes that.
- **City lights:** sharp under clear sky, a dimmer blurred glow under cloud. The lights are a static map; only the cloud over them is live.
- **Loading:** a small texture set first, then sharper ones in the background.

## Use it

**As a page:** open <https://c-kick.github.io/hnl-earth-live/>. Drag to rotate, scroll or pinch to zoom.

**Embedded**, for example centred on Paris and without controls:

```html
<iframe src="https://c-kick.github.io/hnl-earth-live/?globe#lat=48.9&lon=2.4"
  title="Earth right now" style="width:100%;aspect-ratio:1;border:0"></iframe>
```

<img src="docs/globe-only.jpg" width="380" alt="The globe-only layout: just the Earth and the credits, here at the line between day and night">

This works in anything that can show a web page: a website, a dashboard, a kiosk or a digital sign. If you sandbox the iframe, allow at least `allow-scripts allow-same-origin`. It needs a browser with WebGL2.

## URL options

| Option | |
|---|---|
| `#lat=48.9&lon=2.4` | Start location in decimal degrees, south and west negative. Default: the Netherlands |
| `?globe` | Only the globe and the credits, without controls and readouts. For small spaces |
| `?trip` | Start in Trip mode, for example for a wall display |
| `?idle=30` | Seconds without input before a trip starts by itself, at least 5; 0 is never. Default: 30, or never with `?globe` and for visitors whose system asks for reduced motion |
| `?lang=en` | `en` or `nl`. Default: the browser's language |
| `?moonlight=40` | Moonlight on the night side, 0 to 100 |
| `?night=10` | Extra light on land at night, 0 to 100. With 0 for both, the night is realistically dark |

Combine them with the `?` options first: `?globe&lang=en&night=20#lat=48.9&lon=2.4`.

- The location goes after the `#` because browsers don't send that part to the server. `?lat=48.9&lon=2.4` works too, but is sent.
- Without these options the page remembers the visitor's own language, sliders, sun's path switch and whether Layers is folded open, per device. An option in the URL always wins at loading.
- Changing only the part after the `#` moves the globe without reloading the page.

## Home Assistant card

Optional. The page also works in Home Assistant's own Webpage card, but that can't fill in your location. This small card can: it centres the globe on the home location stored in Home Assistant.

### Install

1. Go to **Settings > Dashboards > ⋮ > Resources** and add:
   - URL: `https://c-kick.github.io/hnl-earth-live/card.js`
   - Type: **JavaScript module**
2. Reload the page and add the card **Earth right now**, or use YAML:

```yaml
type: custom:hnl-earth-card
```

### Options

All optional, and also available in the visual editor.

| Option | Default | |
|---|---|---|
| `entity` | | Centre on a zone, person or device tracker with coordinates instead |
| `latitude`, `longitude` | | Centre on a fixed place; goes before `entity` |
| `view` | `auto` | `full` (with controls), `globe` (globe only) or `auto`: controls from 700 px wide |
| `moonlight`, `night` | | Slider values, 0 to 100 |
| `idle` | `30` | Seconds without input before a trip starts, 0 is never. In the globe-only layout the default is never |
| `language` | | `nl` or `en` |
| `aspect_ratio` | `1` | For example `16:9`; ignored in Panel and Sections views, where the card fills its space |

The card uses the first location it finds: `latitude` and `longitude`, then `entity`, then the home location. It rounds to 0.1 degree and passes it after the `#`, so your location isn't sent to the server.

### Without the card

```yaml
type: iframe
url: https://c-kick.github.io/hnl-earth-live/?globe#lat=52.2&lon=5.3
aspect_ratio: "1"
```

Leave out `?globe` where there is plenty of room, such as a Panel view.

## Host your own copy

Everything the page needs is in `site/`. Put that folder on any web server, there is no build step.

With GitHub Pages: fork the repository and set **Settings > Pages > Source** to **GitHub Actions**. Every push to `main` then deploys `site/`, using `.github/workflows/pages.yml`. If you use the Home Assistant card, point the resource at `card.js` in your own copy; it opens the globe next to it.

- **Default location:** the last line of `readHome` in `site/index.html`.
- **Texts and languages:** `TEXT` in `site/index.html`.
- **Automatic reload:** the workflow stamps the commit id into the page and into `version.json`. Open pages check that file every 5 minutes and when they become visible, and reload once the new version is being served. A page that was touched in the last minute waits. Other hosting works without this.

To try it locally (ES modules don't load from `file://`):

```sh
python3 -m http.server -d site 8000
```

## Data and privacy

The page has no tracking and no server of its own. The browser contacts:

- the host of the page, here GitHub Pages;
- `view.eumetsat.int` for the clouds. A new scan appears every 3 hours; the page keeps the latest one on the device and doesn't ask again before a newer one can exist. If EUMETSAT can't be reached, a bundled scan is shown with its age;
- `fonts.googleapis.com` and `fonts.gstatic.com` for the typeface. A system font is used if they are blocked.

## Licence and credits

The code is available under the [MIT licence](LICENSE): use it for anything, also commercially, as long as you keep the copyright notice.

The images are not covered by that licence and have their own terms. The page shows the credits they ask for at the bottom, so please leave those in place.

- Clouds: contains modified EUMETSAT data 2026. That goes for the live scans and for the bundled one in `site/t/cloud*.jpg` (26 December 2026, 09:00 UTC), which the screenshots in `docs/` also show. The [EUMETSAT data policy](https://www.eumetsat.int/media/45173) applies.
- Land: NASA Blue Marble Next Generation, December 2004.
- Moon: NASA CGI Moon Kit (LRO LROC and LOLA), brightness and elevation combined.
- City lights, relief and water mask: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0, through the three.js examples; resized and recombined.
- [three.js](https://threejs.org) r180, MIT; licence in `site/vendor/three/LICENSE`.

Made by Klaas Leussink / [hnldesign](https://github.com/c-kick).
