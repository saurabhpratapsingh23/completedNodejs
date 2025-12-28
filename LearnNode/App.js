const express = require("express");
const fs = require('fs')
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "/public")));
app.set("view engine", "ejs");

// app.use((req, res, next) => {
//   console.log("running middleware");
//   next();
// });

// reading the files in files folder and displaying them
app.get('/', (req, res) => {
    fs.readdir(`./files`,(err, files) => {
        res.render("main", {files: files});
    })
  
});

// dynamic routing... by using this route we are showing the file name and file-data to the users
app.get('/files/:filename', (req, res) => {
   fs.readFile(`./files/${req.params.filename}`, 'utf-8', (err, filedata) => {
        res.render('display', {filename: req.params.filename, filedata: filedata})
   })
});

// this is use to render the user to the edit page
app.get('/edit/:filename', (req, res) => {
   res.render('edit', {filename: req.params.filename});
  
});

// this is used to create another route for editing the filename through backend using fileSystem module (fs) 
app.post('/edit', (req, res) => {
  fs.rename(`./files/${req.body.previous}`, `./files/${req.body.new}`, (err) => {
    res.redirect('/')
  })

  
});

// creating the new files in files folder by triming off the spaces and joining the together. After that redirecting user to the home page.!!
app.post('/create', (req, res) => {
    
    fs.writeFile(`./files/${req.body.title.split(' ').join("")}.txt`, req.body.details, () => (res.redirect('/')) )
  
});

PORT = 3000;
app.listen(PORT, () => console.log(`Server is running on Port: ${PORT}`));
