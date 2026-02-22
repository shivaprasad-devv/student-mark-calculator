// Default subjects when page loads
var defaultSubjects = ["Mathematics", "Physics", "Chemistry", "English", "Computer Science"];

// Row counter for unique IDs
var rowCounter = 0;

// Add a subject row to the table
function addSubjectRow(subjectName) {
  var tbody = document.getElementById("subjectRows");
  rowCounter++;

  var rowId = "row-" + rowCounter;
  var name = subjectName || "";

  var row = document.createElement("tr");
  row.id = rowId;

  row.innerHTML =
    '<td><input type="text" placeholder="Subject name" value="' + name + '" /></td>' +
    '<td><input type="number" placeholder="0" min="0" max="100" onchange="showGrade(\'' + rowId + '\')" oninput="showGrade(\'' + rowId + '\')" /></td>' +
    '<td class="grade-cell" id="grade-' + rowId + '">-</td>' +
    '<td><button class="remove-btn" onclick="removeRow(\'' + rowId + '\')">✕</button></td>';

  tbody.appendChild(row);
}

// Remove a subject row
function removeRow(rowId) {
  var row = document.getElementById(rowId);
  if (row) {
    row.remove();
  }
}

// Show grade next to marks as user types
function showGrade(rowId) {
  var row = document.getElementById(rowId);
  var markInput = row.querySelectorAll("input")[1];
  var gradeCell = document.getElementById("grade-" + rowId);

  var marks = parseFloat(markInput.value);

  if (isNaN(marks) || markInput.value === "") {
    gradeCell.textContent = "-";
    return;
  }

  var grade = getGrade(marks);
  gradeCell.textContent = grade;
}

// Calculate grade based on marks out of 100
function getGrade(marks) {
  if (marks >= 90) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  if (marks >= 50) return "D";
  return "F";
}

// Get CSS class for grade color
function getGradeClass(grade) {
  if (grade === "A+" || grade === "A") return "grade-a";
  if (grade === "B") return "grade-b";
  if (grade === "C") return "grade-c";
  if (grade === "D") return "grade-d";
  return "grade-f";
}

// Main function — calculate and show result
function calculateResult() {
  var studentName = document.getElementById("studentName").value.trim();
  var rollNumber = document.getElementById("rollNumber").value.trim();

  if (studentName === "") {
    alert("Please enter student name.");
    return;
  }

  // Get all subject rows
  var rows = document.getElementById("subjectRows").querySelectorAll("tr");

  if (rows.length === 0) {
    alert("Please add at least one subject.");
    return;
  }

  var subjects = [];
  var hasError = false;

  // Loop through each row and read data
  for (var i = 0; i < rows.length; i++) {
    var inputs = rows[i].querySelectorAll("input");
    var subjectName = inputs[0].value.trim();
    var marksValue = inputs[1].value;

    // Check if subject name is filled
    if (subjectName === "") {
      alert("Please fill in all subject names.");
      hasError = true;
      break;
    }

    // Check if marks are filled
    if (marksValue === "") {
      alert("Please enter marks for " + subjectName);
      hasError = true;
      break;
    }

    var marks = parseFloat(marksValue);

    // Check marks range
    if (marks < 0 || marks > 100) {
      alert("Marks must be between 0 and 100 for " + subjectName);
      hasError = true;
      break;
    }

    subjects.push({
      name: subjectName,
      marks: marks,
      grade: getGrade(marks),
      passed: marks >= 35    // 35 is pass mark
    });
  }

  if (hasError) return;

  // Calculate totals
  var totalMarks = 0;

  for (var j = 0; j < subjects.length; j++) {
    totalMarks += subjects[j].marks;
  }

  var maxMarks = subjects.length * 100;
  var percentage = (totalMarks / maxMarks) * 100;
  var overallGrade = getGrade(percentage);

  // Check if student passed all subjects
  var allPassed = true;
  for (var k = 0; k < subjects.length; k++) {
    if (!subjects[k].passed) {
      allPassed = false;
      break;
    }
  }

  // Show result card
  document.getElementById("resultName").textContent = studentName;
  document.getElementById("resultRoll").textContent = rollNumber || "N/A";

  // Build result table rows
  var resultHTML = "";
  for (var s = 0; s < subjects.length; s++) {
    var sub = subjects[s];
    var statusClass = sub.passed ? "status-pass" : "status-fail";
    var statusText = sub.passed ? "Pass" : "Fail";
    var gradeClass = getGradeClass(sub.grade);

    resultHTML +=
      "<tr>" +
      "<td>" + sub.name + "</td>" +
      "<td>" + sub.marks + "</td>" +
      "<td>100</td>" +
      '<td class="' + gradeClass + '">' + sub.grade + "</td>" +
      '<td class="' + statusClass + '">' + statusText + "</td>" +
      "</tr>";
  }

  document.getElementById("resultRows").innerHTML = resultHTML;

  // Show final stats
  document.getElementById("totalMarks").textContent = totalMarks + " / " + maxMarks;
  document.getElementById("percentage").textContent = percentage.toFixed(1) + "%";
  document.getElementById("finalGrade").textContent = overallGrade;

  var passFailEl = document.getElementById("passOrFail");
  if (allPassed) {
    passFailEl.textContent = "PASS";
    passFailEl.className = "result-pass";
  } else {
    passFailEl.textContent = "FAIL";
    passFailEl.className = "result-fail";
  }

  // Show the result card
  document.getElementById("resultCard").style.display = "block";

  // Scroll to result
  document.getElementById("resultCard").scrollIntoView({ behavior: "smooth" });
}

// Load default subjects when page opens
window.onload = function() {
  for (var i = 0; i < defaultSubjects.length; i++) {
    addSubjectRow(defaultSubjects[i]);
  }
};
