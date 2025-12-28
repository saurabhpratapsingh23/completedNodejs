const express = require("express");
const userModel = require("./model/user");
const postModel = require("./model/post");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const multer = require('multer')
const crypto = require('crypto')
const path = require('path')

const app = express();

app.use(cookieParser());


// multer part code..........
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images')
  },
  filename: function (req, file, cb) {
            crypto.randomBytes(12, (err, bytes) => {
         const fn = bytes.toString("hex") + path.extname(file.originalname)
        cb(null, fn)
    })
  }
})
const upload = multer({ storage: storage })

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/create", (req, res) => {
  let { username, email, password, age } = req.body;

  bcrypt.genSalt(10, (err, salt) => {
    // console.log(salt)
    bcrypt.hash(password, salt, async (err, hash) => {
      let createdUser = await userModel.create({
        username,
        password: hash,
        email,
        age,
      });
      let token = jwt.sign({ email: email, userId: createdUser._id }, "dsad$d45effw%mfd");
      res.cookie("token", token);

      res.send(createdUser);
    });
  });
});

app.get("/login", (req, res) => {
  res.send("you are on login page...");
});


function isLoggedIn(req, res, next) {
  // console.log(req.cookies)

  if (req.cookies.token === "") {
    res.send("login first!!");
  } else {
    let data = jwt.verify(req.cookies.token, "dsad$d45effw%mfd");
    req.user = data;
    // console.log(req.user);
    next();
  }
}

app.post("/login", async (req, res) => {
  let user = await userModel.findOne({ email: req.body.email });
  if (!user) return res.send("something went wrong");

  bcrypt.compare(req.body.password, user.password, (err, result) => {
    if (result) {
      let token = jwt.sign({ email: user.email, }, "dsad$d45effw%mfd");
      res.cookie("token", token);
      res.send(`welcome my ${user.email} and ${user.password} also ${token}`);
    } else {
      res.send("better luck next time....");
    }
  });
});


app.get('/likes/:id', isLoggedIn, async(req, res) =>{
    let post = await postModel.findOne({_id: req.params.id}).populate("user")


    // using below will let me know the likes of the user per post
    /* very simple--> ye btayega ki array empty hai yaa nhii, or agr empty nhi hai toh uss user ki ID do. mai uska data dunga.. */
    if(post.likes.indexOf(req.user.userId) === -1){

        //this is currently pushing the likes 
        post.likes.push(req.user.userId)
    }else{
        post.likes.splice(post.likes.indexOf(req.user.userId), 1);
    }
    await post.save()
    res.send("done!!")


})



app.get("/profile", isLoggedIn, (req, res) => {
  let user = userModel.findOne({ email: req.user.email, userId: _id}).populate("posts");
  res.send(user);
});


app.get('/edit/:id', isLoggedIn, async (req, res) =>{
    let post = await postModel.findOne({_id: req.params.id})
    res.send("your on edit page, to render there use frontend and /edit ")

})


app.post('/update/:id', isLoggedIn, async(req, res) => {
    let post = await postModel.findOneAndUpdate({_id:req.params.id}, {content: req.body.content})
    res.send("done, bhai!!!")
})

// using multer, apis and everything about multer. 
/** Points to remember: multer will only work on (encryption-type) enctype="multipart/form-data". what is multer? A package helps us to upload images, videos, files, documents.  */ 
app.post('/upload', upload.single("image"), (req, res) =>{
    res.send(req.file)

})

app.post("/post/thoughts", isLoggedIn, async (req, res) =>{
  let user = await userModel.findOne({ email: req.user.email });
  let { content } = req.body;

  let createPost = await postModel.create({
    user: user._id,
    content: content,
  });
  user.posts.push(createPost._id);
  await user.save();
  res.send(createPost, "post created successfull!!");
});

app.get("/logout", (req, res) => {
  res.cookie("token", "");
  // res.redirect("/")
  res.send("logged out");
});

app.listen(3000, console.log("server runs on 3000"));
