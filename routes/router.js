const express = require('express')

const recipeController = require('../controllers/recipeController')
const userController = require('../controllers/userControll')
const testimonyController = require('../controllers/testimonyContoller')
const savedRecipeController = require('../controllers/savedRecipeController')
const downloadRecipeController = require('../controllers/downloadRecipeController')

const router = new express.Router()
const jwtMiddleware = require('../middlewares/jwtMiddleware')


router.get('/api/allRecipes',recipeController.getAllRecipes)

router.post('/api/register',userController.register)

router.post('/api/login',userController.login)



router.post('/api/addTestimony',testimonyController.addTestimony)

router.get('/api/getTestimony',testimonyController.getTestimonies)

router.get('/api/getARecipe/:id',jwtMiddleware,recipeController.getARecipes)

router.get('/api/getRelatedRecipes',jwtMiddleware,recipeController.getRelatedRecipe)

router.post('/api/addSavedRecipe/:id',jwtMiddleware,savedRecipeController.addSavedRecipe)

router.get('/api/getSavedRecipe',jwtMiddleware,savedRecipeController.getSavedRecipe)

router.delete('/api/deleteSavedRecipe/:id',jwtMiddleware,savedRecipeController.deleteSavedRecipe)


router.post('/api/downloadRecipe/:id',jwtMiddleware,downloadRecipeController.downloadRecipe)

router.get('/api/getDownloadRecipe',jwtMiddleware,downloadRecipeController.getDownloadRecipe)

router.post('/api/userProfile',jwtMiddleware,userController.updateProfile)

router.get('/api/getAllUsers',jwtMiddleware,userController.getAllUsers)

router.post('/api/admin/addRecipe',jwtMiddleware,recipeController.addRecipe)

router.put('/api/admin/updateRecipe/:id',jwtMiddleware,recipeController.updateRecipe) 

router.delete('/api/admin/deleteRecipe/:id',jwtMiddleware,recipeController.deleteRecipe)







module.exports = router