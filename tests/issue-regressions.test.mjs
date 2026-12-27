// Share the lightweight custom-element harness and existing regression suite.
await import("./config-behavior.test.mjs");
const Card = customElements.get("radarwise-card");
const Editor = customElements.get("radarwise-card-editor");
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const card = (config = {}) => {
  const instance = new Card();
  instance._config = instance._normalizeConfig({ entity: "weather.home", ...config });
  instance._render = () => {};
  return instance;
};

// #33: convert values, not just labels; per-period units override entity units.
for (const [config, attrs, item, expected] of [
  [{ units: "imperial" }, { precipitation_unit: "mm" }, { precipitation: 25.4 }, "1in"],
  [{ units: "metric" }, { precipitation_unit: "in" }, { precipitation: 1 }, "25.4mm"],
  [{ units: "metric", precipitation_unit: "in" }, { precipitation_unit: "mm" }, { precipitation: 1.1 }, "0.04in"],
  [{ units: "imperial", precipitation_unit: "mm" }, { precipitation_unit: "in" }, { precipitation: 1 }, "25.4mm"],
  [{ units: "auto" }, { precipitation_unit: "mm" }, { precipitation: 2 }, "2mm"],
  [{ precipitation_unit: "in" }, { precipitation_unit: "in" }, { precipitation: 25.4, precipitation_unit: "mm", precipitation_probability: 80 }, "80% / 1in"],
  [{ precipitation_unit: "mm" }, { precipitation_unit: "cm" }, { precipitation: 2 }, "20mm"],
  [{ precipitation_unit: "in" }, { precipitation_unit: "unknown" }, { precipitation: 2 }, "2unknown"],
  [{ precipitation_unit: "in" }, { precipitation_unit: "toString" }, { precipitation: 2 }, "2toString"],
  [{ units: "imperial" }, { precipitation_unit: "mm" }, { precipitation: 0 }, "0in"],
  [{ units: "imperial" }, { precipitation_unit: "mm" }, { precipitation_probability: 0 }, "0%"],
  [{ units: "imperial" }, { precipitation_unit: "mm" }, { precipitation: null, precipitation_probability: null }, ""],
  [{ units: "imperial" }, { precipitation_unit: "mm" }, {}, ""]
]) {
  const c = card(config);
  assert(c._formatPrecip(item, c._unitContext(attrs)) === expected, `precipitation: expected ${expected}`);
}
const mixed = card({ units: "metric", precipitation_unit: "in" });
assert(mixed._displayTemp(68, mixed._unitContext({ temperature_unit: "°F" })) === "20°C", "rain units must not affect temperature");

// #39: independent BOM entities and differing source units.
const calls = [];
const split = card({ hourly_entity: "weather.hourly", daily_entity: "weather.daily" });
const dailyPeriod = { datetime: "2026-10-31T12:00:00Z", temperature: 20, templow: 10, precipitation: 25.4 };
split._hass = {
  states: {
    "weather.home": { attributes: { temperature_unit: "°F", precipitation_unit: "in", supported_features: 0 } },
    "weather.hourly": { attributes: { temperature_unit: "°F", precipitation_unit: "in", supported_features: 2 } },
    "weather.daily": { attributes: { temperature_unit: "°C", precipitation_unit: "mm", supported_features: 1 } }
  },
  connection: { sendMessagePromise: async (message) => {
    calls.push(message);
    const id = message.target.entity_id;
    return { response: { [id]: { forecast: id === "weather.daily" ? [dailyPeriod] : [{ temperature: 70, precipitation: 1 }] } } };
  } }
};
await split._loadForecasts("weather.home");
assert(calls.map((m) => `${m.target.entity_id}:${m.service_data.type}`).join() === "weather.hourly:hourly,weather.daily:daily", "request only supported types from each selected entity");
assert(split._forecasts.daily[0].temperature === 68 && split._forecasts.daily[0].templow === 50, "convert separate daily entity temperatures to the main source units");
assert(split._forecasts.hourly[0].temperature === 70, "hourly source units stay independent");
assert(split._formatPrecip(split._forecasts.daily[0], split._unitContext(split._hass.states['weather.home'].attributes)) === "1in", "retain separate forecast precipitation units");
assert(dailyPeriod.temperature === 20 && dailyPeriod.precipitation_unit === undefined, "do not mutate HA responses");
for (const mode of ["auto", "daily", "twice_daily"]) {
  assert(card({ forecast_mode: mode })._mainForecastPeriods([{ temperature: 70 }], [], []).length === 0, "hourly periods must not masquerade as daily cards");
}
assert(split._extractForecast({ response: { "weather.other": { forecast: [dailyPeriod] } } }, "weather.daily").length === 0, "do not consume another entity's response");

