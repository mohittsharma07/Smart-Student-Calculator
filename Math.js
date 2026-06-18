const toolSelect = document.querySelector("#toolSelect");
const num1 = document.querySelector("#num1");
const num2 = document.querySelector("#num2");
const calculateBtn = document.querySelector("#calculateBtn");
const result = document.querySelector("#result");
const themeBtn = document.querySelector("#themeBtn");


toolSelect.addEventListener("change", () => {

    const tool = toolSelect.value;

    if (
        tool === "square" || tool === "cube" || tool === "sqrt" || tool === "factorial"
    ) {
        num2.parentElement.style.display = "none";
    }
    else {
        num2.parentElement.style.display = "block";
    }

    result.innerText = "0";
});

calculateBtn.addEventListener("click", () => {

    const tool = toolSelect.value;

    if (tool === "") {
        alert("Please select a tool.");
        return;
    }

    if (num1.value === "") {
        alert("Please enter First Value.");
        return;
    }

    const value1 = Number(num1.value);
    const value2 = Number(num2.value);

    let answer;

    switch (tool) {

        case "square":
            answer = value1 * value1;
            break;

        case "cube":
            answer = value1 * value1 * value1;
            break;

        case "sqrt":

            if (value1 < 0) {
                result.innerText = "Invalid Input";
                return;
            }

            answer = Math.sqrt(value1).toFixed(4);
            break;

        case "power":

            if (num2.value === "") {
                alert("Please enter Second Value.");
                return;
            }

            answer = value1 ** value2;
            break;

        case "hcf":

            if (value1 <= 0 || value2 <= 0) {
                result.innerText = "Invalid Input";
                return;
            }

            let hcf;

            for (let i = 1; i <= value1 && i <= value2; i++) {
                if (value1 % i === 0 && value2 % i === 0) {
                    hcf = i;
                }
            }

            answer = hcf;
            break;

        case "lcm":

            if (value1 <= 0 || value2 <= 0) {
                result.innerText = "Invalid Input";
                return;
            }

            let max = Math.max(value1, value2);

            while (true) {

                if (
                    max % value1 === 0 &&
                    max % value2 === 0
                ) {
                    answer = max;
                    break;
                }

                max++;
            }

            break;

        case "percentage":

            if (num2.value === "" || value2 === 0) {
                result.innerText = "Invalid Input";
                return;
            }

            answer =
                ((value1 / value2) * 100).toFixed(2) + "%";

            break;

        case "factorial":

            if (
                value1 < 0 ||
                !Number.isInteger(value1)
            ) {
                result.innerText = "Invalid Input";
                return;
            }

            let fact = 1;

            for (let i = 1; i <= value1; i++) {
                fact *= i;
            }

            answer = fact;

            break;

        default:
            answer = "Error";
    }

    result.innerText = answer;

});

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerText = "☀️ Light Mode";
    }
    else {
        themeBtn.innerText = "🌙 Dark Mode";
    }

});