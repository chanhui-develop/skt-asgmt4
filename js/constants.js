// ==============================
// constants.js
// Project Constants
// ==============================

// ---------- API ----------

export const API_BASE_URL =
    "https://api.open-meteo.com/v1/forecast";

// ---------- Location ----------

export const CITY_NAME = "Seoul";

export const COUNTRY_NAME = "South Korea";

export const LATITUDE = 37.5665;

export const LONGITUDE = 126.9780;

// ---------- Time ----------

export const TIMEZONE = "Asia/Seoul";

// ---------- Source ----------

export const SOURCE_NAME = "Open-Meteo";

// ---------- Status ----------

export const STATUS = {

    FRESH: "Fresh",

    STALE: "Stale",

    LOADING: "Loading",

    ERROR: "Error"

};

// ---------- Error Code ----------

export const ERROR_CODE = {

    NONE: "none",

    TIMEOUT: "timeout",

    UNAUTHORIZED: "401/403",

    RATE_LIMIT: "429",

    OFFLINE: "offline",

    SCHEMA: "schema"

};

// ---------- Local Storage ----------

export const STORAGE_KEY = {

    LAST_SUCCESS: "weather-last-success",

    DAILY_HISTORY: "weather-daily-history"

};

// ---------- Weather Icons ----------

export const WEATHER_ICON = {

    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",

    45: "🌫️",
    48: "🌫️",

    51: "🌦️",
    53: "🌦️",
    55: "🌧️",

    56: "🌧️",
    57: "🌧️",

    61: "🌧️",
    63: "🌧️",
    65: "🌧️",

    66: "🌨️",
    67: "🌨️",

    71: "❄️",
    73: "❄️",
    75: "❄️",
    77: "❄️",

    80: "🌦️",
    81: "🌧️",
    82: "⛈️",

    85: "🌨️",
    86: "❄️",

    95: "⛈️",
    96: "⛈️",
    99: "⛈️"

};

// ---------- Default Dashboard Data ----------

export const DEFAULT_WEATHER = {

    source: SOURCE_NAME,

    sourceTime: "--",

    fetchTime: "--",

    timezone: TIMEZONE,

    temperature: "--",

    apparentTemperature: "--",

    windSpeed: "--",

    weatherCode: null,

    weatherDescription: "--"

};