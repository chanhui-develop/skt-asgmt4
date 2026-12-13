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

    createFixture

} from "./fixture.js";


import {

    applySuccessfulReading,

    applyError,

    runFixture

} from "./adapter.js";


import {

    renderDashboard

} from "./dashboard.js";


import {

    FIXTURE,

    ERROR

} from "./constants.js";





// =======================================================
// State
// =======================================================


let state =
    loadAppState();





// =======================================================
// Render
// =======================================================


function updateDashboard() {


    renderDashboard(

        state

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

            "[Refresh Error]",

            error

        );



        let errorCode =
            ERROR.SCHEMA;



        if (

            !navigator.onLine

        ) {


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

) {


    try {


        const fixture =

            await createFixture(

                fixtureId

            );



        state =

            runFixture(

                state,

                fixture

            );



        saveAppState(

            state

        );



        updateDashboard();



    }


    catch(error) {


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
// Events
// =======================================================


function bindEvents() {


    document

        .getElementById(
            "refreshButton"
        )

        ?.addEventListener(

            "click",

            refresh

        );





    document

        .getElementById(
            "retryButton"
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

        .forEach(

            ([elementId, fixtureId]) => {



                document

                    .getElementById(
                        elementId
                    )

                    ?.addEventListener(

                        "click",

                        () =>

                            executeFixture(
                                fixtureId
                            )

                    );


            }

        );


}






// =======================================================
// Init
// =======================================================


function init() {


    bindEvents();


    updateDashboard();



}



init();