const express = require('express')
const bcrypt = require('bcrypt')
const app = express();


// converting the password into hash and getting encrypted password into form of long string 
app.get('/', (req, res) => {
    bcrypt.genSalt(10, (err, salt) => {
        // console.log(salt)
        bcrypt.hash("100rabh@Piu2316", salt, (err, hash) => {
            console.log(hash)
        })
    })
})

// with the help of this method we can check the authorised users. It we will the true or false result...
app.get('/decrypt', (req, res) => {
    bcrypt.compare("100rabh@Piu2316", "$2b$10$bMUbgNUG8J3SwtNCWPnr/.KbtRApzuNssbrSPiVa.OJTp/gtiQGYi", (err, result) => {
        console.log(result);
    })
})

app.listen(3000)