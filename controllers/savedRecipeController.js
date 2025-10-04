const savedRecipes = require('../models/savedRecipe')

exports.addSavedRecipe=async(req,res)=>{
    const {id} =req.params
    const {userId} = req.payload
    const {name,image} =req.body



    try{
const existingRecipe =await savedRecipes.findOne({recipeId:id,userId})
if(existingRecipe){
res.status(402).json("Already Existing")
}
else{
const newSaved= new savedRecipes({
        recipeId:id,
        name,
        image,
        userId

    })
    await newSaved.save()
     res.status(200).json(newSaved)
}

    
        }
        catch(err){
            res.status(402).json(err)
        }
}



exports.getSavedRecipe =async(req,res)=>{
    console.log("Inside get SavedRecipe");
   

    try{
const allSavedRecipe=await savedRecipes.find()
 res.status(200).json(allSavedRecipe)
    }
    catch(err){
        res.status(402).json(err)
    }
    
}


exports.deleteSavedRecipe =async(req,res)=>{
    console.log("Inside delete SavedRecipe");
    const {id} = req.params
   

    try{
const SavedRecipe=await savedRecipes.findByIdAndDelete({_id:id})
 res.status(200).json(SavedRecipe)
    }
    catch(err){
        res.status(402).json(err)
    }
    
}