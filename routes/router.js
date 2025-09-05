const router = require('express').Router()

const {register,viewAll,getOne} = require('../contoller/controller')


router.post('/squad',register)
router.get('/squad',viewAll)
router.get('/squad/:x',getOne)



module.exports = router