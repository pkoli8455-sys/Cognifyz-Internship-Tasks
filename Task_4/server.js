const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Display registration form
app.get("/", (req, res) => {
    res.render("index");
});

// Handle registration
app.post("/register", (req, res) => {
    const { name, email, phone, course } = req.body;

    const toArray = value =>
        Array.isArray(value) ? value : value ? [value] : [];

    const education = toArray(req.body.qualification);
    const institutions = toArray(req.body.institution);
    const years = toArray(req.body.year);

    if (!name || name.trim().length < 3 ||
        !email || !phone || !course) {
        return res.status(400).send("Please enter valid personal details.");
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        return res.status(400).send("Enter a valid 10-digit phone number.");
    }

    if (
        education.length === 0 ||
        education.some((item, i) =>
            !item.trim() ||
            !institutions[i]?.trim() ||
            !years[i]?.trim()
        )
    ) {
        return res.status(400).send("Please complete all education details.");
    }

    const student = {
        name,
        email,
        phone,
        course,
        education: education.map((qualification, index) => ({
            qualification,
            institution: institutions[index],
            year: years[index]
        }))
    };

    res.render("success", { student });
});

// Start server
app.listen(3002, () => {
    console.log("Task 4 server running at http://localhost:3002");
});