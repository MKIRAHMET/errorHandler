const express = require('express');



const app = express();
const port = 3000;

app.use((err, req, res, next) => {
    // Set default values for status code and status if not provided in the error object
    err.statusCode = err.statusCode || 500;
    err.status = err.status || "Error";

    // Log the error stack to the console for debugging purposes
    console.log(err.stack);

    // Send a JSON response with formatted error details
    res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
    });
});
// GET endpoint
app.get('/', async (req, res) => {
    res.send("This endpoint works.")
});

// GET endpoint
app.get('/squarenumber/:num', async (req, res,next) => {
    let x = req.params.num;
    if (isNaN(x)){
        next(new Error("Input not a number")); // Pass the error to the next middleware
        return;
    }
    res.json({"square":x*x});
});

// GET endpoint
app.get('/cubenumber/:num', async (req, res,next) => {
    let x = req.params.num;
    if (isNaN(x)){
        const err = new Error('Invalid input');
        err.statusCode = 400;
        err.details = 'The input must be a number';
        next(err);
    } else {
        res.json({"cube":x*x*x});
    }
});

app.get('/getelementatindex/:mystr/:idx', async (req, res,next) => {
    let mystr = req.params.mystr;
    let idx = req.params.idx;
    if (isNaN(idx) || idx < 0 || idx >= mystr.length) {
        const err = new Error('Invalid index');
        err.statusCode = 400;
        err.details = 'Index must be a valid number within the string length';
        next(err);
    } else {
        res.json({"element": mystr.charAt(idx)});
    }
});



// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});