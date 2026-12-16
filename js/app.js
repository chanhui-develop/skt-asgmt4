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
    saveAppState
} from "./storage.js";


import {
    runFixture
} from "./fixture.js";


import {
    applySuccessfulReading,
    applyError,
    resetEvaluationState
} from "./adapter.js";


import {
    renderCurrent,
    renderSource,
    renderStatus,
    renderHistory,
    renderDailyChange,
    renderLastSuccess
} from "./dashboard.js";


import {
    FIXTURE,
    ERROR
} from "./constants.js";



// =======================================================
// State
// =======================================================

let state = loadAppState();

// =======================================================
// History Search
// =======================================================

let searchKeyword = "";


// =======================================================
// Dashboard Rendering
// =======================================================

function updateDashboard() {


    renderCurrent(

        state.currentReading

    );


    renderSource(

        state.currentReading

    );


    renderStatus(

        state.status,

        state.lastRun

    );


    const filteredHistory = state.history.filter(row => {

        if (!searchKeyword) {

            return true;

        }

        const keyword = searchKeyword.toLowerCase();

        return (

            row.recordDate.toLowerCase().includes(keyword) ||

            String(row.normalizedValue).includes(keyword)

        );

    });

renderHistory(filteredHistory);


    renderDailyChange(

        state.comparison

    );


    renderLastSuccess(

        state.lastSuccess

    );

}



// =======================================================
// Real API Refresh
// =======================================================

async function refresh() {


    try {


        const reading =

            await fetchWeather();



        state =

            applySuccessfulReading(

                state,

                reading

            );



        saveAppState(

            state

        );



        updateDashboard();



    }


    catch(error) {


        console.error(

            "[API Error]",

            error

        );



        let errorCode =

            ERROR.SCHEMA;



        if(!navigator.onLine) {

            errorCode =

                ERROR.OFFLINE;

        }



        state =

            applyError(

                state,

                errorCode

            );



        saveAppState(

            state

        );



        updateDashboard();


    }


}




// =======================================================
// Fixture Execute
// =======================================================

async function executeFixture(

    fixtureId

){


    try {


        state =

            await runFixture(

                state,

                fixtureId

            );



        saveAppState(

            state

        );



        updateDashboard();



    }


    catch(error){


        console.error(

            "[Fixture Error]",

            error

        );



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
// Reset
// =======================================================

function reset(){


    state =

        resetEvaluationState();



    saveAppState(

        state

    );



    updateDashboard();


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



    const fixtureButtons = {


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



    Object.entries(

        fixtureButtons

    )

    .forEach(

        ([buttonId, fixtureId]) => {


            document

                .getElementById(

                    buttonId

                )

                ?.addEventListener(

                    "click",

                    () => executeFixture(

                        fixtureId

                    )

                );


        }

    );

    document
        .getElementById("historySearch")
        ?.addEventListener("input", event => {

            searchKeyword = event.target.value.trim();

            updateDashboard();

        });


}



// =======================================================
// Init
// =======================================================

function init(){


    bindEvents();


    updateDashboard();


}




init();