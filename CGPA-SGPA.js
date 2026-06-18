const addSubjectBtn = document.querySelector("#addSubjectBtn");
const calculateBtn = document.querySelector("#calculateBtn");
const subjectsContainer = document.querySelector("#subjects-container");
const themeBtn = document.querySelector("#themeBtn");

addSubjectBtn.addEventListener("click", () => {

    const subjectDiv = document.createElement("div");

    subjectDiv.classList.add("subject");

    subjectDiv.innerHTML = `
        <input
            type="text"
            class="subject-name"
            placeholder="Enter Subject Name"
        >

        <input
            type="number"
            class="marks"
            placeholder="Enter Marks"
            min="0"
            max="100"
        >

        <button class="remove-btn">❌</button>
    `;

    subjectsContainer.appendChild(subjectDiv);
});

subjectsContainer.addEventListener("click", (e) => {

    if (e.target.classList.contains("remove-btn")) {

        const subjectRow = e.target.parentElement;

        subjectRow.remove();
    }

});

function getGrade(mark) {

    if (mark >= 90) return "O";
    if (mark >= 80) return "A+";
    if (mark >= 70) return "A";
    if (mark >= 60) return "B+";
    if (mark >= 50) return "B";
    if (mark >= 40) return "C";

    return "F";
}


function getGradePoint(mark) {

    if (mark >= 90) return 10;
    if (mark >= 80) return 9;
    if (mark >= 70) return 8;
    if (mark >= 60) return 7;
    if (mark >= 50) return 6;
    if (mark >= 40) return 5;

    return 0;
}


calculateBtn.addEventListener("click", () => {

    const subjectNames =
        document.querySelectorAll(".subject-name");

    const marksInputs =
        document.querySelectorAll(".marks");

    const tableBody =
        document.querySelector("#resultTableBody");

    tableBody.innerHTML = "";

    let totalMarks = 0;
    let totalGradePoints = 0;
    let validSubjects = 0;

    marksInputs.forEach((input, index) => {

        if (input.value === "") return;

        const mark = Number(input.value);

        if (mark < 0 || mark > 100) {
            alert("Marks should be between 0 and 100");
            return;
        }

        const subject =
            subjectNames[index].value ||
            `Subject ${index + 1}`;

        const grade =
            getGrade(mark);

        const gradePoint =
            getGradePoint(mark);

        totalMarks += mark;
        totalGradePoints += gradePoint;
        validSubjects++;

        tableBody.innerHTML += `
            <tr>
                <td>${subject}</td>
                <td>${mark}</td>
                <td>${grade}</td>
                <td>${gradePoint}</td>
            </tr>
        `;
    });

    if (validSubjects === 0) {
        alert("Please enter marks.");
        return;
    }

    const averageMarks =
        totalMarks / validSubjects;

    const sgpa =
        totalGradePoints / validSubjects;

    const cgpa = sgpa;

    const percentage =
        sgpa * 9.5;

    let overallGrade;

    if (percentage >= 90)
        overallGrade = "O";
    else if (percentage >= 80)
        overallGrade = "A+";
    else if (percentage >= 70)
        overallGrade = "A";
    else if (percentage >= 60)
        overallGrade = "B+";
    else if (percentage >= 50)
        overallGrade = "B";
    else if (percentage >= 40)
        overallGrade = "C";
    else
        overallGrade = "F";

    document.querySelector("#totalSubjects").innerText =
        validSubjects;

    document.querySelector("#averageMarks").innerText =
        averageMarks.toFixed(2);

    document.querySelector("#sgpa").innerText =
        sgpa.toFixed(2);

    document.querySelector("#cgpa").innerText =
        cgpa.toFixed(2);

    document.querySelector("#percentage").innerText =
        percentage.toFixed(2) + "%";

    document.querySelector("#overallGrade").innerText =
        overallGrade;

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