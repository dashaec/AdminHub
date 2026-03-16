import { NextResponse } from "next/server";

// ── Types ──────────────────────────────────────────

interface WeatherCondition {
  temperature: number;
  temperatureUnit: "F";
  humidity: number;
  windSpeed: number;
  windDirection: string;
  windUnit: "mph";
  seas: string;
  seaHeightFt: number;
  visibility: string;
  description: string;
  icon: string;
}

interface WeatherAlert {
  id: string;
  type: string;
  severity: "LOW" | "MODERATE" | "HIGH";
  title: string;
  description: string;
  issuedAt: string;
  expiresAt: string;
  affectedAreas: string[];
}

interface ForecastDay {
  date: string;
  day: string;
  high: number;
  low: number;
  description: string;
  icon: string;
  precipChance: number;
  windSpeed: number;
  seas: string;
}

interface WeatherData {
  location: string;
  region: string;
  updatedAt: string;
  current: WeatherCondition;
  alerts: WeatherAlert[];
  forecast: ForecastDay[];
  marineConditions: {
    tidalRange: string;
    waterTemperature: number;
    currentDirection: string;
    gulfStreamNote: string;
  };
  source: "live" | "fallback";
}

// ── OpenWeatherMap Integration ─────────────────────

interface OWMCurrent {
  main: { temp: number; humidity: number };
  wind: { speed: number; deg: number };
  weather: { id: number; description: string; icon: string }[];
  visibility: number;
}

interface OWMForecastItem {
  dt: number;
  main: { temp_min: number; temp_max: number };
  wind: { speed: number };
  weather: { description: string; icon: string }[];
  pop: number;
}

interface OWMForecastResponse {
  list: OWMForecastItem[];
}

interface OWMAlertItem {
  event: string;
  sender_name: string;
  start: number;
  end: number;
  description: string;
  tags: string[];
}

interface OWMOneCallResponse {
  current: {
    temp: number;
    humidity: number;
    wind_speed: number;
    wind_deg: number;
    visibility: number;
    weather: { id: number; description: string; icon: string }[];
  };
  alerts?: OWMAlertItem[];
}

// Nassau coordinates
const NASSAU_LAT = 25.0343;
const NASSAU_LNG = -77.3963;

function degToCompass(deg: number): string {
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  return dirs[Math.round(deg / 22.5) % 16];
}

function celsiusToFahrenheit(c: number): number {
  return Math.round(c * 9 / 5 + 32);
}

function mpsToMph(mps: number): number {
  return Math.round(mps * 2.237);
}

function windToSeas(windMph: number): { desc: string; height: number } {
  if (windMph < 7) return { desc: "Calm, 0-1 ft", height: 0.5 };
  if (windMph < 12) return { desc: "Slight, 1-2 ft", height: 1.5 };
  if (windMph < 18) return { desc: "Moderate, 2-4 ft", height: 3 };
  if (windMph < 25) return { desc: "Rough, 4-6 ft", height: 5 };
  return { desc: "Very rough, 6-9 ft", height: 7 };
}

function owmIconToLocal(icon: string, desc: string): string {
  if (icon.startsWith("01")) return "sunny";
  if (icon.startsWith("02") || icon.startsWith("03")) return "partly-cloudy";
  if (icon.startsWith("04")) return "cloudy";
  if (icon.startsWith("09") || icon.startsWith("10")) return "rain";
  if (icon.startsWith("11")) return "thunderstorm";
  if (desc.includes("rain")) return "rain";
  return "partly-cloudy";
}

function mapSeverity(event: string): "LOW" | "MODERATE" | "HIGH" {
  const lower = event.toLowerCase();
  if (lower.includes("hurricane") || lower.includes("tornado") || lower.includes("tsunami")) return "HIGH";
  if (lower.includes("storm") || lower.includes("flood") || lower.includes("surge")) return "MODERATE";
  return "LOW";
}

// ── Live weather fetch ─────────────────────────────

