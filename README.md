# RadarWise

<p align="center">
  <img src="docs/radarwise-icon@2x.png" alt="RadarWise weather radar icon" width="160">
</p>

[![GitHub release](https://img.shields.io/github/v/release/TheWillMiller/radar-wise)](https://github.com/TheWillMiller/radar-wise/releases)
[![Total release downloads](https://img.shields.io/github/downloads/TheWillMiller/radar-wise/total?label=total%20downloads)](https://github.com/TheWillMiller/radar-wise/releases)
[![Current release downloads](https://img.shields.io/github/downloads/TheWillMiller/radar-wise/latest/total?label=current%20release)](https://github.com/TheWillMiller/radar-wise/releases/latest)
[![Validate](https://img.shields.io/github/actions/workflow/status/TheWillMiller/radar-wise/validate.yml?branch=main&label=validate)](https://github.com/TheWillMiller/radar-wise/actions/workflows/validate.yml)
[![GitHub stars](https://img.shields.io/github/stars/TheWillMiller/radar-wise?label=stars)](https://github.com/TheWillMiller/radar-wise/stargazers)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/thewillmiller)

**Latest release:** `v0.8.24`

RadarWise is a Home Assistant dashboard (Lovelace) custom card for current weather, hourly and daily forecasts, precipitation details, sunrise and sunset, wind, humidity, dew point, UV index, optional AQI/pollen, and optional radar. It follows the TideWise/RiverWise visual language while staying a dashboard card, not a backend integration.

## Screenshots

### RadarWise

![RadarWise dashboard preview with refreshed animated weather artwork](https://raw.githubusercontent.com/TheWillMiller/radar-wise/main/docs/preview.png)

### RadarWise Dark

![RadarWise Dark dashboard preview](https://raw.githubusercontent.com/TheWillMiller/radar-wise/main/docs/preview-dark.png)

> **Public release note:** RadarWise is ready for regular use, but weather providers vary by region. Please report provider-specific layout, radar, or forecast quirks so support can keep improving.

The download badges count GitHub release-asset downloads, including downloads made through HACS and direct manual downloads. They are not a count of unique Home Assistant installations.

## Region Support

RadarWise gets weather data from an existing Home Assistant `weather` entity, so it can work anywhere Home Assistant has a weather provider.

| Region | Weather data | Radar |
| --- | --- | --- |
| United States | Any Home Assistant `weather` entity | NOAA quality-controlled precipitation radar by default, RainViewer optional |
| Canada | Any Home Assistant `weather` entity | Environment Canada radar by default, RainViewer optional |
| Australia | Any Home Assistant `weather` entity | Bureau of Meteorology radar by default, RainViewer optional |
| United Kingdom | Any Home Assistant `weather` entity | RainViewer global radar by default |
| Global / other | Any Home Assistant `weather` entity | RainViewer global radar by default |

RadarWise does not ask for, store, or call private weather API keys from dashboard YAML. Open-Meteo can provide no-key AQI, UV index, and pollen environment data, but radar imagery still comes from the selected radar provider.

US radar uses NOAA/NWS quality-controlled base reflectivity (`BREF.QCD`), which removes ground clutter and other non-precipitation echoes. RadarWise also hides the weakest gray, blue, and cyan returns so visible precipitation starts in familiar green, followed by yellow and red for stronger rain. Environment Canada radar uses the public MSC GeoMet `RADAR_1KM_RRAI` WMS layer. Australia radar uses native Bureau of Meteorology WMTS radar tiles and BOM basemap tiles, with no API key required. RainViewer is still available as a no-key global radar option. Its public API is for personal, educational, and small community use and may have service or coverage limits. Leaflet 1.9.4 is bundled into the card, so the map does not load its JavaScript or CSS from a third-party CDN at runtime.

### Testing Outside the US, Canada, Australia, and UK

RadarWise should still render current conditions and forecasts anywhere Home Assistant has a working `weather` entity. Outside the initial US, Canada, Australia, and UK presets, radar falls back to RainViewer and local alert/warning overlays may be limited or unavailable.

If you are testing from New Zealand, Europe, South America, Africa, Asia, or any other region, please open a report or feature request with:

- Country/region and nearest city or general area
- Home Assistant weather integration/provider
- Whether hourly and daily forecasts appear
- Whether RainViewer radar loads for your area
- Any local radar, warning, or forecast provider RadarWise should know about

## Features

- Custom Lovelace card: `custom:radarwise-card`
- Legacy alias: `custom:radar-wise-card`
- Home Assistant visual editor
- Existing `weather` entity support
- Optional local temperature sensor override
- Current feels-like temperature when the weather entity exposes apparent temperature
- Optional humidity sensor fallback
- Optional dew point sensor fallback
- Optional local wind speed and wind direction/bearing overrides
- Optional UV index badge beside the current condition
- Optional hourly UV index when exposed by the provider or Open-Meteo
- Optional AQI tile beside the clock from Home Assistant sensors or Open-Meteo
- Optional pollen summary tile from Home Assistant sensors or Open-Meteo tree/grass/weed data
- Optional mold sensor support from Home Assistant sensors
- Optional localized forecast summary ticker
- Optional custom sensor detail blocks below the weather stats row
- Hourly forecast strip
- Daily or twice-daily forecast cards
- Daily forecast high/low range when the provider exposes a low temperature
- Auto-scroll option for long forecast lists
- Precipitation probability and amount when exposed by the weather provider
- Fahrenheit and Celsius support
- Card language support for Auto, English, French, Spanish, German, Portuguese, and Dutch
- Per-card browser, Home Assistant location, or custom IANA time zone
- RadarWise built-in light theme mode
- Neutral RadarWise Dark theme mode
- Home Assistant theme-aware mode with `theme_mode: auto`
- Cohesive inline SVG weather artwork with optional subtle motion and reduced-motion support
- Layout presets: auto, wide panel, stacked, radar bottom, and compact
- Content focus presets: full dashboard, essentials, forecast only, hourly only, radar only, and custom
- Density presets for comfortable, slim, or large wall-panel sizing
- Drag-and-drop panel ordering for clock/timeline, current weather, and radar
- Adjustable panel widths with a configurable vertical-collapse threshold
- Panel widths automatically rebalance when optional panels are hidden
- Optional radar panel
- US NOAA quality-controlled precipitation radar support
- Environment Canada radar support
- Australia Bureau of Meteorology radar support
- RainViewer global radar support for the UK, global regions, and optional Canada fallback
- Radar playback controls: pause, previous frame, and next frame
- Radar timeline, style, basemap, and loop speed options
- US NWS active warning overlay
- Hidden YAML-only debug panel

## Installation

### Recommended: HACS

[![Open RadarWise in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=TheWillMiller&repository=radar-wise&category=plugin)

RadarWise is included in the default searchable HACS catalog.

1. Open **HACS** in Home Assistant.
2. Search for **RadarWise**.
3. Open the RadarWise repository.
4. Choose **Download**.
5. Refresh Home Assistant.

A hard browser refresh is recommended after installing or updating:

- Windows/Linux: `Ctrl + F5`
- Mac: `Cmd + Shift + R`

Then add the card from your dashboard editor:

1. Edit your dashboard.
2. Add a new card.
3. Search for **RadarWise**.
4. Open the visual editor.
5. Choose a weather entity.
6. Choose the region/radar setup.
7. Save.

### Manual Install

1. Download or copy `radarwise-card.js`.
2. Place it in your Home Assistant `www` directory.
3. Add it as a dashboard resource:

```yaml
url: /local/radarwise-card.js
type: module
```

4. Refresh Home Assistant and hard-refresh your browser.
5. Add the card to a dashboard.

### Rename Compatibility

RadarWise was renamed from its original project name in `v0.5.0`. If Home Assistant still has an older resource URL that points to `weatherwise-card.js`, `v0.5.1` and later include a compatibility loader at that filename so the card can still register. New installs should use `radarwise-card.js`.

### Test From GitHub CDN

For quick testing before installing locally, you can add this dashboard resource:

```yaml
url: https://cdn.jsdelivr.net/gh/TheWillMiller/radar-wise@v0.8.24/radarwise-card.js
type: module
```

CDN testing is not the preferred long-term install method. HACS is recommended for normal use.

## Quick Start

```yaml
type: custom:radarwise-card
entity: weather.home
title: Local Weather
country: us
radar_provider: auto
theme_mode: radarwise
units: auto
layout: auto
forecast_count: 5
forecast_mode: auto
hourly_count: 5
time_zone_mode: browser
grid_options:
  rows: full
  columns: 18
```

By default, RadarWise centers the radar on the latitude and longitude configured in Home Assistant. Set `latitude` and `longitude` only when a card should use a different radar center.

To prefer daily forecast cards and reduce the built-in weather details:

```yaml
forecast_mode: daily
show_humidity: true
show_dew_point: false
show_wind: true
show_sunrise: false
show_sunset: false
```

The visual editor exposes the same choices. When Daily is selected and a provider such as the US National Weather Service supplies only day/night periods, RadarWise combines each local day's daytime high and nighttime low into one daily card. Other unavailable forecast types fall back automatically.

To keep a card on the Home Assistant location time while the viewing device travels, or to give separate cards different time zones:

```yaml
# Use Settings > System > General > Time zone
time_zone_mode: home_assistant

# Or choose a specific IANA time zone
time_zone_mode: custom
time_zone: America/New_York
```

The default `browser` mode preserves existing behavior. The selected zone applies to the main clock and date, forecast labels, sunrise/sunset, update timestamps, and radar frame labels. Invalid or unavailable custom zones fall back safely to browser-local time.

## Canada Example

```yaml
type: custom:radarwise-card
entity: weather.home
title: Local Weather
country: ca
radar_provider: auto
theme_mode: radarwise
units: metric
latitude: 43.6532
longitude: -79.3832
grid_options:
  rows: full
  columns: 18
```

## Australia Example

```yaml
type: custom:radarwise-card
entity: weather.home
title: Local Weather
country: au
radar_provider: auto
theme_mode: auto
units: metric
latitude: -34.9285
longitude: 138.6007
grid_options:
  rows: full
  columns: 18
```

## UK Example

```yaml
type: custom:radarwise-card
entity: weather.home
title: Local Weather
country: uk
radar_provider: auto
theme_mode: auto
units: metric
latitude: 51.5072
longitude: -0.1276
grid_options:
  rows: full
  columns: 18
```

## Open-Meteo AQI/UV/Pollen Example

```yaml
type: custom:radarwise-card
entity: weather.home
environment_source: open_meteo
show_environment: true
latitude: 33.688
longitude: -78.886
```

Open-Meteo mode requests AQI, UV index, and pollen for the configured latitude/longitude and does not need an API key. Use `environment_source: sensors` to keep AQI, UV index, and pollen fully entity-driven inside Home Assistant, or `environment_source: disabled` to hide the environment cluster.

## Custom Sensor Detail Blocks

RadarWise can show optional Home Assistant sensor blocks below the Humidity, Dew Point, Wind, Sunrise, and Sunset row. The visual editor includes three slots; YAML can define up to six.

```yaml
type: custom:radarwise-card
entity: weather.home
custom_sensors:
  - entity: sensor.pool_temperature
    name: Pool Temp
    icon: mdi:pool-thermometer
  - entity: sensor.greenhouse_temperature
    name: Greenhouse
    icon: mdi:greenhouse
  - entity: sensor.rain_today
    name: Rain Today
    icon: mdi:weather-pouring
    unit: in
```

Each item supports `entity`, `name`, `icon`, `unit`, and optional `decimals` (0–6, development build). If `name`, `icon`, or `unit` are omitted, RadarWise uses the entity's friendly name, icon, and unit where available.

### Development build

Choose **Decimals** in a custom detail block to show a fixed number of decimal places. For example, a reading of 0.017 ppm keeps all three digits with `decimals: 3`. Leave the selector on **Automatic** to keep existing rounding. The unit override only changes the label.

```yaml
type: custom:radarwise-card
entity: weather.home
custom_sensors:
  - entity: sensor.ozone
    name: Ozone
    decimals: 3
```

### Reorder individual sections

In the development build, enable **Arrange individual sections in a vertical stack** and drag sections or use the arrow buttons. To put the forecast at the top, for example, use this configuration.

```yaml
type: custom:radarwise-card
entity: weather.home
section_order: [daily, current, summary, hourly, radar, clock, details]
forecast_layout: paired
```

Include all seven names exactly once. Hidden sections keep their positions. This option uses a single column at every width and takes precedence over the regular layout, column widths, and card height. Uncheck the option or remove `section_order` to restore your existing panel settings. Invalid lists fall back to grouped panels.

## Theme Support

RadarWise defaults to its built-in light glass styling:

```yaml
theme_mode: radarwise
```

For a neutral dark palette that does not inherit a dashboard's accent or background colors, use:

```yaml
theme_mode: dark
```

To make the card follow Home Assistant theme colors, use:

```yaml
theme_mode: auto
```

The visual editor includes a **Theme** dropdown with RadarWise, RadarWise Dark, and Match Home Assistant theme. Theme mode controls the card styling; `radar_basemap` separately controls the map tiles.

## Visual Editor

RadarWise includes a Home Assistant visual editor. When adding the card from the dashboard editor, you can:

- Choose a Home Assistant weather entity
- Choose an optional local temperature sensor when the weather entity is not local enough
- Choose an optional humidity sensor when the weather entity does not expose humidity
- Choose an optional dew point sensor when the weather entity does not expose dew point
- Choose an optional UV index sensor when Home Assistant has one
- Choose optional AQI and pollen source: Home Assistant sensors, Open-Meteo, or disabled
- Choose United States, Canada, Australia, United Kingdom, or global/other setup
- Choose automatic radar, NOAA radar, Environment Canada radar, BOM radar, RainViewer radar, or no radar
- Choose radar timeline, style, map style, and radar loop speed
- Set title, units, forecast counts, forecast card frequency, language, time format, per-card time zone, font preset, and theme mode
- Choose card language: Auto, English, French, Spanish, German, Portuguese, or Dutch
- Choose a layout preset with visual layout tiles
- Drag panels to reorder clock/timeline, current weather, and radar
- Adjust panel widths and choose when the card collapses to vertical layout
- Show or hide the forecast summary
- Show or hide the hourly/forecast list and daily forecast cards
- Show or hide humidity, dew point, wind, sunrise, and sunset individually
- Enable optional auto-scroll for long forecast lists
- Enable or disable subtle weather animations
- Set radar latitude/longitude and zoom
- Show or hide the radar panel
- Show or hide map controls
- Show or hide radar playback controls
- Show or hide the US NWS warning overlay

### Visual Editor Screenshots

Weather source and radar setup:

![RadarWise weather source and radar editor](https://raw.githubusercontent.com/TheWillMiller/radar-wise/main/docs/editor-weather-source-radar.png)

Display, layout, panel order, widths, and forecast controls:

![RadarWise display and layout editor](https://raw.githubusercontent.com/TheWillMiller/radar-wise/main/docs/editor-display-layout.png)

Radar location and map controls:

![RadarWise radar location editor](https://raw.githubusercontent.com/TheWillMiller/radar-wise/main/docs/editor-radar-location.png)

## Configuration

| Option | Required | Default | Description |
| --- | --- | --- | --- |
| `type` | Yes |  | Use `custom:radarwise-card`. The legacy `custom:radar-wise-card` alias also works. |
| `entity` | Yes |  | Home Assistant `weather` entity. |
| `temperature_entity` | No |  | Optional temperature sensor/helper entity for the current displayed temperature. Useful when an indoor, patio, or hyperlocal sensor differs from the weather provider. |
| `humidity_entity` | No |  | Optional humidity sensor/helper entity. Useful when the weather entity has no humidity attribute. |
| `dew_point_entity` | No |  | Optional dew point sensor/helper entity. RadarWise also auto-reads common dew point attributes from the weather entity when available. |
| `wind_speed_entity` | No |  | Optional local wind speed sensor/helper entity. Useful when your weather station has better wind data than the weather provider. |
| `wind_direction_entity` | No |  | Optional local wind direction/bearing sensor/helper entity. Accepts compass values like `SW` or numeric degree bearings. |
| `air_quality_entity` | No |  | Optional AQI/air-quality sensor or helper entity. Displays beside the clock/date when configured. |
| `uv_index_entity` | No |  | Optional UV index sensor/helper entity. Displays beside the current condition. |
| `pollen_entity` | No |  | Optional general pollen sensor/helper entity. |
| `tree_pollen_entity` | No |  | Optional tree pollen sensor/helper entity used in the pollen summary. |
| `grass_pollen_entity` | No |  | Optional grass pollen sensor/helper entity used in the pollen summary. |
| `weed_pollen_entity` | No |  | Optional weed pollen sensor/helper entity used in the pollen summary. |
| `mold_pollen_entity` | No |  | Optional mold sensor/helper entity used in the pollen summary. |
| `environment_source` | No | `sensors` | AQI/pollen/UV source: `sensors`, `open_meteo`, or `disabled`. Open-Meteo uses the configured radar latitude/longitude and does not need an API key. |
| `title` | No | `Local Weather` | Card title. |
| `country` | No | `us` | Region hint: `us`, `ca`, `au`, `uk`, or `global`. |
| `radar_provider` | No | `auto` | `auto`, `noaa`, `envcanada`, `bom`, `rainviewer`, or `none`. US `noaa` mode uses quality-controlled base reflectivity to emphasize precipitation and suppress non-weather echoes. |
| `theme_mode` | No | `radarwise` | `radarwise`, `dark`, or `auto`. `dark` uses RadarWise's neutral dark palette; `auto` follows Home Assistant theme variables. |
| `units` | No | `auto` | `auto`, `imperial`, or `metric`. Controls temperature and default rainfall display units. |
| `precipitation_unit` | No | `auto` | Rainfall override: `auto` follows `units` (or the weather entity when both are automatic), `mm` or `in`. Amounts are converted; unknown source units retain their original value/unit. |
| `hourly_entity` | No |  | Optional hourly forecast weather entity; blank uses `entity`. |
| `daily_entity` | No |  | Optional daily/twice-daily forecast weather entity; blank uses `entity`. Current conditions still come from `entity`. |
| `language` | No | `auto` | Card display language: `auto`, `en`, `fr`, `es`, `de`, `pt`, or `nl`. Auto follows Home Assistant/browser language when possible. |
| `time_format` | No | `auto` | Clock and timestamp format: `auto`, `12`, or `24`. Auto follows the Home Assistant time setting or browser locale when possible. |
| `time_zone_mode` | No | `browser` | Per-card time zone source: `browser`, `home_assistant`, or `custom`. Home Assistant mode uses the location time zone configured under Settings > System > General. |
| `time_zone` | No |  | IANA time zone used when `time_zone_mode: custom`, such as `America/New_York`, `Europe/London`, or `Australia/Sydney`. Invalid values fall back to browser time. |
| `font_family` | No | `auto` | Safe local font preset: `auto`, `system`, `rounded`, `condensed`, or `mono`. No remote fonts are loaded. |
| `font_scale` | No | `1` | Card text scale, clamped to `0.7`–`1.5`. For example `0.85` makes text 15% smaller. Works with the density and responsive layout settings; does not scale the map controls. |
| `layout` | No | `auto` | `auto`, `wide_panel`, `stacked`, `radar_bottom`, or `compact`. Use `radar_bottom` for a full-width radar below weather content, or `stacked`/`compact` for narrow dashboards. |
| `content_mode` | No | `full` | Smart content preset: `full`, `essentials`, `forecast`, `timeline`, `radar`, or `custom`. Use `custom` for manual visibility switches. |
| `density` | No | `comfortable` | Sizing preset: `comfortable`, `slim`, or `large`. Slim makes thinner dashboard rows; large favors wall-panel readability. |
| `card_height` | No |  | Optional fixed card height in pixels, 180-1200. Useful for panel dashboards with extra vertical room. |
| `card_max_height` | No |  | Optional card max height in pixels, 180-1200. If `card_height` is set and this is blank, RadarWise uses the fixed height as the max height too. |
| `hourly_count` | No | `5` | Number of hourly forecast rows, 1-24. Uses hourly forecasts from `hourly_entity` (or `entity` when unset); daily and twice-daily data are not substituted. |
| `forecast_count` | No | `5` | Number of daily/twice-daily forecast cards, 1-7. With paired twice-daily layout, counts date columns instead (up to two periods per date). |
| `forecast_layout` | No | `sequential` | `sequential` preserves the existing layout. `paired` places daytime above nighttime by the card's configured local date, with blank slots for missing periods and scrolling when space is limited. Native daily data keeps its normal layout. |
| `forecast_mode` | No | `auto` | Forecast-card preference: `auto`, `daily`, or `twice_daily`. RadarWise uses the weather entity's `supported_features` to avoid requesting unsupported forecast types. Auto preserves the existing twice-daily-first behavior; daily combines day/night periods when a supported native daily forecast is unavailable. |
| `show_forecast_summary` | No | `true` | Show or hide the one-line forecast summary under the date. The text is generated from existing forecast data, localized by `language`, and respects reduced-motion settings. |
| `show_humidity` | No | `true` | Show or hide the humidity detail tile. |
| `show_dew_point` | No | `true` | Show or hide the dew-point detail tile. |
| `show_wind` | No | `true` | Show or hide the wind detail tile. |
| `show_sunrise` | No | `true` | Show or hide the sunrise detail tile. |
| `show_sunset` | No | `true` | Show or hide the sunset detail tile. |
| `show_environment` | No | `true` | Show or hide the optional AQI/pollen cluster beside the clock/date. |
| `show_custom_sensors` | No | `true` | Show or hide optional custom sensor blocks below the weather detail stat row. |
| `custom_sensors` | No | `[]` | Optional sensor detail blocks. Each item supports `entity`, `name`, `icon`, `unit`, and optional `decimals` (0–6, development build). The visual editor exposes three slots; YAML supports up to six. |
| `show_timeline` | No | `true` | Show or hide the left hourly/forecast list. |
| `show_forecast` | No | `true` | Show or hide the daily/twice-daily forecast card strip. |
| `timeline_autoscroll` | No | `false` | Slowly auto-scroll long forecast lists. Manual scrolling pauses it briefly. |
| `section_order` | No | Disabled | Development build. A complete list of all seven sections enables the vertical stack described above. |
| `panel_order` | No | `["clock", "weather", "radar"]` | Order of the three major panels. Values must include `clock`, `weather`, and `radar`. |
| `column_widths` | No | `[25, 50, 25]` | Percentage widths for the ordered panels. Total should equal 100. |
| `stack_below` | No | `0` | Stack panels when the card is narrower than this many pixels. Set to `0` to keep the built-in breakpoints. The `wide_panel` layout stays side by side. |
| `show_animations` | No | `true` | Show subtle weather icon, forecast, and hourly row animations. Respects reduced-motion settings. |
| `show_radar` | No | `true` | Show or hide the radar panel. |
| `show_map_controls` | No | `true` | Show or hide map zoom controls. |
| `radar_controls` | No | `true` | Show or hide radar playback controls. |
| `radar_timeline` | No | `loop` | `loop`, `latest`, or `future`. Future frames are used only when the selected radar provider exposes them. BOM uses observed recent frames for `loop` and `latest`. |
| `radar_style` | No | `standard` | Radar overlay style: `standard`, `vivid`, or `soft`. |
| `radar_basemap` | No | `light` | Map style: `light`, `dark`, or `osm`. Non-BOM maps use OpenStreetMap's standard interactive tiles with visible attribution and an origin-only referrer required by the tile service; RadarWise applies its light and dark treatments locally, so no basemap API key is required. BOM radar uses BOM-native light/dark map tiles. |
| `radar_speed` | No | `700` | Radar loop speed in milliseconds, 300-3000. |
| `radar_zoom` | No | `7` | Initial radar zoom. |
| `show_warning_overlay` | No | `true` | Show active US NWS alerts on the radar map when available. |
| `latitude` | No | Home Assistant latitude | Radar center latitude. |
| `longitude` | No | Home Assistant longitude | Radar center longitude. |
| `debug` | No | disabled | Hidden troubleshooting object. Use `debug: { enabled: true, panel: true }` only when diagnosing data issues. |

## Hidden Debug Panel

For troubleshooting, RadarWise includes a YAML-only debug panel. It is hidden from normal users and is not exposed in the visual editor.

```yaml
debug:
  enabled: true
  panel: true
```

Remove it after testing.

## Support

RadarWise is free and has no telemetry, ads, popups, tracking pixels, or in-card donation prompts.

If RadarWise helps your dashboard, you can support development here:

[Buy Me a Coffee](https://buymeacoffee.com/thewillmiller)

Available for custom Home Assistant dashboards, Lovelace cards, and kiosk interfaces. I take 2-3 commissions/month, typically $300-600 depending on scope.

## Troubleshooting

### RadarWise does not show in the card picker

1. Confirm RadarWise is installed in HACS.
2. Confirm the loaded resource points to `/hacsfiles/.../radarwise-card.js` or the compatibility `/hacsfiles/.../weatherwise-card.js`.
3. Hard-refresh the browser.
4. Restart Home Assistant if needed.
5. Check that the dashboard resource exists.
6. Open the browser console and look for RadarWise errors.

### When forecasts and radar update

The development build removes previous calendar days from daily and twice-daily forecasts at midnight in the selected time zone, then requests updated weather. Date-only values keep their calendar day. If the provider has no current or future dates, the card waits for new data.

Sensor changes preserve the map and selected frame. A stationary radar checks for updated images every five minutes. Pausing a multi-frame loop defers the image update until playback resumes. Single-frame maps and enabled US warning overlays still refresh.

### Finding readings on a short dashboard card

In the development build, scroll the weather panel vertically to reach detail tiles that extend below a fixed height. Scroll the daily forecast horizontally if the weather column is narrow. To stack panels earlier, set `stack_below` to the desired card width in pixels. For example, `stack_below: 950` stacks a 900-pixel card even on a wide monitor.

### Forecast data unavailable

1. Verify the selected weather entity exists.
2. Confirm the entity supports Home Assistant forecast data.
3. Try another `weather` entity.
4. Check the browser console for forecast service errors.

### Radar unavailable

1. Check the selected radar provider.
2. Use `radar_provider: noaa` only for US radar.
3. Use `radar_provider: envcanada` for Canada, `radar_provider: bom` for Australia, or `radar_provider: rainviewer` for UK and global setups.
4. For Australia, confirm `latitude` and `longitude` are in Australia when using `radar_provider: bom`.
5. Confirm the dashboard browser can reach external map/radar tile services.

### What is the red dot on the radar?

The red radar dot appears when the US NWS warning overlay finds an active alert near the radar location. Click or tap the red dot for the alert headline. The small dark dot is the configured radar center.

### Humidity shows `--%`

1. Check whether the selected weather entity exposes a humidity attribute.
2. If it does not, choose a humidity sensor in the visual editor.
3. Or set `humidity_entity: sensor.your_humidity_sensor` in YAML.

### Dew point shows `--`

1. Check whether the selected weather entity exposes a dew point attribute.
2. If it does not, choose a dew point sensor in the visual editor.
3. Or set `dew_point_entity: sensor.your_dew_point_sensor` in YAML.

### Feels like does not show

RadarWise displays feels-like temperature automatically when the selected Home Assistant weather entity exposes `apparent_temperature`. It stays hidden when that value is unavailable; no placeholder is shown.

### AQI or pollen does not show

1. In the visual editor, open **Environment sensors**.
2. Choose **Open-Meteo, no API key** if you want RadarWise to fetch AQI, UV index, and pollen by latitude/longitude.
3. Or keep **Home Assistant sensors** and choose `air_quality_entity`, `pollen_entity`, `tree_pollen_entity`, `grass_pollen_entity`, `weed_pollen_entity`, or `mold_pollen_entity`.
4. Confirm `show_environment` is enabled.
5. Open-Meteo provides AQI, UV index, and pollen, but not mold. Mold requires a Home Assistant sensor.

The development build waits for both coordinates from the card settings or Home Assistant before requesting Open-Meteo data. When the location changes, the card clears the old location’s readings while it loads the new ones.

### UV index does not show

1. Choose **Open-Meteo, no API key** under **Environment sensors**, or select a UV index sensor.
2. Confirm the radar latitude/longitude is set if using Open-Meteo.
3. Hourly UV appears only for hourly forecast rows, not daily or twice-daily rows.

### What do the blue bars show?

The blue bars in the forecast list show relative temperature across the visible rows. Longer bars are warmer compared with the other rows currently shown. If your weather provider exposes precipitation probability or amount, RadarWise also shows that beside the bar.

## Address-Based Setup

RadarWise intentionally uses Home Assistant weather entities instead of direct address lookup. Address entry would require geocoding plus direct weather-provider calls from the browser, which adds privacy, API key, rate-limit, and regional-provider questions. A future RadarWise integration could offer address-based setup more cleanly by creating the right entities in Home Assistant.

## Privacy

RadarWise does not include telemetry, tracking pixels, external analytics, or phone-home behavior.

When radar is enabled, the browser viewing the dashboard loads map/radar tiles from the selected provider. If `environment_source: open_meteo` is enabled, the browser sends the configured latitude and longitude to Open-Meteo's public air quality and forecast APIs to request AQI, UV index, and pollen data. If `environment_source: sensors` is used, AQI, UV index, and pollen come only from your Home Assistant entities or selected weather provider data. The card does not send weather entity data to a RadarWise server.

## Safety

RadarWise is informational. It is not a life-safety, severe-weather warning, aviation, boating, or emergency tool.

Always check official local forecasts, warnings, alerts, and emergency information for safety-critical decisions.

## License

MIT License.

## Development

The options documented above under `hourly_entity`, `daily_entity`, `precipitation_unit`, `font_scale`, and `forecast_layout` are available starting with v0.8.24.

For BOM or another integration with separate forecasts:

```yaml
type: custom:radarwise-card
entity: weather.mylocation
daily_entity: weather.mylocation
hourly_entity: weather.mylocation_hourly
units: metric
precipitation_unit: in
font_scale: 0.85
```

Leaving either forecast source blank uses the main weather entity. A source without hourly support leaves the hourly area empty; daily cards no longer repeat hourly periods. You can hide an unavailable section with `show_timeline: false` or `show_forecast: false`. Changing a forecast source refreshes it immediately.

Use the editor's arrow buttons to reorder panels with a mouse, touch, or keyboard when dragging is unavailable. The default layout keeps the three panel groups. Individual section ordering is optional and works with `forecast_layout: paired`.

The editable card source and generated HACS asset are:

```text
src/radarwise-card.js
radarwise-card.js
```

Install the pinned development dependencies, rebuild the self-contained card, and run the checks before opening a pull request:

```bash
npm ci
npm run build
npm test
npm run check
```

Run the deterministic browser fixtures with Chromium and WebKit (mock Home Assistant data, no live radar/network providers):

```bash
npx playwright install chromium webkit
npm run test:browser
```

To use an installed Chrome instead of Playwright Chromium, set `RADARWISE_CHROMIUM_CHANNEL=chrome`. Screenshots and the detailed result matrix are written to the ignored `test-results/` directory. The runner starts a temporary loopback server on an automatically assigned port and closes it and both headless browsers on completion.

For HACS default repository submission, RadarWise is a dashboard/custom card. HACS validation/submission uses the `plugin` category internally for dashboard plugins.
