const express = require('express')
const userController = require('../controllers/userController')

const router = express.Router()

router.post('/api/register',userController.userRegister)

router.post('/api/login',userController.userLogin)

router.post('/api/google-login',userController.googleLogin)


router.post('/api/addBook',jwtMiddleware,bookController.addBook)





module.exports = router