const downloads = require('../models/downloadRecipe')

exports.downloadRecipe = async (req, res) => {
    const { id } = req.params
    const { userId } = req.payload
    const { name, cuisine, image } = req.body
    console.log(req.body, id, userId); 




    try {
        const existingRecipe = await downloads.findOne({id})
        if (existingRecipe) {
            existingRecipe.count++
            existingRecipe.save()
            res.status(200).json(existingRecipe)
        }
        else {
            const newDownload = new this.downloadRecipe({
                id,
                name,
                cuisine,
                image,
                count: 1,
                userId

            })
            await newDownload.save()
            res.status(200).json(newDownload)
        }


    }
    catch (err) {
        res.status(402).json(err)
    }
}



exports.getSavedRecipe = async (req, res) => {
    console.log("Inside get SavedRecipe");


    try {
        const allSavedRecipe = await savedRecipes.find()
        res.status(200).json(allSavedRecipe)
    }
    catch (err) {
        res.status(402).json(err)
    }

}


exports.getDownloadRecipe = async (req, res) => {
    console.log("Inside get A download Recipe");



    try {
        const allDownloadedRecipe = await downloads.find()
        res.status(200).json(allDownloadedRecipe)
    }
    catch (err) {
        res.status(402).json(err)
    }

} 