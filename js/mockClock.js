// =======================================================
// mockClock.js
// SKT ALEPH Assignment 4
// Virtual Clock for Fixture Testing
// =======================================================



import {
    PROJECT
} from "./constants.js";




// =======================================================
// Internal State
// =======================================================


let mockTime = null;



// =======================================================
// Set Mock Time
// =======================================================


export function setMockTime(
    isoString
) {


    const date =
        new Date(isoString);



    if (

        Number.isNaN(
            date.getTime()
        )

    ) {


        throw new Error(

            "Invalid mock time"

        );

    }



    mockTime =
        date;



    return mockTime;

}




// =======================================================
// Clear Mock Time
// =======================================================


export function clearMockTime() {


    mockTime =
        null;


}




// =======================================================
// Get Current Time
// =======================================================


export function getNow() {


    if (mockTime) {


        return new Date(
            mockTime
        );


    }



    return new Date();

}





// =======================================================
// ISO String
// =======================================================


export function nowISO() {


    return getNow()
        .toISOString();

}





// =======================================================
// KST Date
// =======================================================


export function getMockKSTDate() {


    const date =
        getNow();



    const parts =
        new Intl.DateTimeFormat(

            "en-US",

            {

                timeZone:
                    PROJECT.TIMEZONE,


                year:
                    "numeric",


                month:
                    "2-digit",


                day:
                    "2-digit"


            }

        )
        .formatToParts(date);



    const result =
        {};



    parts.forEach(

        part => {


            if (
                part.type !== "literal"
            ) {

                result[part.type]
                    =
                    part.value;

            }

        }

    );



    return (

        `${result.year}-${result.month}-${result.day}`

    );

}





// =======================================================
// Move Day
// 테스트 편의 함수
// =======================================================


export function addDays(
    days
) {


    const base =
        getNow();



    base.setDate(

        base.getDate()
        +
        days

    );



    mockTime =
        base;



    return mockTime;

}





// =======================================================
// Status
// =======================================================


export function isMockEnabled() {


    return mockTime !== null;

}