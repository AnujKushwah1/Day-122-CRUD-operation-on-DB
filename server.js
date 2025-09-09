const express = require("express")
const connectToDB = require("./src/db/db")
const noteModel = require("./src/models/note.model")



const app = express() // creating serever
app.use(express.json())//middle ware

app.post('/notes', async (req, res) => {
    const {title,content} = req.body

    console.log(title,content)

 await  noteModel.create({
    title,content
   }) 

   res.json({
    message:"Note create succesfully"
   })

}) 


app.get('/notes',async (req,res)=>{


    const notes = await noteModel.find()
    
    res.json({
        message:"Note fetch succesfully",
        notes
    })
})

app.delete('/notes/:id', async (req,res)=>{


    const noteId = req.params.id
    await noteModel.findOneAndDelete({
        _id : noteId
    }) 

    res.json({
        message:"note Deleted succesfully"
    })

})


app.patch('/notes/:id' , async (req,res)=>{

    const  noteId = req.params.id
    const {title} = req.body
    const {content} = req.body

    await noteModel.findOneAndUpdate({
        _id : noteId
    },{
        title : title,
        content : content
    })

    res.json({
        message:"Note Updated succesfully"
    })
})


connectToDB()
app.listen(3000,()=>{
    console.log("server is running on port 3000")
})  // starting server