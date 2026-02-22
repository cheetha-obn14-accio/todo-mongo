import express from "express"

const app = express() 

const PORT = 5047

// call database: 

import "./config/db.js"

// call models: 
import Todo from "./model/todoSchema.js"


// call routes: 
import todoRouter from "./routes/todo.js"


// api: 

app.use(express.json()) // middleware: 

app.get("/",(req, res)=>{
   res.json({"message": "Hellooooooo"})
})


app.use(todoRouter)




// app.listen() => one 

app.listen(PORT, ()=>{
    console.log("Backend started at PORT", PORT)
})