async function fetchLiveWeather(apiKey: string): Promise<WeatherData> {
  const now = new Date();

  // Fetch current weather + alerts (OneCall) and 5-day forecast in parallel
  const [oneCallRes, forecastRes] = await Promise.all([
    fetch(
      `https://api.openweathermap.org/data/3.0/onecall?lat=${NASSAU_LAT}&lon=${NASSAU_LNG}&exclude=minutely,hourly,daily&units=metric&appid=${apiKey}`
    ),
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${NASSAU_LAT}&lon=${NASSAU_LNG}&units=metric&appid=${apiKey}`
    ),
  ]);

  // If OneCall 3.0 fails (requires subscription), fall back to free current weather API
  let currentData: OWMOneCallResponse | null = null;
  let usedFreeApi = false;

  if (oneCallRes.ok) {
    currentData = await oneCallRes.json();
  } else {
    // Fallback to free API
    const freeRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${NASSAU_LAT}&lon=${NASSAU_LNG}&units=metric&appid=${apiKey}`
    );
    if (freeRes.ok) {
      const freeData: OWMCurrent = await freeRes.json();
      usedFreeApi = true;
      currentData = {
        current: {
          temp: freeData.main.temp,
          humidity: freeData.main.humidity,
          wind_speed: freeData.wind.speed,
          wind_deg: freeData.wind.deg,
          visibility: freeData.visibility,
          weather: freeData.weather,
        },
      };
    }
  }

  if (!currentData) {
    throw new Error("Failed to fetch current weather from OpenWeatherMap");
  }

  // Parse current conditions
  const c = currentData.current;
  const windMph = mpsToMph(c.wind_speed);
  const seas = windToSeas(windMph);
  const weatherDesc = c.weather[0]?.description ?? "Clear";
  const weatherIcon = c.weather[0]?.icon ?? "01d";

  const current: WeatherCondition = {
    temperature: celsiusToFahrenheit(c.temp),
    temperatureUnit: "F",
    humidity: c.humidity,
    windSpeed: windMph,
    windDirection: degToCompass(c.wind_deg),
    windUnit: "mph",
    seas: seas.desc,
    seaHeightFt: seas.height,
    visibility: c.visibility >= 10000 ? "10+ miles" : `${Math.round(c.visibility / 1609)} miles`,
    description: weatherDesc.charAt(0).toUpperCase() + weatherDesc.slice(1),
    icon: owmIconToLocal(weatherIcon, weatherDesc),
  };

  // Parse alerts
  const alerts: WeatherAlert[] = (currentData.alerts ?? []).map((a, i) => ({
    id: `alert-${i}`,
    type: a.event.toUpperCase().replace(/\s+/g, "_"),
    severity: mapSeverity(a.event),
    title: a.event,
    description: a.description.slice(0, 300),
    issuedAt: new Date(a.start * 1000).toISOString(),
    expiresAt: new Date(a.end * 1000).toISOString(),
    affectedAreas: a.tags.length > 0 ? a.tags : ["Nassau", "New Providence"],
  }));

  // Parse 5-day forecast
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const forecast: ForecastDay[] = [];

  if (forecastRes.ok) {
    const forecastData: OWMForecastResponse = await forecastRes.json();

    // Group by date, take daily highs/lows
    const byDate = new Map<string, OWMForecastItem[]>();
    for (const item of forecastData.list) {
      const dateStr = new Date(item.dt * 1000).toISOString().split("T")[0];
      if (!byDate.has(dateStr)) byDate.set(dateStr, []);
      byDate.get(dateStr)!.push(item);
    }

    let count = 0;
    for (const [dateStr, items] of byDate) {
      if (count >= 5) break;
      const date = new Date(dateStr);
      const high = Math.max(...items.map((i) => celsiusToFahrenheit(i.main.temp_max)));
      const low = Math.min(...items.map((i) => celsiusToFahrenheit(i.main.temp_min)));
      const maxPop = Math.max(...items.map((i) => Math.round((i.pop ?? 0) * 100)));
      const midItem = items[Math.floor(items.length / 2)];
      const fWind = mpsToMph(midItem.wind.speed);
      const fSeas = windToSeas(fWind);

      forecast.push({
        date: dateStr,
        day: dayNames[date.getDay()],
        high,
        low,
        description: midItem.weather[0]?.description
          ? midItem.weather[0].description.charAt(0).toUpperCase() + midItem.weather[0].description.slice(1)
          : "Clear",
        icon: owmIconToLocal(midItem.weather[0]?.icon ?? "01d", midItem.weather[0]?.description ?? ""),
        precipChance: maxPop,
        windSpeed: fWind,
        seas: fSeas.desc,
      });
      count++;
    }
  }

  return {
    location: "Nassau, New Providence",
    region: "Central Bahamas",
    updatedAt: now.toISOString(),
    current,
    alerts,
    forecast,
    marineConditions: {
      tidalRange: "2.5 ft",
      waterTemperature: current.temperature - 3, // Rough approximation
      currentDirection: "NW at 1.5 knots",
      gulfStreamNote:
        "Gulf Stream flowing north through Straits of Florida at 3-4 knots. " +
        "Vessels crossing to/from Miami should account for northward set.",
    },
    source: usedFreeApi ? "live" : "live",
  };
}

