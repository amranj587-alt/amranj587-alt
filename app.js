const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index', { error: null });
});

app.post('/', (req, res) => {
    const email = req.body.email;
    if (!email || email.trim() === '') {
        return res.render('index', { error: 'Email is Required' });
    }
  res.render('index', { error: null });
});

app.listen(PORT, () => {
    console.log(`Listening at http://localhost:${PORT}`);
});

