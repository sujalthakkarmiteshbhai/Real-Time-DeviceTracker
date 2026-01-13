const express = require('express');
const socketIO = require('socket.io');
const http = require('http');
const path = require('path');

const app = express();
const PORT =  3000;

const httpServer = http.createServer(app);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'))
app.use(express.static('public'));

const io = socketIO(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});


io.on("connection", (socket) => {
    socket.on("send-location", (data) => {
        io.emit("Receive-location", {id:socket.id,...data});
    });
    socket.on("disconnect", () => {     
      io.emit("user-disconnected", socket.id);
    
    });




    console.log('New client connected:');
});

app.get('/',(req,res)=>{
    res.render("index");
});

httpServer.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
