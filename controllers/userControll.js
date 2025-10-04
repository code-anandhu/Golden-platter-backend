const users = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// Register 
exports.register=async(req,res)=>{
    console.log("Inside register");
    const{username,email,password}=req.body


    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            res.status(401).json("Users already exisiting...Please login...")
        }
        else{
            //password encryption 
            const encryptedPassword = await bcrypt.hash(password,10)
            const newUser = new users({
                username,email,password:encryptedPassword,profilePic:""
            })
            await newUser.save()
            res.status(200).json(newUser)
        }

    }

    catch(err){
        res.status(401).json("Error :" + err)
    }
    
}

// login 

exports.login = async (req, res) => {
    console.log("Inside login");
    const { email, password } = req.body;

    try {
        const existingUser = await users.findOne({ email });
        if (!existingUser) {
            return res.status(402).json("Invalid user");
        }

        const userPassword = await bcrypt.compare(password, existingUser.password);
        if (!userPassword) {
            return res.status(401).json("Password mismatch...");
        }

        const token = jwt.sign(
            { userId: existingUser._id },
            process.env.jwtPassword,
            { expiresIn: "1h" }
        );

        res.status(200).json({ user: existingUser, token });

    } catch (err) {
        res.status(500).json("Error: " + err);
    }
};

// update 

exports.updateProfile=async(req,res)=>{
    console.log("inside update");
    
    const {profilePic}=req.body
    const userId=req.payload.userId
    console.log(profilePic,userId);
    
    try{
        const existingUser = await users.findById({_id:userId})
        existingUser.profilePic=profilePic
        await existingUser.save()
        res.status(200).json(existingUser)
    }
    catch(err){
        res.status(401).json("Error :" + err)
    }
}


exports.getAllUsers = async(req,res)=>{
    console.log("Inside get all users");
    
    try{
const allUsers= await users.find()
res.status(200).json(allUsers)
    }
    catch(err){
        res.status(402).json(err)
    }
}
