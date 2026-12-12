// ==============================
// app.js
// Application Entry Point
// ==============================

import { fetchWeather } from "./api.js";

import {
    renderWeather,
    renderStatus,
    renderLastSuccess,
    renderDailyChange,
    renderHistory
} from "./dashboard.js";

import {
    STATUS,
    ERROR_CODE
} from "./constants.js";

const refreshButton =
    document.getElementById("refreshButton");

let weatherHistory = [];

// ==============================
// Load Weather
// ==============================

async function loadWeather() {

    try {

        renderStatus(
            STATUS.LOADING,
            ERROR_CODE.NONE,
            "Loading weather data..."
        );

        const weather = await fetchWeather();

        renderWeather(weather);

        renderLastSuccess(weather);

        renderDailyChange(null);

        renderHistory(weatherHistory);

        renderStatus(
            STATUS.FRESH,
            ERROR_CODE.NONE,
            "Weather data updated successfully."
        );

    }

    catch (error) {

        console.error(error);

        let errorCode = ERROR_CODE.NONE;
        let message = "Unknown Error";

        if (!navigator.onLine) {

            errorCode = ERROR_CODE.OFFLINE;
            message = "Internet connection unavailable.";

        }

        else if (error.message.includes("401")) {

            errorCode = ERROR_CODE.UNAUTHORIZED;
            message = "Unauthorized request.";

        }

        else if (error.message.includes("403")) {

            errorCode = ERROR_CODE.UNAUTHORIZED;
            message = "Access forbidden.";

        }

        else if (error.message.includes("429")) {

            errorCode = ERROR_CODE.RATE_LIMIT;
            message = "API rate limit exceeded.";

        }

        else if (
            error.message.includes("Invalid API Response")
        ) {

            errorCode = ERROR_CODE.SCHEMA;
            message = "Unexpected response format.";

        }

        else {

            errorCode = ERROR_CODE.ERROR;
            message = error.message;

        }

        renderStatus(
            STATUS.ERROR,
            errorCode,
            message
        );

    }

}

// ==============================
// Events
// ==============================

refreshButton.addEventListener(

    "click",

    loadWeather

);

// ==============================
// Initialize
// ==============================

window.addEventListener(

    "DOMContentLoaded",

    () => {

        loadWeather();

    }

);