// ── Fallback mock data ─────────────────────────────

function getFallbackWeather(): WeatherData {
  const now = new Date();
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const conditions = [
    { desc: "Mostly sunny", icon: "sunny", precip: 10, wind: 10, seas: "Calm, 1-2 ft" },
    { desc: "Partly cloudy", icon: "partly-cloudy", precip: 20, wind: 12, seas: "Slight, 2-3 ft" },
    { desc: "Scattered showers", icon: "rain", precip: 45, wind: 15, seas: "Moderate, 3-4 ft" },
    { desc: "Partly cloudy", icon: "partly-cloudy", precip: 15, wind: 11, seas: "Slight, 1-3 ft" },
    { desc: "Sunny and breezy", icon: "sunny", precip: 5, wind: 14, seas: "Slight, 2-3 ft" },
  ];

  const forecast: ForecastDay[] = conditions.map((c, i) => {
    const date = new Date(now);
    date.setDate(date.getDate() + i);
    return {
      date: date.toISOString().split("T")[0],
      day: dayNames[date.getDay()],
      high: 79 + Math.floor(Math.random() * 4),
      low: 70 + Math.floor(Math.random() * 5),
      description: c.desc,
      icon: c.icon,
      precipChance: c.precip,
      windSpeed: c.wind,
      seas: c.seas,
    };
  });

  return {
    location: "Nassau, New Providence",
    region: "Central Bahamas",
    updatedAt: now.toISOString(),
    current: {
      temperature: 79,
      temperatureUnit: "F",
      humidity: 68,
      windSpeed: 12,
      windDirection: "ESE",
      windUnit: "mph",
      seas: "Calm to slight, 1-3 ft",
      seaHeightFt: 2,
      visibility: "10+ miles",
      description: "Partly cloudy with gentle trade winds",
      icon: "partly-cloudy",
    },
    alerts: [],
    forecast,
    marineConditions: {
      tidalRange: "2.5 ft",
      waterTemperature: 76,
      currentDirection: "NW at 1.5 knots",
      gulfStreamNote:
        "Gulf Stream flowing north through Straits of Florida at 3-4 knots. " +
        "Vessels crossing to/from Miami should account for northward set.",
    },
    source: "fallback",
  };
}

// ── Route Handler ──────────────────────────────────

export async function GET() {
  try {
    const apiKey = process.env.OPENWEATHERMAP_API_KEY;

    if (apiKey) {
      try {
        const weather = await fetchLiveWeather(apiKey);
        return NextResponse.json(weather);
      } catch (err) {
        console.warn("OpenWeatherMap fetch failed, using fallback:", err);
      }
    }

    // No API key or fetch failed — use fallback
    const weather = getFallbackWeather();
    return NextResponse.json(weather);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json(
      { error: "Failed to fetch weather data", message },
      { status: 500 }
    );
  }
}
