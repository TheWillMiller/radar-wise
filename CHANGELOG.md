# Changelog

## Unreleased

- Use the card width for custom stacking without triggering resize loops in WebKit. Keep the Essentials clock and weather panels side by side on wide cards. Let users scroll to lower readings on short cards.
- Wait for valid coordinates before loading Open-Meteo data. Ignore late replies after a newer refresh, location change or switch back to Home Assistant sensors.
- #43 — Update readings without rebuilding the map, controls or unchanged forecast animations. Refresh stationary radar and warning data every five minutes. Keep the selected frame while paused and prevent duplicate map initialization.
- #42 — Advance daily and twice-daily forecasts by the configured local calendar day. Keep date-only labels consistent across time zones.
- #41 — Add optional per-sensor decimal places (0–6) in YAML and the visual editor. Existing tiles keep automatic rounding.
- #36 — Add opt-in vertical `section_order` with drag and arrow controls for independent placement of the clock, summary, current conditions, hourly list, daily cards, detail tiles and radar. Retain the original grouped layout by default.
- Fit current-condition icons to narrow cards. Add browser and unit regressions for playback, midnight, independent section order and precision.

## 0.8.24

### Fixed

- Keep hourly and daily forecast data separate, including integrations that expose different weather entities. Refresh immediately when sources change and ignore obsolete responses.
- Convert rainfall amounts to the selected unit instead of retaining the provider's unit under an imperial/metric override.
- Include MYanello's missing-value fix from PR #37 (commit `6849452`): preserve real zeroes, omit absent precipitation, and retain the available half of an incomplete high/low range.
- Add a WebKit drag payload and selection protection to the panel editor, plus accessible up/down buttons for environments where dragging is unavailable.

### Added

- Optional `hourly_entity` and `daily_entity` selectors. Each defaults to the main weather entity, and each source's supported forecast types and units are respected.
- Independent `precipitation_unit: auto | mm | in` and `font_scale` from 0.7 to 1.5 in YAML and the visual editor.
- Opt-in `forecast_layout: paired` displays each local date's day above its night. The existing sequential arrangement remains the default. Independent weather subpanel ordering is still outstanding (#36).
- Automated unit and Chromium/WebKit browser regressions. Live BOM and macOS Companion verification remain pending.

## 0.8.23

### Added

- Added a localized current feels-like temperature beneath the main temperature when the Home Assistant weather entity exposes apparent temperature.

### Changed

- Replaced the broad NOAA time-image overlay with NOAA/NWS quality-controlled base reflectivity WMS tiles. The new US radar presentation uses the traditional precipitation palette and filters ground clutter and other non-precipitation echoes while preserving animated coverage for CONUS, Alaska, Hawaii, Guam, and the Caribbean.
- Added regression and live browser coverage for NOAA radar layer selection, tile loading, and apparent-temperature display.

## 0.8.22

### Fixed

- Prevented OpenStreetMap's blocked-tile message in Home Assistant by applying an origin-only referrer policy to basemap requests. This satisfies OpenStreetMap's usage policy without sending the dashboard path.
- Added regression and live browser coverage that reproduces Home Assistant's global `no-referrer` policy and verifies that Leaflet applies the corrected policy to tile images.

## 0.8.21

### Added

- Replaced the original flat weather symbols with a cohesive, hand-built inline SVG icon system featuring sculpted clouds, refined sun and moon lighting, true vector snowflakes, and dedicated artwork for heavy rain, thunderstorms, hail, wintry mix, fog, wind, and exceptional conditions.
- Added a light/dark icon gallery for visual regression review at full and compact forecast sizes.

### Changed

- Refined the optional weather motion with slow sun rotation, gentle cloud and moon movement, concise rain and snow motion, drifting fog, moving wind, and occasional lightning while continuing to honor `prefers-reduced-motion` and `show_animations: false`.

## 0.8.20

### Fixed

- Replaced CARTO's newly API-key-gated raster basemaps with OpenStreetMap's standard interactive tile endpoint, removing the repeated `API KEY REQUIRED` watermark without requiring user configuration.
- Preserved RadarWise's light, dark, and standard street-map choices with local visual treatments and visible OpenStreetMap attribution.
- Added regression and browser-smoke coverage for the basemap provider, attribution, style variants, and successful live tile loading.

