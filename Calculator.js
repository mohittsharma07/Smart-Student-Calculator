const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".btn");
const themeBtn = document.querySelector("#themeBtn");

buttons.forEach((btn) => {
    
    btn.addEventListener("click", () => {
        
        const value = btn.innerText;
        
        if (value === "C") {
            display.value = "";
        }

        else if (value === "⌫") {
            display.value = display.value.slice(0, -1);
        }

        else if (value === "=") {

            try {

                let expression = display.value;

                expression = expression.replace(/÷/g, "/");
                expression = expression.replace(/×/g, "*");
                expression = expression.replace(/−/g, "-");

                display.value = eval(expression);

            } catch (error) {
                display.value = "Error";
            }

        }
        else if (value === "%") {

            try {

                let expression = display.value;

                expression = expression.replace(/÷/g, "/");
                expression = expression.replace(/×/g, "*");
                expression = expression.replace(/−/g, "-");

                display.value = eval(expression) / 100;

            } catch (error) {
                display.value = "Error";
            }

        }

        else {

            if (display.value === "Error") {
                display.value = "";
            }

            display.value += value;
        }

    });

});

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerText = "☀️ Light Mode";
    } else {
        themeBtn.innerText = "🌙 Dark Mode";
    }

});