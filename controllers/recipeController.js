const recipes = require('../models/recipeModel')

//Get all recipes from db 
exports.getAllRecipes=async(req,res)=>{
    console.log("inside Get All Recipes");
    try{
       const allRecipes = await recipes.find()
       res.status(200).json(allRecipes)

    }
    catch(err){
        res.status(401).json(err)
    }
    
}

// get a recipe


exports.getARecipes=async(req,res)=>{
    console.log("inside getARecipes");
    const {id}= req.params
    
    try{
       const aRecipes = await recipes.findById({_id:id})
       res.status(200).json(aRecipes)

    }
    catch(err){
        res.status(401).json(err)
    }
    
}

// get a related recipe

exports.getRelatedRecipe = async(req,res)=>{
    console.log("Inside getRelatedRecipe");
    const cuisine=req.query.cuisine
    try{
const aRecipe= await recipes.find({cuisine})
res.status(200).json(aRecipe)
    }
    catch(err){
        res.status(401).json(err)
    }
}

// Recipe add 
exports.addRecipe=async(req,res)=>{
    console.log("add recipe");
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = req.body

    try{
    const exisitingRecipe = await recipes.findOne({name})
    if(exisitingRecipe){
        res.status(402).json("Recipe already existing..")
        console.log(err);
     }
     else{
        const newRecipe = new recipes({
            name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
        })
        await newRecipe.save()
        res.status(200).json(newRecipe)
     }

    }
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}

// update recipe 

exports.updateRecipe=async(req,res)=>{
    console.log("update recipe");
    const {id} = req.params
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = req.body

    try{
    const updateRecipe =  await recipes.findByIdAndUpdate
    ({_id:id},{
        name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
    },{new:true})
   await updateRecipe.save()
   res.status(200).json(updateRecipe)

    }
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}

// delete recipe 

exports.deleteRecipe=async(req,res)=>{
    console.log("Delete recipe ");
    const {id}=req.params

    try{
        const deleteRecipe = await recipes.findByIdAndDelete({_id:id})
        res.status(200).json(deleteRecipe)
    }
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}