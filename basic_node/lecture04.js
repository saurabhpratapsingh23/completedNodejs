// we learn about form handling, session and cookies here!!!
// we have also installed the cookie-parser dependencies here for this lecture..!!

const express = require('express')

const app = express()

app.use(express.json());  // this line here is to read data of the raw json format 
app.use(express.urlencoded({extended: true})); // while this line read the data of the x-www-urlencoded-data in postman......

app.get('/', function(req, res){
    res.send('Hello from express!!')
})
app.get('/profile', function(req, res){
    res.send('Hellooo from another endpoint!!')
})

app.listen(3000)