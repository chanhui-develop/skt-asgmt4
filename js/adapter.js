// =======================================================
// adapter.js
// SKT ALEPH Assignment 4
// State Transition Adapter
// =======================================================


import {
    ERROR
} from "./constants.js";

import {
    deepClone,
    getKSTDate,
    calculateDelta,
    getDeltaDirection
} from "./utils.js";



// =======================================================
// Constants
// =======================================================


export const SCHEMA_VERSION =
    "aleph-t04-state-v1";


// 외부 normalized reading 검증용
const REQUIRED_READING_KEYS = Object.freeze([

    "signal_id",

    "normalized_value",

    "weather_description",

    "unit",

    "source_name",

    "source_url",

    "source_time",

    "fetched_at",

    "record_timezone",

    "record_date"

]);




// =======================================================
// State Factory
// =======================================================


export function resetEvaluationState() {


    return {

        schemaVersion:
            SCHEMA_VERSION,


        history: [],


        currentReading:
            null,


        lastSuccess:
            null,


        status: {

            state:
                "fresh",

            errorCode:
                ERROR.NONE

        },


        comparison: {

            state:
                "insufficient",

            direction:
                null,

            magnitude:
                null,

            unit:
                null

        },


        lastDelta:
            null,


        lastRun:
            null,


        sequence:
            0

    };

}



// =======================================================
// Validate External Reading
// =======================================================


export function validateNormalizedReading(
    reading
) {


    for (const key of REQUIRED_READING_KEYS) {


        if (!(key in reading)) {


            throw new Error(

                `Missing field: ${key}`

            );

        }

    }



    if (

        typeof reading.normalized_value !== "number"

        ||

        Number.isNaN(
            reading.normalized_value
        )

    ) {


        throw new Error(

            "Invalid normalized value"

        );

    }



    if (

        typeof reading.weather_description
        !==
        "string"

    ) {


        throw new Error(

            "Invalid weather description"

        );

    }



    return true;

}
// =======================================================
// Normalize History Row
// =======================================================


function createHistoryRow(
    reading
) {


    return {

        recordId:

            `${reading.signal_id}-${reading.record_date}`,


        signalId:

            reading.signal_id,


        recordDate:

            reading.record_date,


        temperature:

            reading.normalized_value,


        weatherDescription:

            reading.weather_description,


        unit:

            reading.unit,


        sourceName:

            reading.source_name,


        sourceUrl:

            reading.source_url,


        sourceTime:

            reading.source_time,


        fetchedAt:

            reading.fetched_at

    };

}





// =======================================================
// Comparison
// =======================================================


function calculateComparison(
    history,
    currentReading
) {


    const previous = history

        .filter(

            row =>

                row.signalId === currentReading.signal_id

                &&

                row.recordDate < currentReading.record_date

        )

        .sort(

            (a,b) =>

                b.recordDate.localeCompare(
                    a.recordDate
                )

        )[0];



    if (!previous) {


        return {

            state:
                "insufficient",

            direction:
                null,

            magnitude:
                null,

            unit:
                null

        };

    }



    const delta = calculateDelta(

        currentReading.normalized_value,

        previous.temperature

    );



    return {

        state:
            "comparable",


        direction:

            getDeltaDirection(delta),


        magnitude:

            Math.abs(delta),


        unit:

            currentReading.unit

    };

}





// =======================================================
// Success Transition
// =======================================================


export function applySuccessfulReading(

    inputState,

    reading,

    meta = {}

) {


    validateNormalizedReading(
        reading
    );



    const state =
        deepClone(inputState);



    const historyRow =
        createHistoryRow(
            reading
        );



    const existingIndex =

        state.history.findIndex(

            row =>

                row.recordId ===
                historyRow.recordId

        );



    if (existingIndex >= 0) {


        state.history[existingIndex] =
            historyRow;


    }

    else {


        state.history.push(
            historyRow
        );


    }



    state.history.sort(

        (a,b) =>

            a.recordDate.localeCompare(
                b.recordDate
            )

    );



    state.currentReading =
        deepClone(reading);



    state.lastSuccess =
        deepClone(reading);



    state.status = {

        state:
            "fresh",

        errorCode:
            ERROR.NONE

    };



    state.comparison =

        calculateComparison(

            state.history,

            reading

        );



    state.lastDelta =

        state.comparison.magnitude;



    state.lastRun = {

        fixtureId:

            meta.fixtureId ?? null,


        outcome:

            "success",


        errorCode:

            ERROR.NONE,


        virtualNow:

            meta.virtualNow ??

            reading.fetched_at,


        retryAfterSeconds:

            meta.retryAfterSeconds ??

            null

    };



    state.sequence += 1;



    return state;

}





// =======================================================
// Error Transition
// =======================================================


export function applyError(

    inputState,

    errorCode,

    meta = {}

) {


    const allowedErrors = Object.values(
        ERROR
    );



    if (

        !allowedErrors.includes(
            errorCode
        )

    ) {


        throw new Error(

            `Unsupported error: ${errorCode}`

        );

    }



    const state =
        deepClone(inputState);



    state.status = {

        state:
            "stale",

        errorCode

    };



    state.lastRun = {

        fixtureId:

            meta.fixtureId ?? null,


        outcome:

            "error",


        errorCode,


        virtualNow:

            meta.virtualNow ?? null,


        retryAfterSeconds:

            meta.retryAfterSeconds ?? null

    };



    state.sequence += 1;



    return state;

}
// =======================================================
// Fixture Transition
// =======================================================


export function runFixture(

    state,

    fixture

) {


    if (!fixture) {


        return applyError(

            state,

            ERROR.SCHEMA

        );

    }




    const meta = {

        fixtureId:

            fixture.fixture_id ?? null,


        virtualNow:

            fixture.virtual_now ?? null,


        retryAfterSeconds:

            fixture.transport
                ?.headers
                ?.["retry-after"]

            ??

            null

    };





    // ===============================
    // Transport Error
    // ===============================


    if (

        fixture.transport?.mode ===
        "timeout"

    ) {


        return applyError(

            state,

            ERROR.TIMEOUT,

            meta

        );

    }




    if (

        fixture.transport?.mode ===
        "offline"

    ) {


        return applyError(

            state,

            ERROR.OFFLINE,

            meta

        );

    }




    if (

        fixture.transport?.status === 401

        ||

        fixture.transport?.status === 403

    ) {


        return applyError(

            state,

            ERROR.AUTH,

            meta

        );

    }





    if (

        fixture.transport?.status === 429

    ) {


        return applyError(

            state,

            ERROR.RATE_LIMIT,

            meta

        );

    }





    // ===============================
    // Schema Error
    // ===============================


    if (

        !fixture.payload

    ) {


        return applyError(

            state,

            ERROR.SCHEMA,

            meta

        );

    }





    try {


        return applySuccessfulReading(

            state,

            fixture.payload,

            meta

        );


    }

    catch(error) {


        console.error(

            "[Adapter Fixture Error]",

            error

        );



        return applyError(

            state,

            ERROR.SCHEMA,

            meta

        );

    }

}





// =======================================================
// Exports
// =======================================================


export {

    REQUIRED_READING_KEYS

};