// Keep the supported NWS twice-daily fallback and older single-entity configs.
const nws = card({ forecast_mode: "daily" });
const nwsCalls = [];
nws._hass = { states: { "weather.home": { attributes: { supported_features: 6 } } }, connection: { sendMessagePromise: async (m) => {
  nwsCalls.push(m);
  return { forecast: [{ datetime: "2026-10-31T12:00:00Z", temperature: 70, is_daytime: true }] };
} } };
await nws._loadForecasts("weather.home");
assert(nwsCalls.map((m) => m.service_data.type).join() === "hourly,twice_daily", "preserve single-entity NWS fallback");

// A failed source cannot replace the other source; responses from old config lose.
split._hass.connection.sendMessagePromise = async (m) => {
  if (m.service_data.type === "hourly") throw new Error("source unavailable");
  return { forecast: [dailyPeriod] };
};
await split._loadForecasts("weather.home");
assert(split._forecasts.hourly.length === 0 && split._forecasts.daily.length === 1, "partial failure preserves the successful type only");
const stale = card();
const pending = [];
stale._hass = { states: { "weather.home": { attributes: { supported_features: 1 } } }, connection: { sendMessagePromise: () => new Promise((resolve) => pending.push(resolve)) } };
const first = stale._loadForecasts("weather.home");
const second = stale._loadForecasts("weather.home");
pending[1]({ forecast: [{ temperature: 80 }] });
await second;
pending[0]({ forecast: [{ temperature: 40 }] });
await first;
assert(stale._forecasts.daily[0].temperature === 80, "late old requests cannot overwrite newer results");
const third = stale._loadForecasts("weather.home");
stale._config.daily_entity = "weather.changed";
pending[2]({ forecast: [{ temperature: 10 }] });
await third;
assert(stale._forecasts.daily[0].temperature === 80, "changed source invalidates in-flight response");
stale.setConfig({ entity: "weather.home", daily_entity: "weather.new", forecast_mode: "daily" });
assert(stale._forecasts.daily.length === 0 && pending.length > 3, "setConfig clears old data and starts new requests immediately");

// Environmental data follows the current location and opt-in, even if fetches
// finish out of order. Both services are stubbed before the first refresh.
{
  const env = card({ environment_source: "open_meteo" });
  const requests = [];
  env._fetchOpenMeteoAirQuality = (lat, lon) => new Promise((resolve) => {
    requests.push({ lat, lon, finish: (aqi) => resolve({ current: { us_aqi: aqi } }) });
  });
  env._fetchOpenMeteoUv = async () => ({ current: { uv_index: 5 } });
  env._refreshEnvironmentIfStale();
  env._hass = { config: { latitude: 0 } };
  env._refreshEnvironmentIfStale();
  assert(!requests.length, "wait for both coordinates instead of requesting a placeholder location");
  env._hass.config.longitude = 0;
  const earlier = env._refreshEnvironmentIfStale();
  env._refreshEnvironmentIfStale();
  assert(requests.length === 1 && requests[0].lat === 0 && requests[0].lon === 0, "explicit zero coordinates work and repeated updates share a refresh");
  const latest = env._refreshEnvironmentIfStale(true);
  requests[1].finish(33);
  await latest;
  requests[0].finish(98);
  await earlier;
  assert(env._environmentData?.aqi?.value === 33, "a late same-location reply cannot replace newer air quality");

  env._hass.config.latitude = 44;
  const moved = env._refreshEnvironmentIfStale();
  assert(!env._environmentData, "clear the previous location while a new one loads");
  env.setConfig({ entity: "weather.home", environment_source: "sensors" });
  requests[2].finish(88);
  await moved;
  assert(!env._environmentData && !Number.isFinite(env._currentUv()), "switching back to sensors invalidates pending API data");
}

