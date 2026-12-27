import assert from "node:assert/strict";
await import("./config-behavior.test.mjs");
const Card = customElements.get("radarwise-card");
const cases = [
  ["browser", "Pacific/Honolulu", "2026-01-08T04:59:59Z", "2026-01-08T05:00:00Z", "2026-01-07", "2026-01-08"],
  ["browser", "Pacific/Honolulu", "2026-07-08T03:59:59Z", "2026-07-08T04:00:00Z", "2026-07-07", "2026-07-08"],
  ["custom", "Pacific/Honolulu", "2026-07-08T09:59:59Z", "2026-07-08T10:00:00Z", "2026-07-07", "2026-07-08"],
  ["home_assistant", "Asia/Kolkata", "2026-07-07T18:29:59Z", "2026-07-07T18:30:00Z", "2026-07-07", "2026-07-08"],
];
process.env.TZ = "America/New_York";
for (const [mode,zone,before,after,oldDay,newDay] of cases) {
  const card = new Card();
  card._config = card._normalizeConfig({entity:"weather.home",forecast_mode:"daily",time_zone_mode:mode,time_zone:zone});
  card._hass = {config:{time_zone:zone},states:{"weather.home":{state:"sunny",attributes:{temperature_unit:"°F"}}}};
  const today = {datetime:newDay,temperature:72,templow:58,condition:"sunny"};
  const yesterday = {datetime:oldDay,temperature:61,templow:51,condition:"rainy"};
  card._forecasts={hourly:[],daily:[yesterday,today],twice_daily:[]};
  assert.equal(card._forecastDateKey(new Date(before)),oldDay);
  assert.equal(card._forecastDateKey(new Date(after)),newDay);
  assert.equal(card._forecastDateKey(newDay),newDay,"date-only period is a provider calendar date");
  assert.equal(card._dayName(newDay),new Intl.DateTimeFormat("en",{weekday:"short",timeZone:"UTC"}).format(new Date(newDay)));
  assert.equal(card._forecastDateKey("2026-02-30"),"");
  assert.deepEqual(card._upcomingForecasts(card._forecasts.daily,newDay),[today]);
  const stamped = {...today,datetime:newDay+"T12:00:00Z"};
  assert.deepEqual(card._upcomingForecasts([yesterday,stamped],newDay),[stamped],"morning-issued current date does not wait for its timestamp");
  assert.deepEqual(card._upcomingForecasts([yesterday],newDay),[]);
  const range={textContent:""},strip={innerHTML:"",classList:{toggle(){}}};
  card.shadowRoot.querySelector=selector=>selector===".daily-strip"?strip:selector===".temp-hilo"?range:null;
  let refresh=0; let rerenders=0;
  card._refreshForecasts=()=>{refresh++};card._render=()=>{rerenders++};
  const map={};card._radarMap=map;card._radarIndex=1;card._radarPlaying=false;
  card._forecastDay=oldDay;
  card._updateClock(new Date(before));assert.equal(refresh,0);
  card._updateClock(new Date(after));assert.equal(refresh,1);
  card._updateClock(new Date(Date.parse(after)+1000));assert.equal(refresh,1);
  assert.match(strip.innerHTML,/72/);assert.doesNotMatch(strip.innerHTML,/>61°?</);
  assert.equal(range.textContent,"72° / 58°");
  assert.equal(rerenders,0);assert.equal(card._radarMap,map);assert.equal(card._radarIndex,1);assert.equal(card._radarPlaying,false);
  card._config.forecast_mode="twice_daily";card._config.forecast_layout="paired";
  card._forecasts.twice_daily=[{...yesterday,is_daytime:false},{...today,is_daytime:true},{...today,is_daytime:false,temperature:58}];
  card._updateForecastForDay(newDay);
  assert.match(strip.innerHTML,/fc-day-column/);
  assert.match(strip.innerHTML,/72/);assert.doesNotMatch(strip.innerHTML,/>61°?</);
  assert.equal(card._forecasts.daily.length,2,"source response remains intact");
}
console.log("RadarWise forecast calendar: local winter/summer, custom and Home Assistant; daily and paired, radar preserved");

// A real async response initiated at midnight must not repaint the whole card.
{
  const card = new Card();
  const entity = "weather.home", today = "2026-01-08";
  card._config = card._normalizeConfig({entity,forecast_mode:"daily",time_zone_mode:"custom",time_zone:"America/New_York"});
  const queued = [];
  card._hass = {config:{time_zone:"America/New_York"},states:{[entity]:{state:"sunny",attributes:{temperature_unit:"°F",supported_features:3}}},
    connection:{sendMessagePromise:message=>new Promise(resolve=>queued.push({message,resolve}))}};
  const row = (datetime, temperature, humidity, dew_point) => ({datetime,temperature,templow:temperature-12,humidity,dew_point,condition:"sunny"});
  card._forecasts={hourly:[],daily:[row("2026-01-07",61,20,40),row(today,72,80,54)],twice_daily:[]};
  const strip={innerHTML:"",classList:{toggle(){}}},timeline={innerHTML:""},humidity={textContent:""},dew={textContent:""};
  const nodes={".daily-strip":strip,".hourly-left":timeline,'[data-forecast-stat="humidity"]':humidity,'[data-forecast-stat="dewpoint"]':dew};
  card.shadowRoot.querySelector=s=>nodes[s]||null;
  let renders=0;card._render=()=>{renders++};
  const map={};card._radarMap=map;card._radarIndex=1;card._radarPlaying=false;
  card._forecastDay="2026-01-07";
  card._updateClock(new Date("2026-01-08T05:00:00Z"));
  assert.equal(humidity.textContent,"80%");assert.match(dew.textContent,/54/);
  const older = queued.splice(0);assert.equal(older.length,2);
  const newest = card._loadForecasts(entity,today);
  const newer = queued.splice(0);assert.equal(newer.length,2);
  const finish = (items,daily,hour) => {for(const {message,resolve} of items) resolve({response:{[entity]:{forecast:message.service_data.type==="daily"?[daily]:[hour]}}});};
  finish(newer,row(today,79,95,62),{datetime:"2026-01-08T13:00:00Z",temperature:75,condition:"sunny"});
  await newest;
  finish(older,row(today,36,34,32),{datetime:"2026-01-08T13:00:00Z",temperature:33,condition:"rainy"});
  await new Promise(setImmediate);
  assert.match(strip.innerHTML,/79/);assert.match(timeline.innerHTML,/75/);
  assert.equal(humidity.textContent,"95%");assert.match(dew.textContent,/62/);
  assert.equal(renders,0);assert.equal(card._radarMap,map);assert.equal(card._radarIndex,1);assert.equal(card._radarPlaying,false);
}
