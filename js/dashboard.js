// =======================================================
// dashboard.js
// SKT ALEPH Assignment 4
// Dashboard Renderer
// =======================================================


import {

    STATUS,
    ERROR,
    WEATHER

} from "./constants.js";





// =======================================================
// DOM Helper
// =======================================================


function setText(
    id,
    value
){

    const element =
        document.getElementById(id);


    if(element){

        element.textContent =
            value ?? "-";

    }

}







// =======================================================
// Weather Icon
// =======================================================


function getWeatherText(
    code
){

    return (

        WEATHER[code]
        ??
        "Unknown"

    );

}






// =======================================================
// Current Weather
// =======================================================


export function renderWeather(
    data
){


    if(!data){

        return;

    }





    setText(

        "temperature",

        data.temperature

    );





    setText(

        "weatherDescription",

        getWeatherText(
            data.weatherCode
        )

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

        data.source_name

    );





    setText(

        "sourceTime",

        data.source_time

    );





    setText(

        "fetchTime",

        data.fetched_at

    );





    setText(

        "timeZone",

        data.record_timezone

    );


}









// =======================================================
// Status
// =======================================================


export function renderStatus(

    status = {

        freshness:
            STATUS.FRESH,

        error_code:
            ERROR.NONE

    }

){


    const badge =
        document.getElementById(
            "statusBadge"
        );



    if(!badge){

        return;

    }





    badge.className = "";





    if(
        status.freshness
        ===
        STATUS.FRESH
    ){


        badge.textContent =
            "🟢 Fresh";


        badge.classList.add(
            "success"
        );


    }

    else{


        badge.textContent =
            "🟡 Stale";


        badge.classList.add(
            "warning"
        );


    }





    setText(

        "errorCode",

        status.error_code

    );





    setText(

        "statusMessage",

        getStatusMessage(
            status.error_code
        )

    );


}








// =======================================================
// Error Message
// =======================================================


function getStatusMessage(
    code
){

    switch(code){


        case ERROR.TIMEOUT:

            return "Request timeout. Retry required.";



        case ERROR.AUTH:

            return "External source rejected request.";



        case ERROR.RATE_LIMIT:

            return "API rate limit exceeded.";



        case ERROR.OFFLINE:

            return "Network unavailable.";



        case ERROR.SCHEMA:

            return "Response format changed.";



        case ERROR.NONE:

            return "Data updated successfully.";



        default:

            return "Unknown status.";

    }

}








// =======================================================
// Last Success
// =======================================================


export function renderLastSuccess(
    reading
){


    if(!reading){


        setText(
            "lastTemperature",
            "-"
        );


        setText(
            "lastDate",
            "-"
        );


        setText(
            "lastStatus",
            "-"
        );


        return;

    }






    setText(

        "lastTemperature",

        `${reading.normalized_value} ${reading.unit}`

    );





    setText(

        "lastDate",

        reading.fetched_at

    );





    setText(

        "lastStatus",

        "Fresh"

    );


}









// =======================================================
// History
// =======================================================


export function renderHistory(
    history = []
){


    const tbody =
        document.getElementById(
            "historyTable"
        );



    if(!tbody){

        return;

    }





    tbody.innerHTML = "";





    if(history.length === 0){


        tbody.innerHTML = `

            <tr>

                <td colspan="2">

                    No history

                </td>

            </tr>

        `;


        return;

    }






    history.forEach(

        item => {


            tbody.innerHTML += `

                <tr>

                    <td>

                        ${item.record_date}

                    </td>


                    <td>

                        ${item.normalized_value}
                        ${item.unit}

                    </td>

                </tr>

            `;


        }

    );


}









// =======================================================
// Daily Change
// =======================================================


export function renderDailyChange(
    delta
){


    const element =
        document.getElementById(
            "dailyChange"
        );



    if(!element){

        return;

    }





    element.className = "";





    if(
        delta === null
        ||
        delta === undefined
    ){


        element.textContent =
            "-";


        return;

    }






    if(delta > 0){


        element.textContent =

            `▲ +${delta.toFixed(1)} °C`;


        element.classList.add(
            "success"
        );


    }

    else if(delta < 0){


        element.textContent =

            `▼ ${delta.toFixed(1)} °C`;


        element.classList.add(
            "error"
        );


    }

    else{


        element.textContent =
            "0.0 °C";


    }


}








// =======================================================
// Initialize
// =======================================================


export function initializeDashboard(
    state
){


    if(!state){

        return;

    }





    renderHistory(

        state.daily_readings
        ??
        state.history
        ??
        []

    );





    renderLastSuccess(

        state.last_success

    );





    renderStatus(

        state.status

    );





    renderDailyChange(

        state.last_delta

    );


}







// =======================================================
// Clear
// =======================================================


export function clearDashboard(){


    const ids = [

        "temperature",

        "weatherDescription",

        "apparentTemperature",

        "windSpeed",

        "sourceName",

        "sourceTime",

        "fetchTime",

        "timeZone",

        "lastTemperature",

        "lastDate",

        "lastStatus",

        "dailyChange"

    ];





    ids.forEach(

        id =>

        setText(
            id,
            "-"
        )

    );





    renderHistory([]);





    renderStatus({

        freshness:
            STATUS.FRESH,

        error_code:
            ERROR.NONE

    });


}