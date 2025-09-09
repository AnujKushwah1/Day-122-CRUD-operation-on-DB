const mongoose = require("mongoose")



function connectToDB(){
mongoose.connect ("mongodb+srv://anuj222kushwah:r4D8MQ3Ga92Z62Fl@cluster0.x6gfred.mongodb.net/cohort ")
.then(()=>{
console.log("connected to DB")
})
}

module.exports = connectToDB  