const mongoose = require('mongoose')

const teamShema = new mongoose.Schema({

    playerName:{
        type:String,
        required:true,
        unique:true
    },
    playerAge:{
        type:Number,
        required:true
    },
    playerPosition:{
        type:String,
        UpperCase:true
    },
    playerNumber:{
        type:Number,
        required:true,
        unique:true
    },
    playerCountry:{
        type:String,
        required:true,
        default:"nigeria"
    }    

})

const teamModel = mongoose.model('DanielFC',teamShema)

module.exports = teamModel