## 0.8.19

### Added

- Added a neutral `theme_mode: dark` palette alongside the built-in light palette and Home Assistant theme matching.

### Fixed

- Forecast loading now respects Home Assistant weather `supported_features`, so explicit daily mode no longer probes unsupported twice-daily forecasts or fills the system log with avoidable service-call errors.
- Added regression coverage for capability-filtered forecast requests, explicit daily mode, theme normalization, and the visual editor theme selector.

## 0.8.18

### Changed

- Bundled Leaflet 1.9.4 into the HACS card asset so radar no longer loads JavaScript or CSS from `unpkg.com` at runtime.

### Fixed

- Google Pollen states such as `Very Low` no longer get misclassified as `Very High` when selecting the strongest pollen source.
- Google Pollen `index_value` attributes now use the provider's 0-5 Universal Pollen Index while generic numeric pollen sensors retain their existing concentration thresholds.

## 0.8.17

### Fixed

- Daily forecast mode now combines provider day/night periods into one card per local date when native daily forecasts are unavailable, including US National Weather Service entities.
- Synthesized daily cards use the daytime high, nighttime low, daytime condition, and greatest precipitation probability while preserving native daily forecasts unchanged.

## 0.8.16

### Fixed

- New cards now center radar on Home Assistant's configured home location instead of starting with the developer's example coordinates.
- Explicit per-card latitude and longitude settings continue to override the Home Assistant location.

## 0.8.15

### Added

- Added per-card browser, Home Assistant location, and custom IANA time-zone settings in YAML and the visual editor.
- Added timezone regression coverage for daylight-saving transitions, UTC date boundaries, Home Assistant server time, and invalid-zone fallback.

### Changed

- Applied the selected card time zone consistently to the main clock/date, forecast labels, sunrise/sunset, update timestamps, radar frame labels, and debug timestamps.
- Preserved browser-local time as the default for existing cards.

## 0.8.14

### Added

- Added a `forecast_mode` setting and visual-editor selector for automatic, daily, or twice-daily forecast cards.
- Added individual visual-editor and YAML switches for humidity, dew point, wind, sunrise, and sunset detail tiles.
- Added regression tests for forecast selection, provider fallbacks, configuration defaults, and detail-tile visibility.

### Changed

- Preserved existing dashboards with `forecast_mode: auto` and all built-in detail tiles visible by default.
- Updated the frontend workflow to run the configuration behavior regression suite.

## 0.8.13

### Changed

- Confirmed the repository and package metadata use the MIT License with no separate commercial-use restrictions.
- Removed the stale US-only HACS country restriction now that RadarWise supports Home Assistant weather entities and radar providers across multiple regions.
- Refreshed release metadata and documentation for HACS default-catalog submission.

## 0.8.12

### Changed

- Visible panel widths now rebalance when timeline/current weather/radar panels are hidden, so two-panel and focused layouts no longer fall back to awkward 50/50 sizing.
- Built-in detail tiles and custom sensor tiles now share one wrapping details grid, reducing gaps and extra card height.

### Fixed

- Fixed RainViewer radar zooms above level 7 by overzooming the native RainViewer radar tiles instead of requesting unsupported higher-zoom radar tiles.

## 0.8.11

### Added

- Added optional `wind_speed_entity` and `wind_direction_entity` overrides for local weather stations, with visual editor selectors.

### Fixed

- Fixed localized condition labels for compact Home Assistant condition IDs like `partlycloudy`.

## 0.8.10

### Added

- Added optional `card_height` and `card_max_height` settings, exposed in the visual editor, for dashboards that need a taller fixed panel in wide/tablet layouts.

### Changed

- Made Leaflet map attribution more compact and scrollable so long provider credits no longer dominate narrow radar panels.

### Fixed

- Fixed forecast-list auto-scroll giving up when the hourly list did not overflow during the first layout pass.

## 0.8.9

### Fixed

- Fixed Australia BOM fallback loops animating without the map/background layer behind the rain.
- BOM fallback radar now stacks the Bureau of Meteorology background, terrain, range, animated radar, and location label layers together.

## 0.8.8

### Fixed

