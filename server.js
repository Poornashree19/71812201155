


const signup=require('authenticate/signup.html');
const login=require('authenticate/login.html');

const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;


app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/login.html');
});


app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;

    
    if (!name || name.length <= 6) {
        return res.send("Error: Name must be longer than 6 characters.");
    }

    if (!password || password.length < 6) {
        return res.send("Error: Password must be at least 6 characters.");
    }

    

    res.send(`Signup successful!<br>Name: ${name}<br>Email: ${email}`);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
