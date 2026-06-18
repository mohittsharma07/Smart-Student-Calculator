const calculateBtn = document.querySelector("#calculateBtn");

const loanAmountInput = document.querySelector("#loanAmount");
const interestRateInput = document.querySelector("#interestRate");
const loanTenureInput = document.querySelector("#loanTenure");

const emiOutput = document.querySelector("#emi");
const totalPaymentOutput = document.querySelector("#totalPayment");
const totalInterestOutput = document.querySelector("#totalInterest");

const themeBtn = document.querySelector("#themeBtn");

calculateBtn.addEventListener("click", () => {

    const loanAmount = Number(loanAmountInput.value);
    const interestRate = Number(interestRateInput.value);
    const loanTenure = Number(loanTenureInput.value);
    
    if (
        !loanAmount ||
        !interestRate ||
        !loanTenure ||
        loanAmount <= 0 ||
        interestRate <= 0 ||
        loanTenure <= 0
    ) {
        alert("Please enter valid values.");
        return;
    }

    const monthlyRate = interestRate / 12 / 100;

    const totalMonths = loanTenure * 12;

    const emi =
        (loanAmount *
            monthlyRate *
            Math.pow(1 + monthlyRate, totalMonths))
        /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

    const totalPayment = emi * totalMonths;

    const totalInterest = totalPayment - loanAmount;

    emiOutput.innerText = emi.toFixed(2);

    totalPaymentOutput.innerText =
        totalPayment.toFixed(2);

    totalInterestOutput.innerText =
        totalInterest.toFixed(2);

});

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.innerText = "☀️ Light Mode";
    }
    else{
        themeBtn.innerText = "🌙 Dark Mode";
    }

});