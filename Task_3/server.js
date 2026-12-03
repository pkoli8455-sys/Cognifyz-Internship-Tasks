const express = require('express');

const app = express();
const PORT = 3001;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// EJS setup
app.set('view engine', 'ejs');

// Home page
app.get('/', (req, res) => {
    res.render('index');
});

// Registration
app.post('/register', (req, res) => {

    const { name, email, phone, course } = req.body;

    if (!name || !email || !phone || !course) {
        return res.send('Please fill in all fields!');
    }

    const student = {
        name,
        email,
        phone,
        course
    };

    res.render('success', { student });
});

// Start server
app.listen(PORT, () => {
    console.log(`Task 3 server running at http://localhost:${PORT}`);
});