- Fixed Australia BOM fallback radar showing a readable image but not animating when native BOM WMTS tiles are unavailable.
- BOM fallback radar now animates through Bureau of Meteorology legacy loop frames and keeps RadarWise playback controls active.
- Added a final static BOM image fallback so Australian radar still shows something useful if frame loading is blocked or temporarily stale.

## 0.8.7

### Changed

- Reworked Australia BOM radar from legacy station GIF overlays to native Bureau of Meteorology WMTS radar tiles.
- BOM radar now uses BOM's own no-key basemap tiles, keeping map zoom/pan behavior consistent with the rest of RadarWise.
- Re-enabled RadarWise playback controls for BOM radar loops.

### Fixed

- Fixed BOM radar appearing as a small square image inside a large gray radar panel.

## 0.8.6

### Added

- Added Australia as a first-class region option.
- Added an Australia BOM radar provider that selects the nearest built-in Bureau of Meteorology radar station from the configured latitude/longitude.
- Added an Australia YAML example and updated region/provider documentation.

### Changed

- `radar_provider: auto` now resolves to BOM radar when `country: au`.
- BOM radar uses Bureau of Meteorology radar imagery directly instead of relying on the generic RainViewer fallback.
- BOM radar skips the external basemap layer because BOM radar images include their own map background and attribution.

## 0.8.5

### Added

- Added Dutch (`nl`) translations for card labels, forecast summary text, radar controls, alert text, environment labels, and condition names.

## 0.8.4

### Added

- Added optional custom sensor detail blocks below the Humidity, Dew Point, Wind, Sunrise, and Sunset row.
- Added visual editor slots for up to three custom Home Assistant sensors, with optional label, MDI icon, and unit override.
- Added YAML support for up to six `custom_sensors` entries for advanced dashboards.

## 0.8.3

### Fixed

- Added center-panel responsive sizing so Auto and Wide panel layouts no longer use desktop forecast/stat text sizes when the weather column is narrow.
- Prevented stat values such as wind, sunrise, sunset, humidity, and dew point from breaking into overlapping vertical text.
- Allowed forecast cards to keep a readable minimum width and scroll horizontally when the center panel is too narrow for the selected forecast count.

## 0.8.2

### Added

- Added a `time_format` option with Auto, 12-hour, and 24-hour choices for the main clock, hourly rows, radar loop labels, update timestamps, and sunrise/sunset times.
- Added a safe `font_family` preset selector using local/system font stacks only. No remote fonts or external font assets are loaded.

## 0.8.1

### Fixed

- Added forecast-data fallbacks for humidity and dew point when a weather provider omits those values from the current weather entity but includes them in forecast payloads.
- Moved the debug panel out of the squeezed center weather column so it opens as a readable full-width troubleshooting panel.
- Expanded debug output with resolved humidity/dew point sources, raw weather attributes, and sample forecast keys.

## 0.8.0

### Added

- Added smart content focus presets: full dashboard, essentials, forecast only, hourly only, radar only, and custom.
- Added a Density control with Comfortable, Slim, and Large sizing presets.
- Added single-panel rendering so forecast-only, hourly-only, and radar-only cards use the full card space cleanly.
- Added a basemap tile-error fallback so RadarWise can recover if a map tile provider rejects requests.

### Changed

- The Street map basemap now uses CARTO-hosted Voyager tiles with OpenStreetMap attribution instead of calling the volunteer `tile.openstreetmap.org` endpoint directly.
- Selecting the Full content preset in the visual editor now restores the main clock, forecast, environment, and radar panels.
- Changing an individual visibility switch in the visual editor now automatically moves the card to Custom content mode.

## 0.7.2

### Added

- Added high/low temperature ranges to daily forecast cards when the weather provider exposes a low temperature.
- Added a multi-alert NWS popup so tapping the radar alert pill shows every active alert, not only the first one.

### Fixed

- Fixed plural wording on the NWS alert pill.

## 0.7.1

### Added

- Added optional UV index support beside the current condition.
- Added hourly UV values when hourly forecast data or Open-Meteo provides them.
- Added a visual editor picker for a Home Assistant UV index sensor.
- Added Open-Meteo UV loading through the no-key Forecast API when Open-Meteo is selected.

### Fixed

- When Open-Meteo reports all pollen categories as zero, RadarWise now shows general Pollen instead of labeling Tree Pollen as the dominant source.

## 0.7.0

### Added

