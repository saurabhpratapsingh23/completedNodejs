const express = require("express");
const userModel = require("./model/userModel");

const app = express();

/** ----------------THIS THE BASIC STUFF OF CREATE, UPDATE, READ, READONE, DELETE--------------  */

// simple testing of the api
app.get("/health-check", (req, res) => res.send("Hello working fine!!"));

// creating a user by "create" keyword, we must declare our callback function as "async" and use 'await' to collect data as expected.
app.get("/create", async (req, res) => {
  let createdUser = await userModel.create({
    name: "Happy",
    username: "Haps",
    email: "joy12@gmail.com",
  });

  res.send(createdUser);
});


// Update the user by searching for username which was set as unique(but not in this case remember), and setting the value as "new : true" as we want updated data!!
app.get("/update", async (req, res) => {
  let updatedUser = await userModel.findOneAndUpdate(
    { username: "sau_pra" },
    { name: "Pranjal" },
    { new: true }
  );

  res.send(updatedUser);
});

// this functions will read all the users on database and a minor changes in functions such as "find()" it will give all users present there!!! it will return array either it 
app.get('/read', async (req, res) => {
    const users = await userModel.find()
    res.send(users)
})


/* difference between find() and findOne --> find will give you an array whereas findOne will give you an object, if find() is empty it will give you empty array whereas findOne() is empty it will give you nothing */


// This will function will get the user one by one based on thier username. 
// app.get('/read', async (req, res) => {
//     const user = await userModel.findOne({username: "sau_pra"})
//     res.send(user)
   
// })



// this function is delete function where we can delete an entry using username as a primary and unique source to us. 
app.get('/delete', async (req, res) => {
    const deleteUser = await userModel.findOneAndDelete({username: "Haps"})
    res.send(deleteUser)
})


app.listen(3000, console.log("server running on port: 3000"));
