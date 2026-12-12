// =======================================================
// storage.js
// SKT ALEPH Assignment 4
// Local Storage Manager
// =======================================================


import {

    STORAGE,
    PROJECT

} from "./constants.js";







// =======================================================
// Helpers
// =======================================================


function clone(
    value
){


    return JSON.parse(

        JSON.stringify(value)

    );

}







function load(

    key,

    fallback

){


    try{


        const raw =

            localStorage.getItem(
                key
            );



        if(!raw){


            return clone(
                fallback
            );


        }



        return JSON.parse(
            raw
        );


    }

    catch(error){


        console.error(

            "[Storage Load Error]",

            error

        );



        return clone(
            fallback
        );

    }


}







function save(

    key,

    value

){


    try{


        localStorage.setItem(

            key,

            JSON.stringify(value)

        );


    }

    catch(error){


        console.error(

            "[Storage Save Error]",

            error

        );


    }


}









// =======================================================
// Default State
// =======================================================


export function createDefaultState(){


    return {


        schema_version:

            "aleph-t04-state-v1",




        daily_readings:[],




        current_reading:null,




        last_success:null,




        status:{


            freshness:

                "fresh",



            error_code:

                "none"


        },




        last_delta:null,




        last_comparison:{


            state:

                "insufficient",



            direction:

                null,



            magnitude:

                null,



            unit:

                null


        },




        last_run:null,




        sequence:0


    };


}









// =======================================================
// App State
// =======================================================


export function loadAppState(){


    return load(

        STORAGE.APP_STATE,

        createDefaultState()

    );


}







export function saveAppState(

    state

){


    save(

        STORAGE.APP_STATE,

        state

    );


}









// =======================================================
// Last Success
// =======================================================


export function getLastSuccess(){


    return load(

        STORAGE.LAST_SUCCESS,

        null

    );


}







export function saveLastSuccess(

    reading

){


    save(

        STORAGE.LAST_SUCCESS,

        clone(reading)

    );


}









// =======================================================
// Settings
// =======================================================


export function loadSettings(){


    return load(

        STORAGE.SETTINGS,

        {


            timezone:

                PROJECT.TIMEZONE,



            autoRefresh:

                false


        }

    );


}







export function saveSettings(

    settings

){


    save(

        STORAGE.SETTINGS,

        settings

    );


}









// =======================================================
// Reset
// =======================================================


export function clearStorage(){


    localStorage.removeItem(

        STORAGE.APP_STATE

    );


    localStorage.removeItem(

        STORAGE.LAST_SUCCESS

    );


    localStorage.removeItem(

        STORAGE.DAILY_HISTORY

    );


}