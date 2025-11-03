const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Parse form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (like home.html, images, CSS)
app.use(express.static(__dirname)); // allows accessing home.html directly

// Serve signup/login/contact page
app.get(['/', '/login', '/register', '/contact'], (req, res) => {
  res.sendFile(path.join(__dirname, 'signup.html'));
});

// Handle signup form
app.post('/register', (req, res) => {
  const users = JSON.parse(fs.readFileSync('user.json', 'utf8'));

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
    password: req.body.password
  };

  users.push(newUser);
  fs.writeFileSync('user.json', JSON.stringify(users, null, 2));

  // Redirect to login page after successful signup
  res.redirect('/');
});

// Handle login form
app.post('/login', (req, res) => {
  const users = JSON.parse(fs.readFileSync('user.json', 'utf8'));
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    // Redirect to home.html after successful login
    res.redirect('/home.html');
  } else {
    // Stay on login page if credentials are wrong
    res.send(`<h2>❌ Invalid email or password</h2><a href="/">Try again</a>`);
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});