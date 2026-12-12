// ==============================
// api.js
// Open-Meteo API Module
// ==============================

import {
    API_BASE_URL,
    LATITUDE,
    LONGITUDE,
    TIMEZONE,
    SOURCE_NAME
} from "./constants.js";

const WEATHER_CODES = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing Rime Fog",
    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",
    56: "Freezing Drizzle",
    57: "Heavy Freezing Drizzle",
    61: "Slight Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    66: "Freezing Rain",
    67: "Heavy Freezing Rain",
    71: "Slight Snow",
    73: "Moderate Snow",
    75: "Heavy Snow",
    77: "Snow Grains",
    80: "Rain Shower",
    81: "Heavy Rain Shower",
    82: "Violent Rain Shower",
    85: "Snow Shower",
    86: "Heavy Snow Shower",
    95: "Thunderstorm",
    96: "Thunderstorm With Hail",
    99: "Heavy Thunderstorm With Hail"
};

function buildURL() {

    const params = new URLSearchParams({

        latitude: LATITUDE,
        longitude: LONGITUDE,

        current: [
            "temperature_2m",
            "apparent_temperature",
            "weather_code",
            "wind_speed_10m"
        ].join(","),

        timezone: TIMEZONE

    });

    return `${API_BASE_URL}?${params.toString()}`;

}

function getWeatherDescription(code) {

    return WEATHER_CODES[code] || "Unknown";

}

function createFetchTime() {

    return new Date().toLocaleString("ko-KR", {

        timeZone: TIMEZONE

    });

}

export async function fetchWeather() {

    const response = await fetch(buildURL());

    if (!response.ok) {

        throw new Error(`HTTP ${response.status}`);

    }

    const json = await response.json();

    if (!json.current) {

        throw new Error("Invalid API Response");

    }

    return {

        source: SOURCE_NAME,

        sourceTime: json.current.time,

        fetchTime: createFetchTime(),

        timezone: TIMEZONE,

        temperature: json.current.temperature_2m,

        apparentTemperature: json.current.apparent_temperature,

        windSpeed: json.current.wind_speed_10m,

        weatherCode: json.current.weather_code,

        weatherDescription: getWeatherDescription(

            json.current.weather_code

        )

    };

}