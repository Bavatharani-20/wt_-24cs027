// Task 4: JavaScript program to calculate Total, Average, Grade, Pass/Fail
// Demonstrates: Variables & Data Types, Literals, Operators, Selection & Iteration, Functions

function calculateGrade() {
  // --- Variables & Data Types: array of Numbers read from inputs ---
  const subjectIds = ["s1", "s2", "s3", "s4", "s5"]; // array literal of Strings
  let marks = []; // will hold Number values

  // --- Iteration statement: for loop to collect and validate marks ---
  for (let i = 0; i < subjectIds.length; i++) {
    let value = Number(document.getElementById(subjectIds[i]).value); // type conversion
    if (isNaN(value) || value < 0 || value > 100) {
      alert("Please enter valid marks (0-100) for all 5 subjects.");
      return; // exit function early
    }
    marks.push(value);
  }

  // --- Function call: computing total and average using helper functions ---
  const total = getTotal(marks);
  const average = getAverage(total, marks.length);
  const grade = getGrade(average);        // Selection statement inside
  const status = average >= 40 ? "Pass" : "Fail"; // Ternary operator (Operators)

  displayResult(total, average, grade, status);
}

// User-defined function: sums an array of numbers using iteration
function getTotal(marksArray) {
  let sum = 0; // Literal: numeric literal 0
  for (let m of marksArray) { // for-of loop (iteration statement)
    sum += m; // Arithmetic/assignment operator
  }
  return sum;
}

// User-defined function: computes average using division operator
function getAverage(total, count) {
  return (total / count).toFixed(2); // Operators: division; returns String via toFixed
}

// User-defined function: determines grade using Selection statements (if-else if)
function getGrade(average) {
  average = Number(average);
  if (average >= 90) {
    return "A+";
  } else if (average >= 80) {
    return "A";
  } else if (average >= 70) {
    return "B";
  } else if (average >= 60) {
    return "C";
  } else if (average >= 40) {
    return "D";
  } else {
    return "F";
  }
}

// User-defined function: renders the result block in the DOM
function displayResult(total, average, grade, status) {
  const resultDiv = document.getElementById("result");
  resultDiv.style.display = "block";
  resultDiv.innerHTML =
    "<p><strong>Total:</strong> " + total + "</p>" +
    "<p><strong>Average:</strong> " + average + "</p>" +
    "<p><strong>Grade:</strong> " + grade + "</p>" +
    "<p><strong>Status:</strong> " + status + "</p>";
}
