// =====================================
// 1. Student Class
// =====================================

class Student {

    // Private Fields
    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        if (!name || name.trim() === "") {
            throw new Error("Please enter student name!");
        }

        this.name = name.trim();

        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;
    }

    // Validation Method
    #validateNumber(value, fieldName) {

        if (value === "" || value === null || value === undefined) {
            throw new Error(`${fieldName} cannot be empty!`);
        }

        if (typeof value === "string" && value.trim() === "") {
            throw new Error(`${fieldName} cannot be empty!`);
        }

        const number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error(
                `${fieldName} must be between 0 and 100!`
            );
        }

        return number;
    }

    // Setters
    set subject1(value) {
        this.#subject1 = this.#validateNumber(value, "Subject 1");
    }

    set subject2(value) {
        this.#subject2 = this.#validateNumber(value, "Subject 2");
    }

    set subject3(value) {
        this.#subject3 = this.#validateNumber(value, "Subject 3");
    }

    set attendance(value) {
        this.#attendance = this.#validateNumber(value, "Attendance");
    }

    // Getters
    get subject1() {
        return this.#subject1;
    }

    get subject2() {
        return this.#subject2;
    }

    get subject3() {
        return this.#subject3;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    get average() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }

}


// =====================================
// 2. Students Array
// =====================================

let studentsList = [];


// =====================================
// 3. Get HTML Elements
// =====================================

const studentNameInput = document.getElementById("studentName");

const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");

const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const graceBtn = document.getElementById("graceBtn");

const errorMessage = document.getElementById("errorMessage");

const studentsContainer = document.getElementById("studentsContainer");

const reportContainer = document.getElementById("reportContainer");


// =====================================
// 4. Add Student Function
// =====================================

addStudentBtn.addEventListener("click", function () {

    try {

        // Get Values
        const name = studentNameInput.value;

        const subject1 = subject1Input.value;
        const subject2 = subject2Input.value;
        const subject3 = subject3Input.value;

        const attendance = attendanceInput.value;

        // Create New Student Object
        const student = new Student(
            name,
            subject1,
            subject2,
            subject3,
            attendance
        );

        // Push Student Into Array
        studentsList.push(student);

        // Clear Previous Error
        errorMessage.textContent = "";
        errorMessage.classList.add("d-none");

        // Display Student On Screen
        const li = document.createElement("li");

        li.className = "list-group-item";

        li.textContent =
            `${student.name} | Average: ${student.average.toFixed(2)} | Attendance: ${student.attendance}%`;

        studentsContainer.appendChild(li);

        // Clear Inputs
        studentNameInput.value = "";
        subject1Input.value = "";
        subject2Input.value = "";
        subject3Input.value = "";
        attendanceInput.value = "";

        // Clear Old Report
        reportContainer.innerHTML = `
            <p class="text-muted">
                Activate the Grace Committee to generate a new report.
            </p>
        `;

    }

    catch (error) {

        // Display Error On Screen
        errorMessage.textContent = error.message;

        errorMessage.classList.remove("d-none");

    }

});


// =====================================
// 5. Grace Committee
// =====================================

graceBtn.addEventListener("click", function () {

    // Check If There Are Students
    if (studentsList.length === 0) {

        reportContainer.innerHTML = `
            <div class="alert alert-warning">
                No students have been added yet!
            </div>
        `;

        return;
    }


    // Step 1: Filter
    // Get Students With Average Between 40 And 49

    const strugglingStudents = studentsList.filter(function (student) {

        return student.average >= 40 && student.average <= 49;

    });


    // Check If There Are No Struggling Students

    if (strugglingStudents.length === 0) {

        reportContainer.innerHTML = `
            <div class="alert alert-info">
                No students need the Grace Committee.
            </div>
        `;

        return;
    }


    // Step 2: Map
    // Add 5 Grace Marks To Each Student Average

    const updatedStudents = strugglingStudents.map(function (student) {

        return {
            name: student.name,
            oldAverage: student.average,
            newAverage: student.average + 5
        };

    });


    // Step 3: Reduce
    // Calculate Total New Averages

    const totalAverage = updatedStudents.reduce(function (total, student) {

        return total + student.newAverage;

    }, 0);


    // Calculate General Average

    const generalAverage = totalAverage / updatedStudents.length;


    // Step 4: Display Final Report

    const studentsHTML = updatedStudents.map(function (student) {

        return `
            <div class="report-student">

                <h5>${escapeHTML(student.name)}</h5>

                <p>
                    Old Average:
                    ${student.oldAverage.toFixed(2)}
                </p>

                <p>
                    New Average:
                    <strong class="text-success">
                        ${student.newAverage.toFixed(2)}
                    </strong>
                </p>

            </div>
        `;

    }).join("");


    reportContainer.innerHTML = `

        <h4>Grace Committee Final Report</h4>

        <hr>

        <p>
            <strong>Number of Struggling Students:</strong>
            ${updatedStudents.length}
        </p>

        <h5>Students Details:</h5>

        ${studentsHTML}

        <hr>

        <h5>
            General Average After Grace:
            <span class="text-success">
                ${generalAverage.toFixed(2)}
            </span>
        </h5>

    `;

});


// =====================================
// 6. Escape HTML
// =====================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (char) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];

    });

}