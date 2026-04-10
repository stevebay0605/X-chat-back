import { Socket } from "node:dgram";
import { Server } from "socket.io";

const io =new Server(3001
  ,  {cors:{
    origin:['http://localhost:3000','http://192.168.1.129:3000']
  } }
    )

io.on("connection", (socket)=>{
  console.log("User connected:", socket.id)
  socket.on("chat" , (msg)=>{
    console.log(msg)
    io.emit("chat-response", msg)
  })

})