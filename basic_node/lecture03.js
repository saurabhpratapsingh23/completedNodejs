const express = require('express')

const app = express()


/* This all below is routing....

app.get(route, routeHander)   here routeHandler is the callback function, and also a middleware

app.get('/', function(req, res){
    res.send('Hello from express!!')
})
app.get('/profile', function(req, res){
    res.send('Hellooo from another endpoint!!')
})

app.get('/check-health', (req, res) => (res.send("checking another API")))

app.listen(3000);
*/


 // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//                          Handling the middleware, it is should before the routes to add or perform operations and the send modified request to routes...... 
app.use((req, res, next) => {
    console.log("running the middleware!!");
    next();
} );

app.get('/about', (req, res) => (res.send("your are in about!!!")))

// app.listen(3000)
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// this block of code is written at the last of the block and is used to catch the error from apis or other backend response 

app.get('/error', (req, res, next) => {
    return next(new Error("Something went wrong!!!"));
})

app.use((err, req, res, next) => {
    console.log(err.stack);
    res.status(500).send("Something went wrong on backend, please check your app!!")
})

app.listen(3000)