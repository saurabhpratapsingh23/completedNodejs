const express = require('express')

const app = express();
const path = require('path') // This line aquires the "path" value
app.use(express.json())
app.use(express.urlencoded({extended:true}))


// This folder will get the data from the public folder also 
/* "(path.join(__dirname, 'public'))" it means public folder is being added to the current directory such as example ----> currentPath is : "/e/LearnNodejs/LearnNode" + "/public"  */
app.use(express.static(path.join(__dirname, 'public'))); 

app.set('view engine', 'ejs'); // this has to be setup for render file data from views of type ejs

// simple get method API
app.get('/', (req, res) => {
    res.send("your response is stored here!!")
})


app.get('/show', (req, res) => {
    res.render('index') // we have to use "render" keyword instead fo send, pretty much understandable thing as we are render the file of the browser not the text or something
})


/* This routes are dynamic down here, username is dynamic which is stored in name.
we also need to collect data through "req.params.{whatEverVaribleNameYouArePassingInUrl} */
app.get('/profile/:username', (req, res) => {
   const name = req.params.username
    res.send(`This is the dynamic routing!! ${name}`)
})

app.listen(3000, () => (console.log("app is running on port 3000")));