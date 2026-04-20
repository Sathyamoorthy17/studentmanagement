# 🎓 Student Management System

A full-stack **Student Management System** built using **Spring Boot, MySQL, and JavaScript**, supporting complete CRUD operations with a clean UI.

---

## 🚀 Features

* ✅ Add Student
* ✅ View All Students
* ✅ Update Student Details
* ✅ Delete Student
* ✅ Search Students (by name, email, department, course)
* ✅ REST API Integration
* ✅ Responsive UI

---

## 🛠️ Tech Stack

* 🎨 Frontend: HTML, CSS, JavaScript
* ⚙️ Backend: Spring Boot (Java)
* 🗄️ Database: MySQL
* 🔗 API: RESTful APIs

---

## 📁 Project Structure

```text
studentmanagement/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── src/main/java/com/example/studentmanagement/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── entity/
│   ├── exception/
│   └── StudentmanagementApplication.java
│
├── src/main/resources/
│   └── application.properties
│
├── pom.xml
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Sathyamoorthy17/studentmanagement.git
cd studentmanagement
```

---

### 2️⃣ Setup MySQL Database

```sql
CREATE DATABASE student_db;

USE student_db;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    department VARCHAR(100),
    course VARCHAR(100),
    phone VARCHAR(15)
);
```

---

### 3️⃣ Configure Backend

Update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_db
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

### 4️⃣ Run Backend

Run:

```bash
StudentmanagementApplication.java
```

Server starts at:

```text
http://localhost:8080
```

---

### 5️⃣ Run Frontend

Open this file in browser:

```text
frontend/index.html
```

---

### 6️⃣ Connect Frontend to Backend

Make sure in `script.js`:

```js
const API_URL = "http://localhost:8080/api/students";
```

---

## 📡 API Endpoints

| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| POST   | /api/students        | Create student    |
| GET    | /api/students        | Get all students  |
| GET    | /api/students/{id}   | Get student by ID |
| PUT    | /api/students/{id}   | Update student    |
| DELETE | /api/students/{id}   | Delete student    |
| GET    | /api/students/search | Search students   |

---

## 🧠 What I Learned

* REST API development using Spring Boot
* Database integration with JPA & MySQL
* Frontend-backend communication
* CRUD operations in real-world applications
* Search functionality implementation

---

## 🚀 Future Improvements

* 🔐 JWT Authentication (Login System)
* 📊 Pagination & Sorting
* ☁️ AWS Deployment
* ⚛️ React Frontend
* 📄 Swagger API Documentation

---

## 👨‍💻 Author

**Sathyamoorthy P**

* GitHub: https://github.com/Sathyamoorthy17

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