// #35: defaults, numeric bounds, and editor serialization.
for (const [value, expected] of [[undefined, 1], ["0.8", 0.8], [0.2, 0.7], [2, 1.5], [Infinity, 1], ["invalid", 1], ["", 1]]) {
  assert(card({ font_scale: value })._config.font_scale === expected, `font scale normalization: ${value}`);
}
const editor = new Editor();
editor.setConfig({ entity: "weather.home", panel_order: ["clock", "weather", "radar"] });
editor._setValue("font_scale", "0.85");
assert(editor.lastEvent.detail.config.font_scale === 0.85, "editor emits numeric font scale");
for (const key of ["hourly_entity", "daily_entity", "precipitation_unit", "font_scale", "forecast_layout"]) {
  assert(editor.shadowRoot.innerHTML.includes(`id="${key}"`), `editor exposes ${key}`);
}

// #34: keyboard/click fallback reorders and saves, respects boundaries.
editor._movePanel("weather", -1);
assert(editor.lastEvent.detail.config.panel_order.join() === "weather,clock,radar", "up button emits config-changed");
editor._movePanel("weather", -1);
assert(editor._config.panel_order.join() === "weather,clock,radar", "cannot move before beginning");
editor._movePanel("weather", 1);
assert(editor._config.panel_order.join() === "clock,weather,radar", "down button restores order");
editor._movePanel("radar", 1);
assert(editor._config.panel_order.join() === "clock,weather,radar", "cannot move after end");
assert(editor.shadowRoot.innerHTML.includes('aria-label="Move Current Weather up"'), "accessible action labels");

// #36 (partial): local-date pairing, incomplete periods, and default compatibility.
const paired = card({ forecast_layout: "paired", time_zone_mode: "custom", time_zone: "America/Los_Angeles", forecast_count: 2 });
const periods = [
  { datetime: "2026-10-31T01:00:00Z", is_daytime: false, temperature: 50 },
  { datetime: "2026-10-31T17:00:00Z", is_daytime: true, temperature: 70 },
  { datetime: "2026-11-01T01:00:00Z", is_daytime: false, temperature: 52 },
  { datetime: "2026-11-01T17:00:00Z", is_daytime: true, temperature: 71 }
];
const days = paired._pairedForecastDays(periods);
assert(days.length === 2 && !days[0].day && days[0].night.temperature === 50, "leading night retains blank day slot in card timezone");
assert(days[1].day.temperature === 70 && days[1].night.temperature === 52, "same local date day and night share a column");
assert(paired._renderDaily(periods, paired._unitContext({})).includes('class="fc-empty"'), "missing periods reserve their row");
paired._config.forecast_count = 3;
assert(paired._pairedForecastDays(periods)[2].night === undefined, "trailing day retains its empty night slot");
assert(!card()._pairedForecast(periods), "existing sequential layout is unchanged by default");
assert(!paired._pairedForecast([{ datetime: "2026-10-31", temperature: 70 }]), "native daily forecast remains a single row");


// #41. Decimal rounding is opt-in and must survive a trip through the editor.
const precision = card({ custom_sensors: [
  { entity: "sensor.ozone", decimals: 3 },
  { entity: "sensor.temp", decimals: "0" },
  { entity: "sensor.other", decimals: 7 }
] });
const ozone = { state: "0.017", attributes: { unit_of_measurement: "ppm" } };
precision._hass = { states: { "sensor.ozone": ozone } };
assert(precision._renderCustomSensors().includes("0.017 ppm"), "custom sensor can keep three decimals");
assert(precision._customSensorValue(ozone) === "0 ppm", "automatic rounding remains unchanged");
assert(precision._customSensorValue(ozone, "ppb", 4) === "0.0170 ppb", "unit override and trailing zero");
assert(precision._customSensorValue({ state: "unavailable" }, "", 5) === "--", "unavailable is not zero");
assert(precision._customSensorValue({ state: "open" }, "", 5) === "Open", "text states are unaffected");
assert(precision._config.custom_sensors[1].decimals === 0, "zero decimal places are supported");
assert(!("decimals" in precision._config.custom_sensors[2]), "out of range decimals select automatic");
editor._setCustomSensorValue(0, "entity", "sensor.ozone");
editor._setCustomSensorValue(0, "decimals", "3");
editor._setCustomSensorValue(0, "unit", "ppm");
assert(editor.lastEvent.detail.config.custom_sensors[0].decimals === 3, "editing a label retains decimals");
editor._setCustomSensorValue(0, "decimals", "");
assert(!("decimals" in editor.lastEvent.detail.config.custom_sensors[0]), "automatic omits the setting");

