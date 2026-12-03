const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// EJS setup
app.set('view engine', 'ejs');

// Temporary storage
let students = [];

// Home page
app.get('/', (req, res) => {
    res.render('index', { error: null });
});

// Registration form submission
app.post('/register', (req, res) => {

    const { name, email, phone, password, confirmPassword } = req.body;

    // Server-side validation
    if (!name || !email || !phone || !password || !confirmPassword) {
        return res.render('index', {
            error: 'All fields are required!'
        });
    }

    if (password.length < 8) {
        return res.render('index', {
            error: 'Password must contain at least 8 characters!'
        });
    }

    if (password !== confirmPassword) {
        return res.render('index', {
            error: 'Passwords do not match!'
        });
    }

    // Store student temporarily (do not store real passwords in production)
    students.push({
        name,
        email,
        phone
    });

    res.render('success', { student: { name, email, phone } });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});