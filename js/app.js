// =======================================================
// app.js
// SKT ALEPH Assignment 4
// Main Controller
// =======================================================


import {

    fetchWeather

} from "./api.js";


import {

    loadAppState,
    saveAppState,
    saveLastSuccess

} from "./storage.js";


import {

    runFixture

} from "./fixture.js";


import {

    applySuccessfulReading,
    applyError

} from "./adapter.js";


import {

    renderWeather,
    renderStatus,
    renderHistory,
    renderDailyChange,
    renderLastSuccess

} from "./dashboard.js";


import {

    createFixture

} from "./fixture.js";



import {

    FIXTURE,
    ERROR

} from "./constants.js";






// =======================================================
// State
// =======================================================


let state = loadAppState();







// =======================================================
// Weather → Adapter Normalize
// =======================================================


function normalizeWeather(

    data

){


    return {


        signal_id:

            "seoul_temperature",



        normalized_value:

            Number(data.temperature),



        unit:

            "°C",



        source_name:

            data.source,



        source_url:

            "https://open-meteo.com/",



        source_time:

            data.sourceTime,



        fetched_at:

            new Date().toISOString(),



        record_timezone:

            "Asia/Seoul",



        record_date:

            new Intl.DateTimeFormat(

                "en",

                {

                    timeZone:"Asia/Seoul",

                    year:"numeric",

                    month:"2-digit",

                    day:"2-digit"

                }

            )

            .format(
                new Date()
            )

            .replaceAll("/","-")


    };


}







// =======================================================
// Render
// =======================================================


function updateDashboard(){


    const reading =

        state.current_reading;



    if(reading){


        renderWeather({


            temperature:

                reading.normalized_value,



            weatherDescription:

                "Weather",



            source:

                reading.source_name,



            sourceTime:

                reading.source_time,



            fetchTime:

                reading.fetched_at,



            timezone:

                reading.record_timezone


        });


    }



    renderStatus(

        state.status.freshness,

        state.status.error_code,

        state.last_run?.outcome || "ready"

    );



    renderHistory(

        state.daily_readings.map(item=>({


            date:

                item.record_date,



            temperature:

                item.normalized_value


        }))

    );



    renderDailyChange(

        state.last_delta

    );



    renderLastSuccess(

        state.last_success

    );


}







// =======================================================
// Real API Refresh
// =======================================================


async function refresh(){


    renderStatus(

        "loading",

        "none",

        "Fetching..."

    );



    try{


        const weather =

            await fetchWeather();



        const reading =

            normalizeWeather(
                weather
            );



        state =

            applySuccessfulReading(

                state,

                reading

            );



        state.last_success = reading;



        saveAppState(
            state
        );


        saveLastSuccess(
            reading
        );


        updateDashboard();


    }

    catch(error){


        console.error(error);



        state =

            applyError(

                state,

                ERROR.SCHEMA

            );


        saveAppState(
            state
        );


        updateDashboard();


    }


}








// =======================================================
// Fixture Runner
// =======================================================


async function executeFixture(

    id

){


    try{


        const fixture =

            await createFixture(id);



        state =

            runFixture(

                state,

                fixture

            );



        saveAppState(
            state
        );



        if(

            state.current_reading

        ){

            saveLastSuccess(

                state.current_reading

            );

        }



        updateDashboard();


    }

    catch(error){


        console.error(error);


    }


}








// =======================================================
// Event Binding
// =======================================================


function bindEvents(){


    document

        .getElementById(
            "refreshButton"
        )

        ?.addEventListener(

            "click",

            refresh

        );





    const buttons = {


        normalButton:

            FIXTURE.NORMAL_D1_A,


        timeoutButton:

            FIXTURE.TIMEOUT,


        unauthorizedButton:

            FIXTURE.AUTH401,


        rateLimitButton:

            FIXTURE.RATE429,


        offlineButton:

            FIXTURE.OFFLINE,


        schemaButton:

            FIXTURE.SCHEMA_BREAK,


        recoverButton:

            FIXTURE.RECOVER_D2


    };



    Object.entries(buttons)

    .forEach(([element,id])=>{


        document

        .getElementById(element)

        ?.addEventListener(

            "click",

            ()=>executeFixture(id)

        );


    });


}







// =======================================================
// Init
// =======================================================


function init(){


    updateDashboard();


    bindEvents();


}



init();