// #42. At midnight the old forecast expires locally even when the weather service
// continues returning yesterday for a few hours. Use a date with a DST transition.
const east = card({ time_zone_mode: "custom", time_zone: "America/New_York" });
const before = new Date("2026-11-01T03:59:59Z");
const after = new Date("2026-11-01T04:00:00Z");
const yesterday = { datetime: "2026-11-01T02:00:00Z", is_daytime: false };
const today = { datetime: "2026-11-01T12:00:00Z", is_daytime: true };
const tomorrow = { datetime: "2026-11-02", temperature: 60 };
const data = [yesterday, today, tomorrow];
assert(east._upcomingForecasts(data, east._forecastDateKey(before)).length === 3, "evening is retained before midnight");
assert(east._upcomingForecasts(data, east._forecastDateKey(after))[0] === today, "first local day advances at midnight");
assert(east._forecastDateKey(tomorrow.datetime) === "2026-11-02" && east._dayName(tomorrow.datetime) === "Mon", "date-only labels retain calendar day");
assert(east._upcomingForecasts(data, "2026-11-03").length === 0 && data.length === 3, "stale forecasts are hidden without mutating provider data");
east._forecastDay = east._forecastDateKey(before);
let refreshes = 0;
east._refreshForecasts = () => { refreshes++; };
east._render = (now) => { east._forecastDay = east._forecastDateKey(now); };
east._updateClock(before);
east._updateClock(after);
east._updateClock(new Date("2026-11-01T06:01:00Z"));
assert(refreshes === 1, "one refresh at local midnight, including a repeated hour");

// #36. Custom section order is opt-in. Invalid lists must retain the existing layout.
const sections = ["current", "daily", "clock", "hourly", "details", "summary", "radar"];
assert(card()._config.section_order === null, "grouped layout by default");
assert(card({ section_order: sections.slice(1) })._config.section_order === null, "missing section falls back to groups");
assert(card({ section_order: [...sections.slice(1), "clock"] })._config.section_order === null, "duplicate section falls back to groups");
editor.setConfig({ entity: "weather.home", section_order: sections });
editor._movePanel("daily", -1);
assert(editor.lastEvent.detail.config.section_order[0] === "daily" && sections[0] === "current", "move changes new section order only");
assert(editor.lastEvent.detail.config.panel_order.join() === "clock,weather,radar", "original panel order retained");
// #43. connectedCallback and setConfig can both schedule initialization on first
// load. A second Leaflet map on the same holder would destroy the first one.
{
  const radar = card({ radar_provider: "rainviewer" });
  radar.isConnected = true;
  radar.shadowRoot.getElementById = (id) => id === "rmap" ? { isConnected: true } : null;
  let maps = 0, removed = 0, bindings = 0;
  const leaflet = window.L;
  const setTimeout = window.setTimeout, clearTimeout = window.clearTimeout;
  window.setTimeout = () => 1;
  window.clearTimeout = () => {};
  window.L = {
    map: () => {
      maps++;
      return { invalidateSize() {}, remove() { removed++; }, on() { bindings++; } };
    },
    circleMarker: () => ({ addTo() {} })
  };
  radar._loadLeaflet = async () => {};
  radar._loadRadarLoop = async () => {};
  radar._loadWarningOverlay = async () => {};
  radar._addBasemapLayer = () => {};
  try {
    await Promise.all([radar._initRadar("rainviewer"), radar._initRadar("rainviewer")]);
    assert(maps === 1 && bindings === 1 && !removed && radar._radarRefreshTimer, "concurrent radar startup creates one map and refresh timer");
    radar._teardownRadar();
    assert(!radar._radarRefreshTimer && removed === 1, "radar teardown clears timer and map");
    await radar._initRadar("noaa");
    assert(maps === 1, "obsolete provider callback is ignored");
  } finally {
    window.L = leaflet;
    window.setTimeout = setTimeout;
    window.clearTimeout = clearTimeout;
  }
}
// Check forecast completion through the same bundle and cached harness.
await import("./forecast-completion.test.mjs");
console.log("RadarWise issue regressions passed (#33, #34, #35, #36, #39, #41, #42, #43)");
