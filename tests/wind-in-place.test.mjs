import assert from "node:assert/strict";
await import("./config-behavior.test.mjs");
const Card = customElements.get("radarwise-card");
const card = new Card();
const config = {
  entity: "weather.home", wind_speed_entity: "sensor.fixture_wind_speed",
  wind_direction_entity: "sensor.fixture_wind_direction", radar_provider: "rainviewer",
  show_radar: true, show_environment: false, environment_source: "disabled",
};
const field = { textContent: "" };
const map = {};
let renders = 0;
let configTeardowns = 0;
card._teardownRadar = () => { configTeardowns++; card._radarMap = null; };
card._render = () => {
  renders++;
  const attrs = card._hass?.states?.["weather.home"]?.attributes || {};
  field.textContent = card._formatWind(attrs, card._unitContext(attrs));
};
const feed = (speed, direction, noise = 0) => ({
  states: {
    "weather.home": { state: "sunny", last_updated: "2026-12-27T01:00:00Z", attributes: { temperature: 71, temperature_unit: "°F" } },
    "sensor.fixture_wind_speed": { state: String(speed), attributes: { device_class: "wind_speed", unit_of_measurement: "km/h" } },
    "sensor.fixture_wind_direction": { state: String(direction), attributes: { unit_of_measurement: "°" } },
    "sensor.noise": { state: String(noise), attributes: {} },
  },
  locale: { language: "en" },
});
card.setConfig(config);
card.shadowRoot.querySelector = selector => selector === "[data-wind-value]" ? field : null;
card.hass = feed(12, 90);
card._radarMap = map;
const initialRenders = renders;
card.hass = feed(12, 90, 1);
assert.equal(renders, initialRenders, "unrelated update must not redraw");
card.hass = feed(19, 90, 1);
assert.equal(renders, initialRenders, "configured speed must update in place");
assert.equal(field.textContent, "E 19 km/h");
card.hass = feed(19, 180, 1);
assert.equal(renders, initialRenders, "configured direction must update in place");
assert.equal(field.textContent, "S 19 km/h");
assert.equal(card._radarMap, map);
const beforeConfig = configTeardowns;
card.setConfig({ ...config, latitude: 33.85, longitude: -78.67 });
assert.equal(configTeardowns, beforeConfig + 1, "location change must still reset radar");
assert.equal(renders, initialRenders + 1, "configuration must still render immediately");
const newMap = {};
card._radarMap = newMap;
card.hass = feed(25, 180, 1);
assert.equal(renders, initialRenders + 1, "first wind change after configuration must not redraw again");
assert.equal(field.textContent, "S 25 km/h");
assert.equal(card._radarMap, newMap);
console.log("RadarWise configured wind preserves radar and updates immediately after configuration");
