// =======================================================
// dashboard.js
// SKT ALEPH Assignment 4
// External Data Monitoring Dashboard Renderer
// =======================================================

import {
    DISPLAY,
    STATUS,
    ERROR,
    COLOR
} from "./constants.js";

import {
    formatDateTime
} from "./utils.js";

// =======================================================
// DOM Helper
// =======================================================

function $(id) {

    return document.getElementById(id);

}


function setText(id, value) {

    const element = $(id);

    if (!element) return;

    element.textContent =
        value ?? DISPLAY.EMPTY;

}


// =======================================================
// Current Data
// =======================================================

export function renderCurrent(reading) {


    if (!reading) {

        setText(
            "temperature",
            DISPLAY.EMPTY
        );

        setText(
            "normalizedValue",
            DISPLAY.EMPTY
        );

        setText(
            "unit",
            DISPLAY.EMPTY
        );

        return;

    }



    setText(

        "temperature",

        reading.normalized_value

    );


    setText(

        "normalizedValue",

        reading.normalized_value

    );


    setText(

        "unit",

        reading.unit

    );

}



// =======================================================
// Source Information
// =======================================================

export function renderSource(reading) {


    if (!reading) {

        setText(
            "sourceName",
            DISPLAY.EMPTY
        );

        setText(
            "sourceTime",
            DISPLAY.EMPTY
        );

        setText(
            "fetchTime",
            DISPLAY.EMPTY
        );

        setText(
            "timeZone",
            DISPLAY.EMPTY
        );

        return;

    }



    setText(

        "sourceName",

        reading.source_name

    );


    setText(

        "sourceTime",

        formatDateTime(
            reading.source_time
        )

    );


    setText(

        "fetchTime",

        formatDateTime(
            reading.fetched_at
        )

    );


    setText(

        "timeZone",

        reading.record_timezone

    );

}



// =======================================================
// Status
// =======================================================

export function renderStatus(status, lastRun) {


    const badge = $("statusBadge");


    if (!badge) return;



    badge.className = "";



    if (!status) {

        badge.textContent = "Unknown";

        return;

    }



    switch(status.state) {


        case STATUS.FRESH:


            badge.textContent =
                "🟢 Fresh";

            badge.style.background =
                "#dcfce7";

            badge.style.color =
                COLOR.FRESH;

            break;



        case STATUS.STALE:


            badge.textContent =
                "🟡 Stale";


            badge.style.background =
                "#fef3c7";


            badge.style.color =
                COLOR.STALE;


            break;



        default:


            badge.textContent =
                "🔴 Error";


            badge.style.background =
                "#fee2e2";


            badge.style.color =
                COLOR.ERROR;


    }



    setText(

        "errorCode",

        status.errorCode

    );



    const messages = {


        none:

            "Ready",


        timeout:

            "External response timeout.",


        auth:

            "Authorization failed.",


        rate_limit:

            "Rate limit exceeded.",


        offline:

            "Offline state.",


        schema_error:

            "Response schema changed."

    };



    setText(

        "statusMessage",

        messages[status.errorCode] ??

        "Unknown"

    );

}



// =======================================================
// History
// =======================================================

export function renderHistory(history = [], meta = {}) {
    const tbody = $("historyTable");

    if (!tbody) return;

    tbody.innerHTML = "";

    const safeHistory = Array.isArray(history) ? history : [];
    const totalCount =
        typeof meta.totalCount === "number" ? meta.totalCount : safeHistory.length;

    if (!safeHistory.length) {
        const emptyMessage =
            totalCount === 0 ? "No history" : "검색 결과가 없습니다.";

        tbody.innerHTML = `
            <tr>
                <td colspan="2">
                    ${emptyMessage}
                </td>
            </tr>
        `;

        return;
    }

    safeHistory.forEach(row => {
        if (!row) return;

        const tr = document.createElement("tr");

        const recordDate = row.recordDate ?? DISPLAY.EMPTY;
        const normalizedValue =
            row.normalizedValue !== undefined && row.normalizedValue !== null
                ? row.normalizedValue
                : DISPLAY.EMPTY;
        const unit = row.unit ?? "";

        tr.innerHTML = `
            <td>
                ${recordDate}
            </td>
            <td>
                ${normalizedValue}
                ${unit}
            </td>
        `;

        tbody.appendChild(tr);
    });
}


// =======================================================
// Daily Comparison
// =======================================================

export function renderDailyChange(comparison) {


    const element =
        $("dailyChange");


    if (!element) return;



    if (

        !comparison ||

        comparison.state !== "comparable"

    ) {


        element.textContent =
            "전일 대비 데이터 없음";


        return;

    }



    const symbol =

        comparison.direction === "increase"

            ? "▲"

            :

        comparison.direction === "decrease"

            ? "▼"

            :

            "=";



    element.textContent =

        `${symbol} ${comparison.magnitude}${comparison.unit}`;

}



// =======================================================
// Last Success
// =======================================================

export function renderLastSuccess(reading) {


    if (!reading) {


        setText(
            "lastTemperature",
            DISPLAY.EMPTY
        );


        setText(
            "lastNormalized",
            DISPLAY.EMPTY
        );


        setText(
            "lastSource",
            DISPLAY.EMPTY
        );


        setText(
            "lastDate",
            DISPLAY.EMPTY
        );


        return;

    }



    setText(

        "lastTemperature",

        reading.normalized_value

    );


    setText(

        "lastNormalized",

        reading.normalized_value

    );


    setText(

        "lastSource",

        reading.source_name

    );


    setText(

        "lastDate",

        reading.record_date

    );


}