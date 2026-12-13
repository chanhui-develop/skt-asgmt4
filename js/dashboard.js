// =======================================================
// dashboard.js
// SKT ALEPH Assignment 4
// Dashboard Renderer
// =======================================================


import {
    DISPLAY,
    STATUS,
    ERROR,
    COLOR
} from "./constants.js";


import {
    formatDateTime,
    formatTemperature
} from "./utils.js";



// =======================================================
// DOM Helper
// =======================================================


function $(id) {

    return document.getElementById(id);

}



function setText(

    id,

    value

) {


    const element = $(id);


    if (!element) {

        return;

    }


    element.textContent =

        value ??
        DISPLAY.EMPTY;

}





// =======================================================
// Current Reading
// =======================================================


export function renderCurrent(

    reading

) {


    if (!reading) {


        setText(
            "temperature",
            DISPLAY.EMPTY
        );


        setText(
            "weatherDescription",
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

        formatTemperature(

            reading.normalized_value

        )

    );



    setText(

        "weatherDescription",

        reading.weather_description

    );



    setText(

        "normalizedValue",

        reading.normalized_value

    );



    setText(

        "unit",

        reading.unit

    );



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


export function renderStatus(

    status

) {


    const badge =
        $("statusBadge");



    if (!badge || !status) {

        return;

    }



    badge.className = "";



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


        [ERROR.NONE]:

            "Ready",


        [ERROR.TIMEOUT]:

            "Timeout occurred.",


        [ERROR.AUTH]:

            "Authorization failed.",


        [ERROR.RATE_LIMIT]:

            "Rate limit exceeded.",


        [ERROR.OFFLINE]:

            "Offline.",


        [ERROR.SCHEMA]:

            "Schema error."

    };



    setText(

        "statusMessage",

        messages[status.errorCode]

        ??

        "Unknown"

    );

}





// =======================================================
// Daily Change
// =======================================================


export function renderDailyChange(

    comparison

) {


    const element =
        $("dailyChange");



    if (!element) {

        return;

    }



    if (

        !comparison

        ||

        comparison.state !== "comparable"

    ) {


        element.textContent =
            "Daily Change: insufficient data";


        return;

    }




    const sign =

        comparison.direction === "increase"

            ? "+"

            : comparison.direction === "decrease"

            ? "-"

            : "";



    element.textContent =

        `Daily Change: ${sign}${comparison.magnitude}${comparison.unit}`;

}





// =======================================================
// History
// =======================================================


export function renderHistory(

    history

) {


    const table =
        $("historyTable");



    if (!table) {

        return;

    }



    table.innerHTML = "";



    if (

        !history

        ||

        history.length === 0

    ) {


        table.innerHTML = `

            <tr>

                <td colspan="2">

                    No history

                </td>

            </tr>

        `;


        return;

    }




    history

        .slice()

        .reverse()

        .forEach(row => {


            const tr =
                document.createElement(
                    "tr"
                );



            tr.innerHTML = `

                <td>
                    ${row.recordDate}
                </td>

                <td>
                    ${formatTemperature(row.temperature)} °C
                </td>

            `;



            table.appendChild(tr);


        });

}





// =======================================================
// Last Success
// =======================================================


export function renderLastSuccess(

    reading

) {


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

        `${formatTemperature(reading.normalized_value)} °C`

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



    setText(

        "lastStatus",

        "Fresh"

    );

}





// =======================================================
// Render All
// =======================================================


export function renderDashboard(

    state

) {


    renderCurrent(

        state.currentReading

    );


    renderStatus(

        state.status

    );


    renderDailyChange(

        state.comparison

    );


    renderHistory(

        state.history

    );


    renderLastSuccess(

        state.lastSuccess

    );

}