// ======================================================
// CLASS SCHEDULE
// ======================================================
//
// JavaScript day numbers:
//
// Sunday    = 0
// Monday    = 1
// Tuesday   = 2
// Wednesday = 3
// Thursday  = 4
// Friday    = 5
// Saturday  = 6
//
// Times MUST use 24-hour time.
//
// Example:
// 1:30 PM = "13:30"
// 8:00 AM = "08:00"
// ======================================================

const classSchedule = [

    // EXAMPLE DATA — WE WILL REPLACE THIS

    {
        name: "Materials",
        days: [1, 3, 5],
        start: "8:00",
        end: "8:50",
        location: "Frey 254"
    },

    {
        name: "Computer Programming",
        days: [1, 3, 5],
        start: "9:00",
        end: "9:50",
        location: "Frey 166"
    },

    {
        name: "Industrial Automation",
        days: [1, 3, 5],
        start: "10:00",
        end: "10:50",
        location: "Frey 068"
    },

    {
        name: "Linear Systems",
        days: [2, 4],
        start: "8:00",
        end: "9:15",
        location: "Frey 254"
    },

    {
        name: "Project",
        days: [2, 4],
        start: "10:30",
        end: "11:45",
        location: "Frey 70"
    },

    {
        name: "Materials Lab",
        days: [1],
        start: "13:00",
        end: "15:50",
        location: "Frey 049"
    },

    {
        name: "Industrial Automation Lab",
        days: [2],
        start: "13:20",
        end: "16:00",
        location: "Frey 068"
    },

    {
        name: "Seminar",
        days: [4],
        start: "12:00",
        end: "12:50",
        location: "Kline 104"
    }

];


// ======================================================
// APP
// ======================================================

const className = document.getElementById("class-name");
const classTime = document.getElementById("class-time");
const classLocation = document.getElementById("class-location");

const statusLabel = document.getElementById("status-label");

const countdown = document.getElementById("countdown");
const currentTime = document.getElementById("current-time");

const refreshButton =
    document.getElementById("refresh-button");


function getClassDate(dayOffset, timeString) {

    const now = new Date();

    const date = new Date(now);

    date.setDate(now.getDate() + dayOffset);

    const [hour, minute] =
        timeString.split(":").map(Number);

    date.setHours(hour, minute, 0, 0);

    return date;
}


function findNextClass() {

    const now = new Date();

    let possibilities = [];

    // Search today plus the next 7 days
    for (let offset = 0; offset <= 7; offset++) {

        const checkDate = new Date(now);

        checkDate.setDate(
            now.getDate() + offset
        );

        const dayNumber =
            checkDate.getDay();


        for (const course of classSchedule) {

            if (!course.days.includes(dayNumber)) {
                continue;
            }

            const start =
                getClassDate(offset, course.start);

            const end =
                getClassDate(offset, course.end);


            // Currently IN this class
            if (
                now >= start &&
                now <= end
            ) {

                return {
                    type: "current",
                    course,
                    start,
                    end
                };
            }


            // Upcoming class
            if (start > now) {

                possibilities.push({
                    type: "next",
                    course,
                    start,
                    end
                });

            }

        }

    }


    possibilities.sort(
        (a, b) => a.start - b.start
    );


    return possibilities[0] || null;

}


function formatClassTime(date) {

    return date.toLocaleTimeString(
        [],
        {
            hour: "numeric",
            minute: "2-digit"
        }
    );

}


function formatDay(date) {

    const now = new Date();

    const tomorrow = new Date(now);

    tomorrow.setDate(
        now.getDate() + 1
    );


    if (
        date.toDateString() ===
        now.toDateString()
    ) {
        return "Today";
    }


    if (
        date.toDateString() ===
        tomorrow.toDateString()
    ) {
        return "Tomorrow";
    }


    return date.toLocaleDateString(
        [],
        {
            weekday: "long"
        }
    );

}


function formatCountdown(targetDate) {

    const now = new Date();

    const difference =
        targetDate - now;


    const totalMinutes =
        Math.floor(
            difference / 60000
        );


    if (totalMinutes < 1) {
        return "Starting now";
    }


    if (totalMinutes < 60) {

        return `Starts in ${totalMinutes} min`;

    }


    const hours =
        Math.floor(totalMinutes / 60);

    const minutes =
        totalMinutes % 60;


    if (hours < 24) {

        if (minutes === 0) {
            return `Starts in ${hours} hr`;
        }

        return `Starts in ${hours} hr ${minutes} min`;

    }


    return "";

}


function updateApp() {

    const result =
        findNextClass();


    const now =
        new Date();


    currentTime.textContent =
        `Checked ${now.toLocaleTimeString(
            [],
            {
                hour: "numeric",
                minute: "2-digit"
            }
        )}`;


    if (!result) {

        statusLabel.textContent =
            "YOU'RE FREE";

        className.textContent =
            "No upcoming classes";

        classTime.textContent = "";

        classLocation.textContent =
            "Go cause problems elsewhere.";

        countdown.textContent = "";

        return;
    }


    const course =
        result.course;


    className.textContent =
        course.name;


    classLocation.textContent =
        course.location;


    if (result.type === "current") {

        statusLabel.textContent =
            "YOU SHOULD CURRENTLY BE IN";

        classTime.textContent =
            `Until ${formatClassTime(result.end)}`;

        countdown.textContent =
            "If you're scanning this because you forgot where class is... impressive.";

    }

    else {

        statusLabel.textContent =
            "NEXT CLASS";

        classTime.textContent =
            `${formatDay(result.start)} • ${formatClassTime(result.start)}`;

        countdown.textContent =
            formatCountdown(result.start);

    }

}


refreshButton.addEventListener(
    "click",
    updateApp
);


updateApp();


// Refresh automatically once per minute
setInterval(
    updateApp,
    60000
);