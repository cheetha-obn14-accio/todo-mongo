

import Todo from "../model/todoSchema.js";
import express from "express"
const todoRouter = express.Router()

import customResponse from "../utilis/customResponse.js";




// get all todos 
// todoRouter
todoRouter.get("/todos",async(req, res)=>{
    try{
       const data = await Todo.find()
       customResponse(res,200, true, "Data Fetched", "", data)

    }
    catch(err){
            console.log(err)
            customResponse(res,500, false, "Data Fetching Failed", err, "")
     }
})

// get individual todo: 

todoRouter.get("/todo/:id",async(req, res)=>{
    // console.log(req.params)
    const {id} =  req.params
    try{
       const data = await Todo.find({_id:id})
         customResponse(res,200, true, "Data Fetched", "", data)

    }
    catch(err){
            console.log(err)
            customResponse(res,500, false, "Data Fetching Failed", err, "")
     }
})




// create new todo 
todoRouter.post("/add-todo" , (req, res)=>{
        const  {title}  = req.body

        if(!title){
            res.json({message: "Title is missing"})
        }
        
        let newTodo = new Todo({
            title: title
        })

        newTodo.save()
        .then(data => {
            console.log(res)
            customResponse(res,200, true, "Todo Added", "", data)
            
        })
        .catch(err=>{
            console.log(err)
            customResponse(res,500, false, "Todo Adding Failed", err, "")
        })

})




// delete to do 
todoRouter.delete("/delete/:id", (req, res)=>{
     const {id} =  req.params 
     if(!id){
       customResponse
     }
     Todo.findByIdAndDelete(id)
     .then(data => {
        customResponse(res,200, true, "Deleted Successfully", "", data)
     })
     .catch(err =>{
            customResponse(res,500, false, "Deletion Failed", err, "")
     })
})




// update to do

todoRouter.put("/update/:id", (req, res)=>{
     const {id} =  req.params 
     const {title} = req.body
     if(!id || !title){
        customResponse(res,400, false, "ID or Title is missing", "", "")
     }
     Todo.findByIdAndUpdate(id, {title: title},{new: true})
     .then(data => {
        customResponse(res,200, true, "Updated Successfully", "", data)
     })
     .catch(err =>{
            customResponse(res,500, false, "Updation Failed", err, "")
     })
})




export default todoRouter