import mongoose from "mongoose";


mongoose.connect("mongodb+srv://ramesh123:ramesh123@trello.et12q.mongodb.net/todo14")
.then(()=>{
    console.log("Sucessfully connected")
})
.catch(err =>{
    console.log(err)
})