const express = require('express');
const bodyParser = require('body-parser');
const crypto = require('crypto');

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

const urlDatabase = {};


app.get('/', (req, res) => {
    res.sendFile(__dirname + '/signup.html');
});


app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;

    if (!name || name.length <= 6) {
        return res.send("Error: Name must be longer than 6 characters.");
    }

    if (!password || password.length < 6) {
        return res.send("Error: Password must be at least 6 characters.");
    }

    
    res.sendFile(__dirname + '/urlshortener.html');
});


app.post('/shorten', (req, res) => {
    const { longUrl } = req.body;
    if (!longUrl) return res.send("Error: No URL provided!");

    
    const shortCode = crypto.randomBytes(3).toString('hex');
    urlDatabase[shortCode] = longUrl;

    res.send(`Shortened URL: <a href="/${shortCode}">http://localhost:${port}/${shortCode}</a>`);
});


app.get('/:code', (req, res) => {
    const code = req.params.code;
    const longUrl = urlDatabase[code];

    if (longUrl) {
        res.redirect(longUrl);
    } else {
        res.send("Error: Short URL not found!");
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
