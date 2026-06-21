const students = [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const averageGrade = document.getElementById("averageGrade");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const studentGrade = Number(document.getElementById("studentGrade").value);

    // Validation
    if (studentName === "") {
        alert("Student name cannot be empty.");
        return;
    }

    if (
        isNaN(studentGrade) ||
        studentGrade < 0 ||
        studentGrade > 100
    ) {
        alert("Grade must be a number between 0 and 100.");
        return;
    }

    // Create student object
    const student = {
        id: Date.now(),
        name: studentName,
        grade: studentGrade
    };

    // Add to array
    students.push(student);

    // Update UI
    renderStudents();
    calculateAverage();

    // Clear form
    form.reset();
});

function renderStudents() {
    studentList.innerHTML = "";

    students.forEach((student) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td>
                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        studentList.appendChild(row);
    });
}

function calculateAverage() {
    if (students.length === 0) {
        averageGrade.textContent = 0;
        return;
    }

    let total = 0;

    students.forEach((student) => {
        total += student.grade;
    });

    const average = total / students.length;

    averageGrade.textContent = average.toFixed(2);
}

function deleteStudent(id) {
    const studentIndex = students.findIndex(
        (student) => student.id === id
    );

    if (studentIndex !== -1) {
        students.splice(studentIndex, 1);
    }

    renderStudents();
    calculateAverage();
}