- Added optional Open-Meteo AQI and pollen support with no API key.
- Added an Environment source selector in the visual editor: Home Assistant sensors, Open-Meteo, or Disabled.
- Added hourly-cached AQI/pollen loading by the configured radar latitude/longitude.
- Added debug panel rows for environment source, last environment update, and fetch errors.

### Changed

- Kept Home Assistant sensors as the default AQI/pollen source for privacy-first installs.
- Updated README, HACS info, and troubleshooting notes for Open-Meteo mode and its latitude/longitude request.

## 0.6.0

### Added

- Added optional AQI and pollen support using existing Home Assistant sensors or helpers.
- Added visual editor selectors for air quality, general pollen, tree pollen, grass pollen, weed pollen, and mold sensors.
- Added a compact environment cluster beside the clock/date so AQI and pollen can appear above the hourly forecast list without crowding the main weather stats.
- Added localized AQI and pollen labels/severity text for the supported card languages.

### Changed

- Kept AQI and pollen entity-driven only. RadarWise does not call outside air quality or pollen APIs.
- Updated release docs, configuration notes, and tester prompts for `v0.6.0`.

## 0.5.1

### Fixed

- Restored `weatherwise-card.js` as a compatibility loader so existing HACS/manual resources keep loading RadarWise after the rename.
- Updated the frontend check workflow to validate both the new RadarWise file and the compatibility loader.

## 0.5.0

### Added

- Added dew point support as a fifth detail tile beside humidity, wind, sunrise, and sunset.
- Added automatic dew point detection from common weather entity attributes.
- Added optional `dew_point_entity` support and a visual editor picker for dedicated dew point sensors.

### Changed

- Renamed the project, card picker entry, HACS metadata, install filename, docs, and examples to RadarWise.
- Changed the primary card type to `custom:radarwise-card` and the install file to `radarwise-card.js`.
- Kept the previous custom card element names registered as hidden runtime aliases so existing dashboards keep rendering during the rename transition.
- Updated README, HACS submission notes, and tester templates for the `v0.5.0` release.

## 0.4.1

### Changed

- Updated release-facing documentation for the expanded visual editor, layout controls, and radar alert behavior.
- Added current README screenshots for weather source/radar setup, display/layout controls, radar location controls, and radar alert popups.
- Aligned the card runtime version and package version with the `v0.4.1` release.

## 0.4.0

### Added

- Added visual layout tiles for `auto`, `wide_panel`, `stacked`, `radar_bottom`, and `compact`.
- Added drag-and-drop panel ordering for clock/timeline, current weather, and radar panels.
- Added panel width controls and a reset button for custom dashboard proportions.
- Added `stack_below` so users can force vertical layout below a chosen card width.
- Added optional `timeline_autoscroll` for long hourly/forecast lists.
- Added the `radar_bottom` layout for wide radar below weather content.

### Changed

- Expanded the visual editor display section to expose more layout and forecast controls without YAML.
- Improved wide and Sections-dashboard tuning for users who want the card to fit landscape tablets and wall panels.

## 0.3.7

### Added

- Added card language support for Auto, English, French, Spanish, German, and Portuguese.
- Added a visual editor language selector.
- Localized the main card labels, date/day labels, radar controls, alert labels, condition text, and forecast summary.

### Changed

- Reworked the forecast summary from playful/comical wording to a calmer conversational weather forecast style.

## 0.3.6

### Added

- Added an optional playful forecast summary ticker under the date.
- Added a visual editor toggle and YAML option: `show_forecast_summary`.
- The summary is generated from existing Home Assistant forecast data, including high/low, condition, and precipitation probability when available.

### Changed

- Forecast summary motion pauses on hover and respects reduced-motion settings.

## 0.3.5

### Fixed

- Fixed NWS alert details not opening reliably when tapping the red radar marker.
- Made the on-map NWS alert chip clickable and keyboard-accessible so it opens the alert details directly.
- Added a larger invisible touch target around the red alert marker for wall panels and mobile browsers.
- Added minimal Leaflet popup styling so alert details render clearly without depending on external popup CSS.
- Added the required Weather.gov User-Agent header to NWS alert requests.

## 0.3.4

### Changed

