const express = require('express')
const path = require('path')
const cookieParser = require('cookie-parser')

const app = express();

app.use(cookieParser())
app.set('view engine', 'ejs')
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, 'public')))
app.get('/', (req, res) => {
    res.send("Hey")
})
app.get('/read', (req, res) => {
    res.send("Hann read pe aagya, ab check kr cookie aayi??")
})

// It is one the way to store cookies on browser using "res.cookie('key', 'value')"
app.get('/cookie', (req, res) => {
    res.cookie("name", "Rohit")
    res.send("done hogya bhai")
})

// It is used to read the cookie at console side. [pre-requisites are: cookie-parser package, require this package in main file, app.use(cookieParser()), ]
app.get('/checkcookie', (req, res) => {
    console.log(req.cookies)
    res.send("done hogya bhai")
})

app.listen(3000)