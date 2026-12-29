/* Home Assistant card for hnl-earth-live, by hnldesign / Klaas Leussink
   https://github.com/c-kick/hnl-earth-live
   Shows the globe centred on the home location of Home Assistant, or on an entity with coordinates. */
const BASE = new URL('.', import.meta.url).href;
const FULL_FROM = 700; // from this width, "auto" shows the controls

const num = v => (v === null || v === undefined || v === '' || !isFinite(v) ? null : Number(v));

class HnlEarthCard extends HTMLElement {
  static getStubConfig() { return {}; }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', selector: { entity: { filter: [{ domain: ['zone', 'person', 'device_tracker'] }] } } },
        { type: 'grid', name: '', schema: [
          { name: 'latitude', selector: { number: { min: -90, max: 90, step: 'any', mode: 'box' } } },
          { name: 'longitude', selector: { number: { min: -180, max: 180, step: 'any', mode: 'box' } } },
        ] },
        { name: 'view', selector: { select: { mode: 'dropdown', options: [
          { value: 'auto', label: 'Automatic' }, { value: 'full', label: 'With controls' }, { value: 'globe', label: 'Globe only' }] } } },
        { type: 'grid', name: '', schema: [
          { name: 'moonlight', selector: { number: { min: 0, max: 100, step: 5, mode: 'box' } } },
          { name: 'night', selector: { number: { min: 0, max: 100, step: 5, mode: 'box' } } },
        ] },
        { name: 'idle', selector: { number: { min: 0, max: 3600, step: 1, mode: 'box', unit_of_measurement: 's' } } },
        { name: 'language', selector: { select: { mode: 'dropdown', options: [{ value: 'nl', label: 'Nederlands' }, { value: 'en', label: 'English' }] } } },
      ],
      computeLabel: s => ({ entity: 'Centre on entity', latitude: 'Latitude', longitude: 'Longitude', view: 'Layout', moonlight: 'Moonlight', night: 'Land at night', idle: 'Start Trip after', language: 'Language' })[s.name],
      computeHelper: s => ({ entity: 'Leave empty to use the home location of Home Assistant', latitude: 'Overrides the entity, together with longitude', idle: 'Seconds without touch; 0 is never. Empty: 30 with controls, never for globe only' })[s.name],
    };
  }

  setConfig(config) {
    if ((num(config.latitude) === null) !== (num(config.longitude) === null)) throw new Error('Set both latitude and longitude, or neither');
    if (config.view && !['auto', 'full', 'globe'].includes(config.view)) throw new Error('view must be auto, full or globe');
    this._config = config;
    this._update();
  }

  set hass(hass) { this._hass = hass; this._update(); }
  set layout(layout) { this._layout = layout; this._update(); }
  connectedCallback() { this._update(); }

  getCardSize() { return 8; }
  getGridOptions() { return { columns: 'full', rows: 8, min_columns: 4, min_rows: 3 }; }

  _location() {
    const c = this._config, h = this._hass, at = (la, lo) => (num(la) === null || num(lo) === null ? null : [num(la), num(lo)]);
    const e = c.entity && h?.states?.[c.entity]?.attributes;
    return at(c.latitude, c.longitude) || (e && at(e.latitude, e.longitude)) || at(h?.config?.latitude, h?.config?.longitude);
  }

  _update() {
    if (!this._config || !this._hass || !this.isConnected) return;
    if (!this._frame) {
      this.innerHTML = `<ha-card style="overflow:hidden;height:100%;background:#000"><div style="position:relative;width:100%;height:100%">
        <iframe title="Earth" allow="fullscreen" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div></ha-card>`;
      this._frame = this.querySelector('iframe');
    }
    const box = this._frame.parentElement, fills = this._layout === 'panel' || this._layout === 'grid';
    this.style.cssText = fills ? 'display:block;height:100%' : 'display:block';
    box.style.height = fills ? '100%' : 'auto';
    box.style.aspectRatio = fills ? '' : String(this._config.aspect_ratio || '1').replace(':', ' / ');

    const width = this.offsetWidth;
    if (!width) { requestAnimationFrame(() => this._update()); return; } // not laid out yet
    const c = this._config, q = new URLSearchParams();
    if (c.view === 'globe' || (c.view !== 'full' && width < FULL_FROM)) q.set('globe', '');
    for (const k of ['moonlight', 'night', 'idle']) if (num(c[k]) !== null) q.set(k, c[k]);
    if (c.language) q.set('lang', c.language);
    // The location goes after the #: browsers don't send that to the server. One decimal is about 10 km,
    // so a moving person or tracker doesn't make the globe twitch. Changing only this part doesn't reload.
    const at = this._location(), url = BASE + (q.size ? '?' + q : '') + (at ? `#lat=${at[0].toFixed(1)}&lon=${at[1].toFixed(1)}` : '');
    if (url !== this._url) { this._url = url; this._frame.src = url; }
  }
}

if (!customElements.get('hnl-earth-card')) customElements.define('hnl-earth-card', HnlEarthCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'hnl-earth-card')) window.customCards.push({
  type: 'hnl-earth-card', name: 'Earth right now', preview: false,
  description: 'Live globe with real sunlight, clouds and Moon, centred on your home',
  documentationURL: 'https://github.com/c-kick/hnl-earth-live',
});
