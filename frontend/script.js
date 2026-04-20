const API_URL = "http://localhost:8080/api/students";

window.onload = loadStudents;

// Load all students + search filter
function loadStudents() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            let searchValue = document.getElementById("search").value.toLowerCase();
            let table = document.getElementById("studentTable");
            table.innerHTML = "";

            let filteredData = data.filter(student =>
                student.name.toLowerCase().includes(searchValue) ||
                student.email.toLowerCase().includes(searchValue) ||
                student.department.toLowerCase().includes(searchValue) ||
                student.course.toLowerCase().includes(searchValue)
            );

            filteredData.forEach(student => {
                let row = `
                    <tr>
                        <td>${student.id}</td>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.department}</td>
                        <td>${student.course}</td>
                        <td>${student.phone}</td>
                        <td>
                            <button onclick="editStudent(${student.id}, '${student.name}', '${student.email}', '${student.department}', '${student.course}', '${student.phone}')">Edit</button>
                            <button onclick="deleteStudent(${student.id})">Delete</button>
                        </td>
                    </tr>
                `;
                table.innerHTML += row;
            });
        });
}

// Add or Update student
function addStudent() {
    let student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        course: document.getElementById("course").value,
        phone: document.getElementById("phone").value
    };

    let method = window.currentId ? "PUT" : "POST";
    let url = window.currentId ? API_URL + "/" + window.currentId : API_URL;

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
        .then(() => {
            alert("Student saved successfully!");
            loadStudents();
            clearForm();
            window.currentId = null;
        });
}

// Edit student
function editStudent(id, name, email, department, course, phone) {
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("department").value = department;
    document.getElementById("course").value = course;
    document.getElementById("phone").value = phone;

    window.currentId = id;
}

// Delete student
function deleteStudent(id) {
    fetch(API_URL + "/" + id, {
        method: "DELETE"
    }).then(() => loadStudents());
}

// Clear form
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";
    document.getElementById("course").value = "";
    document.getElementById("phone").value = "";
}
