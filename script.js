// --- TASK 1 ---
console.log("JavaScript is connected");

const statusParagraph = document.getElementById("status");
const changeButton = document.getElementById("changeButton");

changeButton.addEventListener("click", function() {
    statusParagraph.textContent = "Button clicked successfully";
});


// --- TASK 2 ---
const studentName = "Sara";
let marks = 72;
const bonusMarks = 5;

console.log("Student Name:", studentName);
console.log("Initial Marks:", marks);

marks = marks + bonusMarks;
console.log("Updated Marks:", marks);

console.log("Type of studentName:", typeof studentName);
console.log("Type of marks:", typeof marks);

let isPassed = marks >= 50;
console.log("Are marks 50 or above?", isPassed);


// --- TASK 3 ---
let studentMarks = 85;
let grade;

if (studentMarks >= 80) {
    grade = "A";
} else if (studentMarks >= 70) {
    grade = "B";
} else if (studentMarks >= 60) {
    grade = "C";
} else if (studentMarks >= 50) {
    grade = "D";
} else {
    grade = "F";
}
console.log("Marks:", studentMarks, "| Grade:", grade);

studentMarks = 65;
if (studentMarks >= 80) {
    grade = "A";
} else if (studentMarks >= 70) {
    grade = "B";
} else if (studentMarks >= 60) {
    grade = "C";
} else if (studentMarks >= 50) {
    grade = "D";
} else {
    grade = "F";
}
console.log("Marks:", studentMarks, "| Grade:", grade);

studentMarks = 40;
if (studentMarks >= 80) {
    grade = "A";
} else if (studentMarks >= 70) {
    grade = "B";
} else if (studentMarks >= 60) {
    grade = "C";
} else if (studentMarks >= 50) {
    grade = "D";
} else {
    grade = "F";
}
console.log("Marks:", studentMarks, "| Grade:", grade);


// --- TASK 4 ---
function checkResult(marks) {
    if (marks >= 50) {
        return "PASS";
    } else {
        return "FAIL";
    }
}

let result1 = checkResult(75);
let result2 = checkResult(35);

console.log("Marks 75 Result:", result1);
console.log("Marks 35 Result:", result2);


// --- TASK 5 ---
const sampleMarks = [62, 75, 81, 49, 90];

console.log("First mark:", sampleMarks[0]);
console.log("Third mark:", sampleMarks[2]);

console.log("All five marks:");
for (let i = 0; i < sampleMarks.length; i++) {
    console.log(sampleMarks[i]);
}


// --- TASK 6 ---
const student = {
    name: "Ali",
    rollNumber: "241001",
    marks: 85
};

console.log("Student Name:", student.name);
console.log("Student Marks:", student.marks);

const studentJSON = JSON.stringify(student);
console.log("JSON Text:", studentJSON);

const parsedStudent = JSON.parse(studentJSON);
console.log("Parsed Roll Number:", parsedStudent.rollNumber);


// --- TASK 7 ---
const firstMarksInput = document.getElementById("firstMarks");
const secondMarksInput = document.getElementById("secondMarks");
const addButton = document.getElementById("addButton");
const totalParagraph = document.getElementById("total");

addButton.addEventListener("click", function() {
    const num1 = Number(firstMarksInput.value);
    const num2 = Number(secondMarksInput.value);
    const sum = num1 + num2;

    totalParagraph.textContent = sum;
});