const express = require("express");
const app = express();
app.set("view engine", "ejs");

const PORT = 3003;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Display frontend
app.get("/", (req, res) => {
    res.render("index");
});

// Temporary student storage
let students = [];
let nextId = 1;

// CREATE - Add a student
app.post("/api/students", (req, res) => {
    const { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            message: "Please provide name, email and course."
        });
    }

    const newStudent = {
        id: nextId++,
        name,
        email,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully!",
        student: newStudent
    });
});

// READ - Get all students
app.get("/api/students", (req, res) => {
    res.json(students);
});

// UPDATE - Update student details
app.put("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(item => item.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found."
        });
    }

    const { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            message: "All fields are required."
        });
    }

    student.name = name;
    student.email = email;
    student.course = course;

    res.json({
        message: "Student updated successfully!",
        student
    });
});

// DELETE - Remove a student
app.delete("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const studentIndex = students.findIndex(item => item.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found."
        });
    }

    students.splice(studentIndex, 1);

    res.json({
        message: "Student deleted successfully!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Task 5 server running at http://localhost:${PORT}`);
});