- Added an on-map alert chip when US NWS alerts are active so the red radar marker is clearly identified.
- Updated the radar footer to show active alert counts with a cleaner separator.
- Documented that the red radar dot represents an active NWS alert marker and the dark dot represents the radar center.

## 0.3.3

### Added

- Added an optional current temperature entity override for users whose local sensor is more accurate than the selected weather provider.
- Added precipitation probability and amount display to forecast-list rows and daily/twice-daily forecast cards when the provider exposes those fields.
- Documented that the blue forecast-list bars show relative temperature across the visible rows.

### Fixed

- Filtered the new temperature selector to temperature-like entities instead of unrelated sensors.
- Improved stat tile wrapping so humidity, wind, sunrise, and sunset text stays inside its background box on narrow portrait tablets.

## 0.3.2

### Added

- Added Environment Canada radar provider using the public MSC GeoMet `RADAR_1KM_RRAI` WMS layer.
- Canada now auto-selects Environment Canada radar instead of RainViewer.
- RainViewer remains available as an optional global radar provider.

### Fixed

- Twice-daily-only weather providers continue to use the forecast fallback list added in `0.3.1`.

## 0.3.1

### Added

- Added visual editor controls for forecast card count.
- Added visual editor toggles to show or hide the hourly/forecast list and daily forecast cards.

### Fixed

- Made `wide_panel` visibly honor the selected layout inside narrow Home Assistant editor previews.
- Connected `forecast_count` to rendered daily/twice-daily forecast cards.

## 0.3.0

### Changed

- Promoted RadarWise from beta-tagged releases to a clean public release version.
- Updated documentation, install examples, issue templates, and HACS notes to use `v0.3.0`.
- Replaced active beta wording with public-release support language.

### Notes

- Existing `v0.2.0-beta.*` releases remain in the changelog for history.
- RadarWise still welcomes provider and region reports, especially for non-US radar and forecast behavior.

## 0.2.0-beta.11

### Changed

- `wide_panel` layout now forces a denser horizontal layout for wider dashboard cards.
- Stacked and narrow layouts now place clock/date first, current weather and daily forecast second, and the forecast list below.
- Auto layout now waits until a narrower container before switching out of the horizontal dashboard layout.

### Fixed

- Added twice-daily and daily fallback content for providers that do not expose hourly forecasts.
- Added radar resize observation so the map can recover after Home Assistant edit/save layout changes without requiring a manual refresh.

## 0.2.0-beta.10

### Added

- Added a `layout` option with `auto`, `wide_panel`, `stacked`, and `compact` modes.
- Added the layout selector to the visual editor.

### Fixed

- Improved Home Assistant Sections dashboard behavior by increasing default grid height and adding safer stacked/compact layouts.
- Fixed radar initialization when multiple RadarWise cards or editor previews load Leaflet at the same time.
- Added more radar size retries after dashboard save/reload so the map is less likely to stay blank.
- Allowed hourly rows to stretch to fill available height when only a few rows are shown.
- Reduced current-temperature clipping risk in short landscape cards.

## 0.2.0-beta.9

### Fixed

- Fixed Home Assistant visual editor dropdowns closing immediately in Chrome by avoiding unnecessary editor re-renders while entity data is unchanged.

## 0.2.0-beta.8

### Added

- Added subtle built-in weather icon animations for sun, moon, clouds, rain, snow, fog, and thunder conditions.
- Added a visual editor toggle and YAML option to disable animations with `show_animations: false`.

### Changed

- Forecast and hourly items now ease into place for a more polished wall-panel feel.
- Animations respect browser/device reduced-motion preferences automatically.

## 0.2.0-beta.7

### Changed

- Increased wide-panel card height slightly to prioritize wall-panel readability.
- Significantly increased clock/date, current condition, forecast, hourly, and stat typography.
- Enlarged forecast icons, forecast temperatures, and stat tiles for easier reading from across the room.

## 0.2.0-beta.6

### Fixed

- Replaced dashboard-level configuration errors with an in-card setup state when no weather entity is selected.
- Improved wall-panel readability by increasing date, forecast, hourly, and stat text sizes.
- Enlarged forecast cards and stat rows to use vertical space more effectively in the wide-panel layout.

## 0.2.0-beta.5

### Fixed

