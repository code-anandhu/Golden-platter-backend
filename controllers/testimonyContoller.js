const testimonials = require('../models/testimonyModel')

// ADD TESTIMONY 

exports.addTestimony=async(req,res)=>{
    console.log("Inside testimony");

    const {name,email,message}=req.body

    try{

        const newTestimony = new testimonials({
            name,email,message
        })
        await newTestimony.save()
        res.status(200).json(newTestimony)
    }
    catch(err){
        res.status(402).json(err)
    }
    
}

// GET TESTIMONY 

exports.getTestimonies=async(req,res)=>{
    console.log("Inside testimony");

   

    try{

      const allTestimonies = await testimonials.find()
      res.status(200).json(allTestimonies)
    }
    catch(err){
        res.status(402).json(err)
    }
    
}