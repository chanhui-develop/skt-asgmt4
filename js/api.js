// =======================================================
// api.js
// SKT ALEPH Assignment 4
// Open-Meteo API Adapter
// =======================================================


import {

    API

} from "./constants.js";



import {

    nowISO

} from "./mockClock.js";





// =======================================================
// Weather Description
// =======================================================


function getWeatherDescription(
    code
){

    const map = {

        0:"Clear Sky",

        1:"Mainly Clear",

        2:"Partly Cloudy",

        3:"Overcast",

        45:"Fog",

        48:"Fog",

        51:"Light Drizzle",

        53:"Drizzle",

        55:"Heavy Drizzle",

        61:"Rain",

        63:"Rain",

        65:"Heavy Rain",

        71:"Snow",

        73:"Snow",

        75:"Heavy Snow",

        80:"Rain Shower",

        81:"Rain Shower",

        82:"Heavy Shower",

        95:"Thunderstorm",

        96:"Thunderstorm",

        99:"Thunderstorm"

    };


    return map[code] ?? "Unknown";

}







// =======================================================
// URL Builder
// =======================================================


function buildURL(){


    const params = new URLSearchParams();


    params.append(
        "latitude",
        API.LATITUDE
    );


    params.append(
        "longitude",
        API.LONGITUDE
    );


    params.append(

        "current",

        [

            "temperature_2m",

            "apparent_temperature",

            "weather_code",

            "wind_speed_10m"

        ].join(",")

    );



    params.append(

        "timezone",

        API.TIMEZONE

    );




    return (

        `${API.BASE_URL}?${params.toString()}`

    );


}








// =======================================================
// Validate Response
// =======================================================


function validateResponse(
    json
){


    if(
        !json.current
    ){

        throw new Error(
            "schema_error"
        );

    }




    if(
        typeof json.current.temperature_2m
        !==
        "number"
    ){

        throw new Error(
            "schema_error"
        );

    }


    return true;

}









// =======================================================
// Fetch Weather
// =======================================================


export async function fetchWeather(){


    const response =

        await fetch(

            buildURL()

        );





    if(
        !response.ok
    ){

        throw new Error(

            `HTTP_${response.status}`

        );

    }





    const json =

        await response.json();





    validateResponse(
        json
    );





    const current =

        json.current;






    const fetchedAt =

        nowISO();






    return {


        // adapter contract

        signal_id:

            "seoul_temperature",




        normalized_value:

            current.temperature_2m,




        unit:

            API.UNIT ?? "°C",




        source_name:

            API.SOURCE_NAME,




        source_url:

            API.SOURCE_URL,




        source_time:

            current.time,




        fetched_at:

            fetchedAt,




        record_timezone:

            API.TIMEZONE,




        record_date:

            null,






        // display helper data

        temperature:

            current.temperature_2m,



        apparentTemperature:

            current.apparent_temperature,



        windSpeed:

            current.wind_speed_10m,



        weatherCode:

            current.weather_code,



        weatherDescription:

            getWeatherDescription(

                current.weather_code

            )



    };

}