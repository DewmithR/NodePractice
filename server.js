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

app.get('/api/HI', (req, res) => {
    res.json({message: "HELLO!"});
});