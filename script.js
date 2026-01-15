const form = document.getElementById("studentForm");

// Selecting table body where students will be displayed
const table = document.getElementById("studentTable");

// Fetch students from localStorage or initialize empty array
let students = JSON.parse(localStorage.getItem("students")) || [];

// Variable to track edit mode
let editIndex = null;

// Function to render student data in table
function renderTable() {
    table.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        // Creating row using template literals
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.email}</td>
            <td>${student.contact}</td>
            <td>
                <button class="edit" onclick="editStudent(${index})">Edit</button>
                <button class="delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });

    // Enable vertical scrollbar dynamically
    document.querySelector(".table-section").style.overflowY =
        students.length > 4 ? "scroll" : "hidden";
}

// Initial table render
renderTable();


// Add / Update student
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();

    // Validation
    if (!/^[A-Za-z ]+$/.test(name)) {
        alert("Name should contain only letters");
        return;
    }

    if (!/^\d+$/.test(id)) {
        alert("Student ID must be numeric");
        return;
    }

    if (!/^\d{10,}$/.test(contact)) {
        alert("Contact number must be at least 10 digits");
        return;
    }

    if (editIndex === null) {
        students.push({ name, id, email, contact });
    } else {
        students[editIndex] = { name, id, email, contact };
        editIndex = null;
    }

    localStorage.setItem("students", JSON.stringify(students));
    form.reset();
    renderTable();
});

// Edit
function editStudent(index) {
    const student = students[index];
    document.getElementById("name").value = student.name;
    document.getElementById("studentId").value = student.id;
    document.getElementById("email").value = student.email;
    document.getElementById("contact").value = student.contact;
    editIndex = index;
}

// Delete
function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    renderTable();
}