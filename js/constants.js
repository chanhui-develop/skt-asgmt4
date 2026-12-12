// =======================================================
// constants.js
// SKT ALEPH Assignment 4
// External Data Monitoring Dashboard
// =======================================================



// =======================================================
// Project
// =======================================================


export const PROJECT = Object.freeze({

    NAME:
        "External Data Monitoring Dashboard",

    VERSION:
        "1.0.0",

    TIMEZONE:
        "Asia/Seoul"

});







// =======================================================
// API
// =======================================================


export const API = Object.freeze({

    BASE_URL:

        "https://api.open-meteo.com/v1/forecast",



    LATITUDE:

        37.5665,



    LONGITUDE:

        126.9780,



    TIMEZONE:

        "Asia/Seoul",



    SOURCE_NAME:

        "Open-Meteo",



    SOURCE_URL:

        "https://open-meteo.com/",



    UNIT:

        "°C"

});








// =======================================================
// Storage Keys
// =======================================================


export const STORAGE = Object.freeze({

    APP_STATE:

        "t04_app_state",



    DAILY_HISTORY:

        "t04_daily_history",



    LAST_SUCCESS:

        "t04_last_success",



    SETTINGS:

        "t04_settings"

});








// =======================================================
// Status
// =======================================================


export const STATUS = Object.freeze({

    FRESH:

        "fresh",



    STALE:

        "stale"

});








// =======================================================
// Error Codes
// =======================================================


export const ERROR = Object.freeze({

    NONE:

        "none",



    TIMEOUT:

        "timeout",



    AUTH:

        "auth",



    RATE_LIMIT:

        "rate_limit",



    OFFLINE:

        "offline",



    SCHEMA:

        "schema_error"

});








// =======================================================
// Weather
// =======================================================


export const WEATHER = Object.freeze({

    0:
        "Clear Sky",

    1:
        "Mainly Clear",

    2:
        "Partly Cloudy",

    3:
        "Overcast",

    45:
        "Fog",

    48:
        "Fog",

    51:
        "Light Drizzle",

    53:
        "Drizzle",

    55:
        "Heavy Drizzle",

    61:
        "Rain",

    63:
        "Rain",

    65:
        "Heavy Rain",

    71:
        "Snow",

    73:
        "Snow",

    75:
        "Heavy Snow",

    80:
        "Rain Shower",

    81:
        "Rain Shower",

    82:
        "Heavy Shower",

    95:
        "Thunderstorm",

    96:
        "Thunderstorm",

    99:
        "Thunderstorm"

});








// =======================================================
// Fixture IDs
// =======================================================


export const FIXTURE = Object.freeze({

    RESET:

        "reset",



    NORMAL_D1_A:

        "normal-d1-a",



    NORMAL_D1_B:

        "normal-d1-b",



    NORMAL_D2:

        "normal-d2",



    TIMEOUT:

        "timeout",



    AUTH401:

        "auth-401",



    RATE429:

        "rate-429",



    OFFLINE:

        "offline",



    SCHEMA_BREAK:

        "schema-break",



    RECOVER_D2:

        "recover-d2"

});








// =======================================================
// Fixture Files
// =======================================================


export const FIXTURE_FILE = Object.freeze({

    [FIXTURE.NORMAL_D1_A]:

        "./assets/fixtures/normal-d1-a.json",



    [FIXTURE.NORMAL_D1_B]:

        "./assets/fixtures/normal-d1-b.json",



    [FIXTURE.NORMAL_D2]:

        "./assets/fixtures/normal-d2.json",



    [FIXTURE.TIMEOUT]:

        "./assets/fixtures/timeout.json",



    [FIXTURE.AUTH401]:

        "./assets/fixtures/auth-401.json",



    [FIXTURE.RATE429]:

        "./assets/fixtures/rate-429.json",



    [FIXTURE.OFFLINE]:

        "./assets/fixtures/offline.json",



    [FIXTURE.SCHEMA_BREAK]:

        "./assets/fixtures/schema-break.json",



    [FIXTURE.RECOVER_D2]:

        "./assets/fixtures/recover-d2.json"

});








// =======================================================
// Display
// =======================================================


export const DISPLAY = Object.freeze({

    EMPTY:

        "-",



    LOCALE:

        "ko-KR"

});
