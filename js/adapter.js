// =======================================================
// adapter.js
// SKT ALEPH Assignment 4
// State Transition Adapter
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
// Utils
// =======================================================


function clone(value){

    return structuredClone(value);

}






// =======================================================
// KST Date
// =======================================================


export function kstDate(
    iso
){


    const date =
        new Date(iso);



    const parts =

        new Intl.DateTimeFormat(

            "en",

            {

                timeZone:"Asia/Seoul",

                year:"numeric",

                month:"2-digit",

                day:"2-digit"

            }

        ).formatToParts(date);





    const result = {};



    parts.forEach(

        p=>{

            if(
                p.type !== "literal"
            ){

                result[p.type]=p.value;

            }

        }

    );



    return (

        `${result.year}-${result.month}-${result.day}`

    );

}









// =======================================================
// Validate Reading
// =======================================================


export function validateNormalizedReading(
    reading
){


    for(
        const key of NORMALIZED_KEYS
    ){

        if(
            !(key in reading)
        ){

            throw new Error(
                `missing ${key}`
            );

        }

    }




    if(
        typeof reading.normalized_value
        !==
        "number"
    ){

        throw new Error(
            "invalid value"
        );

    }




    if(
        reading.record_timezone
        !==
        "Asia/Seoul"
    ){

        throw new Error(
            "invalid timezone"
        );

    }


    return true;

}








// =======================================================
// Default State
// =======================================================


export function resetEvaluationState(){


    return {


        schema_version:

            "aleph-t04-state-v1",




        daily_readings:[],




        current_reading:null,




        last_success:null,




        status:{

            freshness:"fresh",

            error_code:"none"

        },




        last_delta:null,




        last_comparison:{

            state:"insufficient",

            direction:null,

            magnitude:null,

            unit:null

        },




        last_run:null,




        sequence:0


    };

}









// =======================================================
// Comparison
// =======================================================


function calculateComparison(

    rows,

    current

){


    const previous =

        rows

        .filter(

            r =>

            r.signal_id === current.signal_id
            &&
            r.record_date < current.record_date

        )

        .sort(

            (a,b)=>

            b.record_date.localeCompare(
                a.record_date
            )

        )[0];





    if(!previous){


        return {


            state:"insufficient",

            direction:null,

            magnitude:null,

            unit:null


        };

    }






    const delta =

        current.normalized_value
        -
        previous.normalized_value;





    return {


        state:"comparable",


        direction:

            delta > 0

            ?

            "increase"

            :

            delta < 0

            ?

            "decrease"

            :

            "same",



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

    meta={}

){


    validateNormalizedReading(
        reading
    );



    const state =
        clone(inputState);






    const index =

        state.daily_readings.findIndex(

            row =>

            row.signal_id
            ===
            reading.signal_id

            &&

            row.record_date
            ===
            reading.record_date

        );






    const row = {


        record_id:

            `${reading.signal_id}-${reading.record_date}`,



        signal_id:

            reading.signal_id,



        record_date:

            reading.record_date,



        normalized_value:

            reading.normalized_value,



        unit:

            reading.unit,



        reading:

            clone(reading)

    };







    if(index >=0){


        state.daily_readings[index]=row;


    }

    else{


        state.daily_readings.push(row);


    }






    state.daily_readings.sort(

        (a,b)=>

        a.record_date.localeCompare(
            b.record_date
        )

    );







    state.current_reading =
        clone(reading);





    // ⭐ 마지막 정상값 저장

    state.last_success =
        clone(reading);






    state.status={

        freshness:"fresh",

        error_code:"none"

    };






    const comparison =

        calculateComparison(

            state.daily_readings,

            reading

        );






    state.last_comparison =
        comparison;



    state.last_delta =
        comparison.magnitude;






    state.last_run={

        fixture_id:

            meta.fixture_id ?? null,


        outcome:"success",


        error_code:"none",


        virtual_now:

            meta.virtual_now ?? reading.fetched_at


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

    meta={}

){


    if(
        !ERROR_CODES.includes(
            errorCode
        )
    ){

        throw new Error(
            "unsupported error"
        );

    }





    const state =
        clone(inputState);







    state.status={


        freshness:"stale",


        error_code:errorCode


    };






    // ⭐ 기존 정상값 유지

    state.current_reading =
        state.current_reading;



    state.last_success =
        state.last_success;







    state.last_run={


        fixture_id:

            meta.fixture_id ?? null,


        outcome:"error",


        error_code:errorCode,


        virtual_now:

            meta.virtual_now ?? null


    };






    state.sequence++;




    return state;


}








// =======================================================
// Fixture Helper
// =======================================================


export function runFixture(

    state,

    fixture

){


    if(
        fixture.transport.mode
        ===
        "timeout"
    ){

        return applyError(

            state,

            "timeout"

        );

    }




    if(
        fixture.transport.mode
        ===
        "offline"
    ){

        return applyError(

            state,

            "offline"

        );

    }




    if(
        fixture.transport.status
        ===
        401
        ||
        fixture.transport.status
        ===
        403
    ){

        return applyError(

            state,

            "auth"

        );

    }




    if(
        fixture.transport.status
        ===
        429
    ){

        return applyError(

            state,

            "rate_limit"

        );

    }





    return applySuccessfulReading(

        state,

        fixture.payload,

        {

            fixture_id:

                fixture.fixture_id

        }

    );


}