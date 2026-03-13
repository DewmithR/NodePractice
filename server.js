//Constant variables do not change during run time. They are constant. They are declared using the const keyword.
//let and var are used to declare variables that can change during run time. They are not constant. They are declared using the let and var keywords respectively.
//var is function scoped, while let and const are block scoped. This means that variables declared with var are accessible throughout the entire function they are declared in, while variables declared with let and const are only accessible within the block they are declared in (e.g., within a loop or an if statement).

//port config
const PORT = 3001;

//name and batch
let name = "Dewmith";
let batch = "25.1";

//express config
const express = require('express');

//config the server application
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//old method
//app.listen(PORT, function() {
//    console.log(`Server is running on port ${PORT}`);
//});

//what we are using now
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Name: ${name}`);
    console.log(`Batch: ${batch}`);
});

//new method
//app.listen(PORT)

//Hi API
app.get('/api/HI', (req, res) => {
    res.json({message: "HELLO!"});
});

// GET insert Screen
app.get('/insert', (req, res) => {
    res.send(`
        <h1>Welcome</h1>
        <p>Please enter your name to receive a greeting</p>
        <form method="POST" action="/insert">
            <input type="text" name="userName" placeholder="Enter your name"></input><br><br>
            <button type="submit">Get Greeting</button>
        </form>
    `);
});

// POST take in the user's name and redirect
app.post('/insert', (req, res) => {
    userName = req.body.userName;
    res.redirect('/display');
});

// GET display Screen
app.get('/display', (req, res) => {
    res.send(`
        <h1>Hello ${userName}</h1>
        <button onclick="window.history.back()">Go Back</button>
    `);
});