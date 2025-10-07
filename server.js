const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json()); // parse JSON body

// 1) Serve home.html at /home
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});

// 2) Serve JSON data from user.json at /profile
app.get('/profile', (req, res, next) => {
  fs.readFile(path.join(__dirname, 'user.json'), 'utf8', (err, data) => {
    if (err) return next(err);
    try {
      const user = JSON.parse(data);
      res.json(user);
    } catch (e) {
      next(e);
    }
  });
});

// 3) Login: accepts JSON body {username, password}
app.post('/login', (req, res, next) => {
  const { username, password } = req.body;
  fs.readFile(path.join(__dirname, 'user.json'), 'utf8', (err, data) => {
    if (err) return next(err);
    try {
      const user = JSON.parse(data);
      if (username !== user.username) {
        return res.json({ status: false, message: 'User Name is invalid' });
      }
      if (password !== user.password) {
        return res.json({ status: false, message: 'Password is invalid' });
      }
      return res.json({ status: true, message: 'User Is valid' });
    } catch (e) {
      next(e);
    }
  });
});

// 4) Logout: username as URL param
app.get('/logout/:username', (req, res) => {
  const { username } = req.params;
  res.send(`<b>${username} successfully logged out.</b>`);
});

// 5) Error handling middleware (returns 500 "Server Error")
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Server Error');
});

// Start server (dynamic port binding)
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
