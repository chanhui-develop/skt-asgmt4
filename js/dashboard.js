// ==============================
// dashboard.js
// Dashboard UI Renderer
// ==============================

import {
    STATUS,
    ERROR_CODE,
    WEATHER_ICON
} from "./constants.js";

function setText(id, value) {

    const element = document.getElementById(id);

    if (!element) return;

    element.textContent = value;

}

function getWeatherIcon(code) {

    return WEATHER_ICON[code] || "🌍";

}

export function renderWeather(data) {

    setText(
        "temperature",
        data.temperature
    );

    setText(
        "weatherDescription",
        `${getWeatherIcon(data.weatherCode)} ${data.weatherDescription}`
    );

    setText(
        "apparentTemperature",
        data.apparentTemperature
    );

    setText(
        "windSpeed",
        data.windSpeed
    );

    setText(
        "sourceName",
        data.source
    );

    setText(
        "sourceTime",
        data.sourceTime
    );

    setText(
        "fetchTime",
        data.fetchTime
    );

    setText(
        "timeZone",
        data.timezone
    );

}

export function renderStatus(

    status = STATUS.FRESH,
    errorCode = ERROR_CODE.NONE,
    message = "Ready"

) {

    const badge = document.getElementById("statusBadge");

    if (!badge) return;

    badge.textContent = status;

    badge.className = "";

    switch (status) {

        case STATUS.FRESH:

            badge.textContent = "🟢 Fresh";
            badge.classList.add("success");
            break;

        case STATUS.STALE:

            badge.textContent = "🟡 Stale";
            badge.classList.add("warning");
            break;

        case STATUS.LOADING:

            badge.textContent = "🔵 Loading";
            break;

        case STATUS.ERROR:

            badge.textContent = "🔴 Error";
            badge.classList.add("error");
            break;

    }

    setText(
        "errorCode",
        errorCode
    );

    setText(
        "statusMessage",
        message
    );

}

export function renderLastSuccess(data) {

    setText(
        "lastTemperature",
        `${data.temperature} °C`
    );

    setText(
        "lastDate",
        data.fetchTime
    );

    setText(
        "lastStatus",
        STATUS.FRESH
    );

}

export function renderDailyChange(change) {

    const element =
        document.getElementById("dailyChange");

    if (!element) return;

    if (change === null || change === undefined) {

        element.textContent = "--";

        element.className = "";

        return;

    }

    if (change > 0) {

        element.textContent =
            `▲ +${change.toFixed(1)} °C`;

        element.className = "success";

    }

    else if (change < 0) {

        element.textContent =
            `▼ ${change.toFixed(1)} °C`;

        element.className = "error";

    }

    else {

        element.textContent =
            "0.0 °C";

        element.className = "";

    }

}

export function renderHistory(history) {

    const tbody =
        document.getElementById("historyTable");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (!history.length) {

        tbody.innerHTML = `

            <tr>

                <td colspan="2">

                    No history

                </td>

            </tr>

        `;

        return;

    }

    history.forEach(item => {

        tbody.innerHTML += `

            <tr>

                <td>${item.date}</td>

                <td>${item.temperature} °C</td>

            </tr>

        `;

    });

}

export function clearDashboard() {

    setText("temperature", "--");

    setText("weatherDescription", "--");

    setText("apparentTemperature", "--");

    setText("windSpeed", "--");

    setText("sourceTime", "--");

    setText("fetchTime", "--");

    setText("dailyChange", "--");

    setText("lastTemperature", "--");

    setText("lastDate", "--");

    renderStatus();

    renderHistory([]);

}