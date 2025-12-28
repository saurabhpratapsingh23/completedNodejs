//This is how you create and store the response in a variable 
const http = require('http')


// here you are creating the server and displaying the 
const server = http.createServer((req, res)=>{
res.end("Hello World, you are doing it great!!")
})

server.listen(3000);
