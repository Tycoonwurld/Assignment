// 1. Initial Data Structure & LocalStorage Bonus
let students = JSON.parse(localStorage.getItem('students')) || [];

// DOM Elements
const gradeForm = document.getElementById('gradeForm');
const studentNameInput = document.getElementById('studentName');
const studentGradeInput = document.getElementById('studentGrade');
const studentTableBody = document.getElementById('studentTableBody');
const averageGradeEl = document.getElementById('averageGrade');

// 2. Core Functions

// Calculate and update the average grade
function calculateAverage() {
    if (students.length === 0) {
        return 0;
    }
    const total = students.reduce((sum, student) => sum + student.grade, 0);
    return (total / students.length).toFixed(1);
}

// Render the students array to the DOM
function updateUI() {
    // Clear current table rows
    studentTableBody.innerHTML = '';
    
    const currentAverage = parseFloat(calculateAverage());
    averageGradeEl.textContent = currentAverage;

    // Loop through array and build rows dynamically
    students.forEach(student => {
        const row = document.createElement('tr');
        
        // Bonus Rule: Highlight students scoring above average
        if (students.length > 1 && student.grade > currentAverage) {
            row.classList.add('above-average');
        }

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td><button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button></td>
        `;
        
        studentTableBody.appendChild(row);
    });

    // Save to localStorage
    localStorage.setItem('students', JSON.stringify(students));
}

// 3. Event Handling & Validation

// Add Student Event
gradeForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page refresh

    const name = studentNameInput.value.trim();
    const grade = parseInt(studentGradeInput.value);

    // Validation Rules
    if (name === '') {
        alert('Please enter a valid student name.');
        return;
    }
    if (isNaN(grade) || grade < 0 || grade > 100) {
        alert('Please enter a grade between 0 and 100.');
        return;
    }

    // Create unique ID using current timestamp
    const newStudent = {
        id: Date.now(),
        name: name,
        grade: grade
    };

    // Push to array and update UI
    students.push(newStudent);
    updateUI();

    // Reset Form Fields
    gradeForm.reset();
});

// Delete Student Function (Called via inline onclick)
function deleteStudent(id) {
    // Filter out the student with the matching ID
    students = students.filter(student => student.id !== id);
    
    // Refresh UI & recalculate average
    updateUI();
}

// Initial render on page load (picks up data if it exists in localStorage)
updateUI();