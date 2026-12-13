// =======================================================
// storage.js
// SKT ALEPH Assignment 4
// Application State Storage
// =======================================================


import {
    STORAGE
} from "./constants.js";


import {
    resetEvaluationState
} from "./adapter.js";



// =======================================================
// Internal
// =======================================================


function clone(value) {

    return structuredClone(value);

}




function readJSON(

    key,

    fallback

) {


    try {


        const raw =

            localStorage.getItem(key);



        if (!raw) {


            return clone(
                fallback
            );

        }



        return JSON.parse(
            raw
        );



    }

    catch(error) {


        console.warn(

            `[Storage] Failed reading ${key}`,

            error

        );



        return clone(
            fallback
        );

    }

}





function writeJSON(

    key,

    value

) {


    localStorage.setItem(

        key,

        JSON.stringify(value)

    );

}





// =======================================================
// Schema Validation
// =======================================================


function isValidState(

    state

) {


    if (!state) {

        return false;

    }



    if (

        state.schemaVersion
        !==
        "aleph-t04-state-v1"

    ) {


        return false;

    }



    if (

        !Array.isArray(
            state.history
        )

    ) {


        return false;

    }



    if (

        !("currentReading" in state)

    ) {


        return false;

    }



    if (

        !state.status
        ||

        !("errorCode" in state.status)

    ) {


        return false;

    }



    return true;

}





// =======================================================
// Load State
// =======================================================


export function loadAppState() {


    const fallback =

        resetEvaluationState();



    const state =

        readJSON(

            STORAGE.APP_STATE,

            fallback

        );



    if (

        !isValidState(state)

    ) {


        console.warn(

            "[Storage] Invalid state. Reset."

        );



        return fallback;

    }



    return state;

}





// =======================================================
// Save State
// =======================================================


export function saveAppState(

    state

) {


    if (

        !isValidState(state)

    ) {


        throw new Error(

            "Invalid application state"

        );

    }



    writeJSON(

        STORAGE.APP_STATE,

        state

    );

}





// =======================================================
// Reset
// =======================================================


export function resetStorage() {


    localStorage.removeItem(

        STORAGE.APP_STATE

    );

}