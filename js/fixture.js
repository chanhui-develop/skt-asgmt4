// =======================================================
// fixture.js
// SKT ALEPH Assignment 4
// Fixture Loader
// =======================================================


import {

    FIXTURE_FILE

} from "./constants.js";







// =======================================================
// Load JSON
// =======================================================


async function loadJSON(

    path

){


    const response =

        await fetch(path);



    if(!response.ok){


        throw new Error(

            `Fixture load failed: ${path}`

        );


    }



    return await response.json();


}








// =======================================================
// Create Fixture
// =======================================================


export async function createFixture(

    fixtureId

){


    const file =

        FIXTURE_FILE[fixtureId];



    if(!file){


        throw new Error(

            `Unknown fixture: ${fixtureId}`

        );


    }



    const fixture =

        await loadJSON(
            file
        );



    return normalizeFixture(

        fixture,

        fixtureId

    );


}








// =======================================================
// Normalize
// =======================================================


function normalizeFixture(

    data,

    fixtureId

){


    return {


        fixture_id:

            fixtureId,



        virtual_now:

            data.virtual_now || null,



        transport:

            {


                mode:

                    data.transport?.mode || "normal",



                status:

                    data.transport?.status ?? 200,



                headers:

                    data.transport?.headers || {}



            },



        payload:

            data.payload || null


    };


}








// =======================================================
// Local Testing Helper
// =======================================================


export function listFixtureIds(){


    return Object.keys(

        FIXTURE_FILE

    );


}