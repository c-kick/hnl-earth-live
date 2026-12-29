# Earth right now

A three.js globe showing the Earth as it is lit at this moment, with live cloud cover. It starts centred on the Netherlands, fitted to the window.

- **Sun:** computed in the browser every second.
- **Clouds:** EUMETSAT's global infrared mosaic, one scan every 3 hours, fetched by the browser.
- **Moon:** real position, phase and distance, computed in the browser (within about 0.3°). On large screens it is shown at the top right as seen from Earth, north up. Tapping it opens a view of Earth and Moon together, with true sizes and distance.
- **Atmosphere:** single scattering (Rayleigh, Mie, ozone) with the real optical depth, drawn 2.6 times thicker than it really is, so that it can be seen.
- **Cloud shadows:** cast away from the sun onto land, sea, haze and lower cloud. The cloud height is exaggerated 4 to 5 times, as true shadows would be a pixel or two wide.
- **Sun's path:** dashed line along the latitude where the sun passes straight overhead today, with a marker at its current position. Can be switched off, remembered per device.
- **Moonlight:** lights the night side from the Moon's true direction, scaled by its phase, so there is none where the Moon is down or near new moon. Much brighter than in reality. Slider, remembered per device; `?moonlight=0` to `?moonlight=100` in the URL always wins.
- **Land at night:** a slider that lifts the dark side so that coastlines stand out. Not physical; 0 is the realistic look. Remembered per device; `?night=0` to `?night=100` in the URL always wins.
- **City lights:** sharp under clear sky, a dimmer blurred glow under cloud. The lights are a static map; only the cloud over them is live.
- **Loading:** a small texture set first, then sharper ones in the background.

Live at <https://c-kick.github.io/hnl-earth-live/>.

## Home Assistant

```yaml
type: iframe
url: https://c-kick.github.io/hnl-earth-live/?card
aspect_ratio: "1"
```

`?card` hides the buttons and readouts and centres the globe. Leave it out for the full page. The credits stay visible, as the texture licence asks.

In a Panel view, where the page has the whole screen, use the full page and leave out `?card`:

```yaml
type: iframe
url: https://c-kick.github.io/hnl-earth-live/
```

## Language

Dutch and English. The page follows the browser's language; the button next to **Refresh clouds** switches and is remembered per device. `?lang=nl` or `?lang=en` in the URL always wins. The texts are in `TEXT` in `site/index.html`.

## Updating

Push to `main`; the workflow in `.github/workflows/pages.yml` deploys `site/` to GitHub Pages (**Settings > Pages > Source** must be **GitHub Actions**). It stamps the commit id into the page and into `version.json`. Open pages check that file every 5 minutes and when they become visible, and reload themselves once the new version is being served. A page that was touched in the last minute waits.

## Run locally

```sh
python3 -m http.server -d site 8000
```

ES modules don't load from `file://`. The version check is off in local copies.

## Changing the start view

In `site/index.html`, edit `home:()=>[52.2,5.3]` (latitude, longitude).

## What the browser contacts

- `view.eumetsat.int` for clouds. If it can't be reached, the bundled scan is shown with its age.
- `fonts.googleapis.com` and `fonts.gstatic.com` for the typeface. A system font is used if they are blocked.

## Credits

- Clouds: EUMETSAT. `site/t/cloud*.jpg` contain modified EUMETSAT imagery (scan of 26 December 2026, 09:00 UTC). See the [EUMETSAT data policy](https://www.eumetsat.int/media/45173).
- Land: NASA Blue Marble Next Generation, December 2004.
- Moon: NASA CGI Moon Kit (LRO LROC and LOLA), brightness and elevation combined.
- City lights, relief and water mask: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0, through the three.js examples; resized and recombined.
- [three.js](https://threejs.org) r180, MIT; licence in `site/vendor/three/LICENSE`.
