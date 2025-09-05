const { intcheck, strcheck } = require('../helper/tester')
const teamModel = require('../models/model')

checkIndex = async ()=>{
   const index = await teamModel.collection.indexes()
   console.log(index);
   
}
// checkIndex()
deleteIndex = async ()=>{
    await teamModel.collection.dropIndex('playerPosition_1')
   
}
// deleteIndex()




exports.register = async (req,res)=>{
   try {
    
    const playercountcheck = await teamModel.find()
    if( playercountcheck.length < 14 ){
        const {playerName,playerAge,playerPosition,playerCountry,playerNumber}=req.body

        // check if position is not already full
        const pscheck = await teamModel.find({playerPosition:playerPosition.toUpperCase()})
        if(pscheck.length  < 2){
            const add = await teamModel.create({
                playerName,
                playerAge,
                playerPosition:playerPosition.toUpperCase(),
                playerCountry,
                playerNumber
            })

            res.status(201).json({
                message:"Player created successfully ",
                data: add
            })
        }else{
            return res.status(400).json({
                    message:`we currently have too many players of that role`
                })
    }
    }else{
        res.status(400).json({
            message:`we currently have too many players `,
            data:"Space no dey"
        })
    }
    
   } catch (error) {
    res.status(500).json({
        message:"Internal server error",
        error:error.message
    })
   }
}
exports.viewAll = async (req,res)=>{

    const data = await teamModel.find()

    res.status(200).json({
        message:"All the players",
        data:data
    })
}

exports.getOne = async (req,res)=>{
   try {
     const x = req.params.x
    // console.log(typeof(x));
    
    intcheck(x)
    if(result == "int"){
        // console.log('this is an integer');
        const player = await teamModel.findOne({playerNumber:Number(x)})
        // console.log(player);
        
        res.status(200).json({
            message:"player found",
            data:player
        })
        
    }else if(result == "str"){
        // console.log('this is a string');
        strcheck(x)
        if(result2 === 2){
            console.log('CF');
            const player = await teamModel.find({playerPosition:x.toUpperCase()})

            res.status(200).json({
            message:"player found",
            data:player
        })
            
        }else if (result2 === 3){
            // console.log("forward");
            if (x ==="forwards"  || x ==="attackers"){
                let pos = ["CF","LWF","RWF","SS","RW","LW"]
                // const players = await teamModel.find({playerPosition:"CF",playerPosition:"RWF",playerPosition:"LWF"})
                const players = await teamModel.find({playerPosition:pos})
                console.log(players);
                
                res.status(200).json({
                    message:"inu sasagayo",
                    data:players
                    
                })
            }else if (x ==="midfielders"){
                let pos = ["CDM","DM","CM","CAM","AM","LM","RM","LW","RW"]
                const players = await teamModel.find({playerPosition:pos})
                res.status(200).json({
                    message:"business business",
                    data:players
                    
                })
            }else if (x ==="defenders"){
                let pos = ["CB","SW","LB","RB","LWB","RWB"]
                const players = await teamModel.find({playerPosition:pos})
                

                res.status(200).json({
                    message:"Spartans What is your profession",
                    response:'WAR WAR WAR',
                    data:players
                    
                })
            }else if (x ==="goalkeepers"){
                const players = await teamModel.find({playerPosition:"GK"})
                res.status(200).json({
                    response:'I AM THE WALL ',
                    message:"THE WALL IS ME AHHHHHHHHHHHHHHHHHH",
                    data:players
                    
                })
            }
        }
        
    }
   } catch (error) {
    res.status(500).json({
        message:"Internal server error",
        error:error.message
    })
   }
}