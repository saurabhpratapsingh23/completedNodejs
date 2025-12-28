const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')
const app = express();


app.use(cookieParser());

// use this function we generate the jwt token and store it on the cookies. In jwt.sign we need to pass one object which should be unique  
app.get('/', (req, res) => {
    let token = jwt.sign({email: "randon@gmail.com" }, "asd3adVed3@n") // unique key: value and secret key
    res.cookie("token", token)
    res.send("complete, please check cookies section")
    // console.log(token)
})

app.get('/verify', (req, res) =>{
    let data = jwt.verify(req.cookies.token, "asd3adVed3@n")
    console.log(data)
})

app.listen(3000, console.log("server is running"));