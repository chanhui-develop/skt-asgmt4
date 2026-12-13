// =======================================================
// adapter.js
// SKT ALEPH Assignment 4
// ALEPH T04 State Transition Adapter
// Contract Version: 1.1.0
// =======================================================


// =======================================================
// Constants
// =======================================================

const NORMALIZED_KEYS = Object.freeze([

    "signal_id",

    "normalized_value",

    "unit",

    "source_name",

    "source_url",

    "source_time",

    "fetched_at",

    "record_timezone",

    "record_date"

]);


const ERROR_CODES = Object.freeze([

    "timeout",

    "auth",

    "rate_limit",

    "offline",

    "schema_error"

]);


// =======================================================
// Clone
// =======================================================

function clone(value) {

    return structuredClone(value);

}



// =======================================================
// Default State
// =======================================================

export function resetEvaluationState() {

    return {

        schemaVersion:

            "aleph-t04-state-v1",


        history: [],


        currentReading: null,


        lastSuccess: null,


        status: {

            state: "fresh",

            errorCode: "none"

        },


        lastDelta: null,


        comparison: {

            state: "insufficient",

            direction: null,

            magnitude: null,

            unit: null

        },


        lastRun: {

            fixtureId: null,

            outcome: "none",

            errorCode: "none",

            virtualNow: null,

            retryAfterSeconds: null

        },


        sequence: 0

    };

}



// =======================================================
// Validate Normalized Reading
// =======================================================

export function validateNormalizedReading(reading) {


    for (const key of NORMALIZED_KEYS) {


        if (!(key in reading)) {

            throw new Error(

                `Missing field: ${key}`

            );

        }

    }



    if (

        typeof reading.normalized_value !== "number"

    ) {

        throw new Error(

            "Invalid normalized value"

        );

    }



    if (

        reading.record_timezone !== "Asia/Seoul"

    ) {

        throw new Error(

            "Invalid timezone"

        );

    }


    return true;

}



// =======================================================
// Comparison
// =======================================================

function calculateComparison(

    history,

    current

) {


    const previous = history

        .filter(row =>

            row.signalId === current.signal_id &&

            row.recordDate < current.record_date

        )

        .sort((a,b)=>

            b.recordDate.localeCompare(

                a.recordDate

            )

        )[0];



    if (!previous) {


        return {

            state:"insufficient",

            direction:null,

            magnitude:null,

            unit:null

        };

    }



    const delta =

        current.normalized_value -

        previous.normalizedValue;



    return {

        state:"comparable",

        direction:

            delta > 0

                ? "increase"

                : delta < 0

                ? "decrease"

                : "same",


        magnitude:

            Math.abs(delta),


        unit:

            current.unit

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


    validateNormalizedReading(reading);



    const state = clone(inputState);



    const row = {

        recordId:

            `${reading.signal_id}-${reading.record_date}`,

        signalId:

            reading.signal_id,


        recordDate:

            reading.record_date,


        normalizedValue:

            reading.normalized_value,


        unit:

            reading.unit,


        sourceName:

            reading.source_name,


        sourceUrl:

            reading.source_url,


        sourceTime:

            reading.source_time,


        fetchedAt:

            reading.fetched_at,


        recordTimezone:

            reading.record_timezone

    };



    const existingIndex = state.history.findIndex(

        item =>

            item.signalId === row.signalId &&

            item.recordDate === row.recordDate

    );



    if (existingIndex >= 0) {


        state.history[existingIndex] = row;


    }

    else {


        state.history.push(row);


    }



    state.history.sort(

        (a,b)=>

            a.recordDate.localeCompare(

                b.recordDate

            )

    );



    state.currentReading = clone(reading);



    state.lastSuccess = clone(reading);



    state.status = {

        state:"fresh",

        errorCode:"none"

    };



    const comparison = calculateComparison(

        state.history,

        reading

    );



    state.comparison = comparison;


    state.lastDelta = comparison.magnitude;



    state.lastRun = {

        fixtureId:

            meta.fixtureId ?? null,


        outcome:

            "success",


        errorCode:

            "none",


        virtualNow:

            meta.virtualNow ?? null,


        retryAfterSeconds:

            meta.retryAfterSeconds ?? null

    };



    state.sequence++;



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


    if (

        !ERROR_CODES.includes(errorCode)

    ) {

        throw new Error(

            `Unsupported error: ${errorCode}`

        );

    }



    const state = clone(inputState);



    state.status = {

        state:"stale",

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



    state.sequence++;


    return state;

}



// =======================================================
// Fixture Runner
// =======================================================

export function runFixture(
    state,
    fixture
) {

    if (!fixture) {

        throw new Error(
            "Invalid fixture"
        );

    }



    if (

        fixture.transport.mode === "timeout"

    ) {

        return applyError(

            state,

            "timeout",

            {

                fixture_id:
                    fixture.fixture_id,

                virtual_now:
                    fixture.virtual_now

            }

        );

    }



    if (

        fixture.transport.mode === "offline"

    ) {

        return applyError(

            state,

            "offline",

            {

                fixture_id:
                    fixture.fixture_id,

                virtual_now:
                    fixture.virtual_now

            }

        );

    }



    if (

        fixture.transport.status === 401 ||

        fixture.transport.status === 403

    ) {

        return applyError(

            state,

            "auth",

        {
            fixtureId:
                fixture.fixture_id,

            virtualNow:
                fixture.virtual_now
        }

        );

    }



    if (

        fixture.transport.status === 429

    ) {

        return applyError(

            state,

            "rate_limit",

            {

                fixture_id:
                    fixture.fixture_id,

                virtual_now:
                    fixture.virtual_now,

                retry_after_seconds:
                    fixture.transport.headers?.["retry-after"] ?? null

            }

        );

    }



    return applySuccessfulReading(

        state,

        fixture.payload,

        {

            fixture_id:
                fixture.fixture_id,

            virtual_now:
                fixture.virtual_now

        }

    );

}



// =======================================================
// Export
// =======================================================

export {

    NORMALIZED_KEYS,

    ERROR_CODES

};