const mongoose = require("mongoose")

const noteSchema = new mongoose.Schema({
title:String,
content:String
})

const noteModel = mongoose.model("note",noteSchema)
                        //collection ka ame note he
module.exports = noteModel





 