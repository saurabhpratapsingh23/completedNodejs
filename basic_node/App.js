// according to this syntax variable fs will now have all ability to act as FileSystem(fs)  using "require" keyword............ 
const fs = require('fs');

// fs.writeFile("hello.txt", "jaldi jaldi seekhle bhai", function(err){
//     if(err)console.log(err)
//         else console.log("done")
// })

// append functions is below it will take parameter 1. path with fileName, 2. data you wnat in this file, 3. callback function which will catch error.

// fs.appendFile("hello.txt", " || ye dekh append bhi aagya", function(err){
//     if(err)console.log(err)
//         else console.log("done")
// })

// here remaning of the file is done on which file you want to rename and what to rename.


// fs.rename("hello.txt", "hey.txt", function(err){
//     if(err)console.log(err)
//         else console.log("done")
// })


/* Here file is being copied to another location. We have to pass the 1. file name which have to be copied, 2. file path where we want to copy 3. callback function to catch errors   */
// fs.copyFile("hey.txt", "./copy/hey.txt", function(err){
//     if(err) console.log(err)
//         else console.log("done!!")
// })

/* This particular function will remove or delete the file from the given path. It takes 1. Path and 2. callback function */

// fs.unlink("hey.txt", (err) => {
//     if(err) console.log(err.message)
//         else console.log("done!!")
// })



/* In this function the whole directory is deleted or removed only if you use "recursive: true" if you don't use that then it will only delete is dir is empty otherwise throw error */
// fs.rm("./copy", {recursive: true}, (err) => {
//     if(err) console.log(err.message)
//         else console.log("Directory Removed")
// })


// how to create file/folder     
// how to readfile file 


// +++++++++++++++++++++++++++++ Things I have tried by myself  ++++++++++++++++

// fs.rename("lecture04.js", "lecture03.js", () => (console.log("file name changed")))
// fs.writeFile("lecture04.js", "", () => (console.log("file created")))

// fs.rm("./node_modules", {recursive: true}, () => (console.log("thank for using ")))