const dob = document.querySelector("#dob");
const calculateBtn = document.querySelector("#calculateBtn");

const years = document.querySelector("#Years");
const months = document.querySelector("#Months");
const days = document.querySelector("#Days");

const totalDays = document.querySelector("#totalDays");
const totalHours = document.querySelector("#totalHours");
const totalMinutes = document.querySelector("#totalMinutes");
const totalSeconds = document.querySelector("#totalSeconds");

const nextBirthday = document.querySelector("#nextBirthday");
const birthdayCountdown = document.querySelector("#birthdayCountdown");

const themeBtn = document.querySelector("#themeBtn");
const result = document.querySelector("#result");

let countdownInterval;

calculateBtn.addEventListener("click", () => {

    if (dob.value === "") {
        alert("Please select your Date of Birth");
        return;
    }

    const birthDate = new Date(dob.value);
    const today = new Date();

    if (birthDate > today) {
        alert("Future date is not allowed!");
        return;
    }

    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonths = today.getMonth() - birthDate.getMonth();
    let ageDays = today.getDate() - birthDate.getDate();

    if (ageDays < 0) {
        ageMonths--;

        const prevMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        ageDays += prevMonth.getDate();
    }

    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }

    years.innerText = `👤 Years : ${ageYears}`;
    months.innerText = `📅 Months : ${ageMonths}`;
    days.innerText = `🗓️ Days : ${ageDays}`;

    const diff = today - birthDate;

    totalDays.innerText =
        `📆 Total Days : ${Math.floor(diff / (1000 * 60 * 60 * 24))}`;

    totalHours.innerText =
        `⏰ Total Hours : ${Math.floor(diff / (1000 * 60 * 60))}`;

    totalMinutes.innerText =
        `⌛ Total Minutes : ${Math.floor(diff / (1000 * 60))}`;

    totalSeconds.innerText =
        `⚡ Total Seconds : ${Math.floor(diff / 1000)}`;

    result.style.display = "block";


    clearInterval(countdownInterval);

    function updateBirthdayCountdown() {

        const now = new Date();

        let nextBirthdayDate = new Date(
            now.getFullYear(),
            birthDate.getMonth(),
            birthDate.getDate()
        );

        if (nextBirthdayDate < now) {
            nextBirthdayDate.setFullYear(
                now.getFullYear() + 1
            );
        }

        const diffBirthday = nextBirthdayDate - now;

        const daysLeft = Math.floor(
            diffBirthday / (1000 * 60 * 60 * 24)
        );

        const hoursLeft = Math.floor(
            (diffBirthday / (1000 * 60 * 60)) % 24
        );

        const minutesLeft = Math.floor(
            (diffBirthday / (1000 * 60)) % 60
        );

        const secondsLeft = Math.floor(
            (diffBirthday / 1000) % 60
        );

        nextBirthday.innerText =
            `🎂 Next Birthday : ${nextBirthdayDate.toDateString()}`;

        birthdayCountdown.innerText =
            `⏳ ${daysLeft} Days ${hoursLeft} Hours ${minutesLeft} Minutes ${secondsLeft} Seconds Left`;
    }

    updateBirthdayCountdown();

    countdownInterval = setInterval(
        updateBirthdayCountdown,
        1000
    );
});

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (
        document.body.classList.contains("dark-mode")
    ) {
        themeBtn.innerText = "☀️Light Mode";
    } else {
        themeBtn.innerText = "🌙Dark Mode";
    }
});