- Filtered the humidity entity picker so battery, ink, vacuum brush lifespan, and other generic percent sensors are no longer offered as humidity choices.
- Ignored already-configured humidity fallback entities unless they actually look like humidity sensors.
- Normalized stale current `*-night` weather states to daytime display conditions when `sun.sun` is above the horizon.

## 0.2.0-beta.4

### Changed

- Removed the visible left-column title/region header from the rendered card for a cleaner wide-panel look.

### Fixed

- Fixed `clear-night` and night partly-cloudy conditions rendering with daytime sun icons.

## 0.2.0-beta.3

### Fixed

- Added explicit 15-minute forecast refresh so hourly and daily forecast data updates even if the Home Assistant state object does not change often.
- Recreated and cleaned up card timers correctly across dashboard add/remove cycles.
- Added repository checkout to the HACS validation workflow.
- Added GeoJSON accept headers for NWS alert requests while keeping the card frontend-only.
- Escaped Home Assistant entity names and editor values before rendering visual editor HTML.

### Changed

- Documented the dashed `custom:radar-wise-card` registration as an intentional YAML-only legacy alias.

## 0.2.0-beta.2

### Added

- Added optional `humidity_entity` support for weather entities that do not expose humidity.
- Added a visual editor humidity entity picker.
- Added radar timeline modes: recent loop, current frame, and future if the provider exposes future frames.
- Added US NWS active warning overlay support.
- Added a visual editor toggle for the warning overlay.

### Changed

- NOAA future radar now falls back to the current radar frame because the NOAA radar image service used by RadarWise is observed/current radar.

## 0.2.0-beta.1

### Added

- Added radar playback controls for pause/play, previous frame, and next frame.
- Added radar style options: standard, high contrast, and soft.
- Added basemap options: light, dark, and OpenStreetMap street map.
- Added radar loop speed configuration.
- Added visual editor controls for the new radar options.

### Fixed

- Fixed hourly rows being clipped in the compact public-beta layout.
- Changed the default hourly row count from 8 to 5 so the default card fits cleanly.
- Made larger hourly row counts scroll within the left rail instead of cropping text.

## 0.1.0-beta.4

### Fixed

- Fixed Leaflet radar rendering inside the RadarWise shadow DOM by embedding the required Leaflet layout styles in the card.
- Restored wide-card proportions to more closely match the original RadarWise HTML dashboard.
- Kept radar as a true right-side panel on wide dashboards instead of switching too early to a bottom row.
- Tuned daily forecast, center, and left-column spacing to better match the original RadarWise card.

## 0.1.0-beta.3

### Fixed

- Fixed auto-height dashboards growing the RadarWise card far beyond the intended height.
- Added explicit grid sizing defaults for Home Assistant section dashboards.
- Reworked card height so the desktop/tablet layout is bounded while narrow/mobile cards can still stack naturally.
- Removed large Leaflet map minimum heights that could inflate dashboard layout.
- Delayed radar initialization until the map container has a real rendered size.
- Added additional Leaflet size invalidation passes so radar tiles stay visible after Home Assistant layout changes.

## 0.1.0-beta.2

### Fixed

- Fixed the visual editor/card picker script failure caused by registering the same custom element class under two tag names.
- Added a clearer card picker name: **RadarWise Weather**.
- Improved dashboard-column layout by using card/container width breakpoints instead of only viewport width.
- Fixed narrow card overflow when radar is hidden or the card is placed in a smaller dashboard column.

## 0.1.0-beta.1

### Added

- Added the first RadarWise beta custom card.
- Added Home Assistant visual editor support.
- Added RadarWise and Home Assistant theme modes.
- Added US, Canada, UK, and global region choices.
- Added US NOAA radar support.
- Added RainViewer global radar support for Canada, UK, and other non-US dashboards.
- Added automatic unit handling for Fahrenheit and Celsius weather entities.
- Added hidden YAML-only debug panel.
- Added HACS validation and frontend syntax-check workflows.

### Changed

- RadarWise is a dashboard/custom card, not a custom integration.
- Weather data comes from existing Home Assistant `weather` entities.
- API keys are not stored in dashboard YAML.

### Known Issues

- RadarWise provider behavior may vary by region and Home Assistant weather integration.
- Canada and UK weather support depends on the user's Home Assistant weather entity.
- RainViewer is a no-key global radar option for personal/community use and may have service/coverage limits.
