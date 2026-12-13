// =======================================================
// utils.js
// SKT ALEPH Assignment 4
// Common Utility Functions
// =======================================================


// =======================================================
// Clone
// =======================================================

export function deepClone(value) {

    return JSON.parse(
        JSON.stringify(value)
    );

}


// =======================================================
// Date
// =======================================================

/**
 * ISO 날짜 문자열 생성
 *
 * 예:
 * 2026-12-12T14:30:00.000Z
 */
export function nowISO() {

    return new Date().toISOString();

}


/**
 * 현재 시간을 KST ISO 형태로 반환
 *
 * 예:
 * 2026-12-12T23:30:10+09:00
 */
export function nowKST() {

    const date = new Date();


    return new Intl.DateTimeFormat(
        "sv-SE",
        {

            timeZone:
                "Asia/Seoul",

            year:
                "numeric",

            month:
                "2-digit",

            day:
                "2-digit",

            hour:
                "2-digit",

            minute:
                "2-digit",

            second:
                "2-digit",

            hour12:
                false

        }
    )
    .format(date)
    .replace(" ", "T")
    + "+09:00";

}



// =======================================================
// KST Date Key
// YYYY-MM-DD
// =======================================================


/**
 * 기준 날짜 생성
 *
 * 과제4 기록 key 사용
 *
 * 중요:
 * UTC 기준 X
 * Asia/Seoul 기준 O
 */
// =======================================================
// KST Date Key
// YYYY-MM-DD
// =======================================================

export function getKSTDate(value = new Date()) {

    const date =

        value instanceof Date

            ? value

            : new Date(value);

    if (Number.isNaN(date.getTime())) {

        throw new Error("Invalid date");

    }

    const parts = new Intl.DateTimeFormat(

        "en-US",

        {

            timeZone: "Asia/Seoul",

            year: "numeric",

            month: "2-digit",

            day: "2-digit"

        }

    ).formatToParts(date);

    const result = {};

    parts.forEach(part => {

        if (part.type !== "literal") {

            result[part.type] = part.value;

        }

    });

    return `${result.year}-${result.month}-${result.day}`;

}



// =======================================================
// Date Format
// =======================================================


/**
 * 화면 표시용 시간
 */
export function formatDateTime(
    value
) {

    if (!value) {

        return "--";

    }


    const date =
        new Date(value);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return "--";

    }



    return new Intl.DateTimeFormat(
        "ko-KR",
        {

            timeZone:
                "Asia/Seoul",

            dateStyle:
                "medium",

            timeStyle:
                "medium"

        }
    )
    .format(date);

}



// =======================================================
// Number
// =======================================================


/**
 * 온도 표시
 */
export function formatTemperature(
    value
) {

    if (
        typeof value !== "number"
    ) {

        return "--";

    }


    return value.toFixed(1);

}



// =======================================================
// Delta
// =======================================================


/**
 * 변화량 계산
 *
 * current - previous
 */
export function calculateDelta(
    current,
    previous
) {


    if (
        typeof current !== "number" ||
        typeof previous !== "number"
    ) {

        return null;

    }


    return Number(
        (
            current -
            previous
        )
        .toFixed(1)
    );

}



// =======================================================
// Direction
// =======================================================


export function getDeltaDirection(
    delta
) {


    if (
        delta === null
    ) {

        return "none";

    }


    if (
        delta > 0
    ) {

        return "increase";

    }


    if (
        delta < 0
    ) {

        return "decrease";

    }


    return "same";

}



// =======================================================
// Safe JSON
// =======================================================


export function safeParse(
    json,
    fallback = null
) {

    try {

        return JSON.parse(json);

    }

    catch {

        return fallback;

    }

}