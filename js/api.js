// =======================================================
// api.js
// SKT ALEPH Assignment 4
// Open-Meteo API
// =======================================================

import {
    API,
    PROJECT,
    WEATHER
} from "./constants.js";

import {
    getKSTDate,
    formatDateTime
} from "./utils.js";

// =======================================================
// Build API URL
// =======================================================

function buildURL() {

    const params = new URLSearchParams({

        latitude: API.LATITUDE,

        longitude: API.LONGITUDE,

        current: API.CURRENT_FIELDS.join(","),

        timezone: API.TIMEZONE

    });

    return `${API.BASE_URL}?${params.toString()}`;

}

// =======================================================
// Validate API Response
// =======================================================

function validateResponse(json) {

    if (!json) {

        throw new Error("Empty response");

    }

    if (!json.current) {

        throw new Error("Missing current field");

    }

    if (typeof json.current.temperature_2m !== "number") {

        throw new Error("temperature_2m missing");

    }

    if (typeof json.current.weather_code !== "number") {

        throw new Error("weather_code missing");

    }

}

// =======================================================
// Normalize Response
// =======================================================

function normalize(json) {

    const fetchedAt = new Date().toISOString();

    return {

        signal_id: "seoul-temperature",

        normalized_value: json.current.temperature_2m,

        unit: API.UNIT,

        source_name: API.SOURCE_NAME,

        source_url: API.SOURCE_URL,

        source_time: json.current.time,

        fetched_at: fetchedAt,

        record_timezone: PROJECT.TIMEZONE,

        record_date: getKSTDate(fetchedAt),

        weather_code: json.current.weather_code,

        weather_description:

            WEATHER[json.current.weather_code] ||

            "Unknown"

    };

}

// =======================================================
// Fetch Weather
// =======================================================

export async function fetchWeather() {

    const response = await fetch(buildURL());

    if (!response.ok) {

        throw new Error(`HTTP ${response.status}`);

    }

    const json = await response.json();

    validateResponse(json);

    return normalize(json);

}

// =======================================================
// Display Model
// dashboard 전용
// =======================================================

export function createDisplayData(reading) {

    if (!reading) {

        return null;

    }

    return {

        temperature: reading.normalized_value,

        weatherDescription: reading.weather_description,

        weatherCode: reading.weather_code,

        source: reading.source_name,

        sourceTime: formatDateTime(

            reading.source_time

        ),

        fetchTime: formatDateTime(

            reading.fetched_at

        ),

        timezone: reading.record_timezone,

        normalizedValue:

            reading.normalized_value,

        unit:

            reading.unit,

        date:

            reading.record_date

    };

}