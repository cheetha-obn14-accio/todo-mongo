import mongoose from "mongoose";



const todoSchema = mongoose.Schema({
    title: {
        type: String, 
        require: [true, "Title is missing"]
    }
})


const Todo = mongoose.model("todo-note", todoSchema)

export default Todo

