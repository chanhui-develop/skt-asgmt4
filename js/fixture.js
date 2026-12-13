// =======================================================
// fixture.js
// SKT ALEPH Assignment 4
// Fixture Loader
// =======================================================


import {
    FIXTURE,
    FIXTURE_FILE
} from "./constants.js";

import {
    runFixture as adapterRunFixture
} from "./adapter.js";



// =======================================================
// Load Fixture JSON
// =======================================================


export async function loadFixture(
    fixtureId
) {


    const path =
        FIXTURE_FILE[fixtureId];


    if (!path) {

        throw new Error(
            `Unknown fixture: ${fixtureId}`
        );

    }


    const response =
        await fetch(path);


    if (!response.ok) {

        throw new Error(
            `Fixture load failed: ${response.status}`
        );

    }


    return await response.json();

}





// =======================================================
// Run Fixture
// =======================================================


export async function runFixture(
    currentState,
    fixtureId
) {


    const fixture =
        await loadFixture(
            fixtureId
        );


    console.log("[LOADED FIXTURE]", fixture);
    console.log("[PAYLOAD]", fixture.payload);    
    return adapterRunFixture(
        currentState,
        fixture
    );

}

// =======================================================
// Create Fixture
// app.js compatibility helper
// =======================================================


export async function createFixture(
    fixtureId
) {

    return await loadFixture(
        fixtureId
    );

}




// =======================================================
// Export IDs
// =======================================================


export {

    FIXTURE

};