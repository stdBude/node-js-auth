require("dotenv").config()
const User = require("../models/laptop-schema")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const regidterController = async(req,res) =>{
    try{
        const {username, email, password, role} = req.body
        const checkExitense = await User.findOne({$or: [{username}, {email}]})
        if(checkExitense){
            return res.status(400).json({
                success: false,
                message: "failed to insert data of username or email",})
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new User(
            {username,
            email,
            password : hashedPassword,
            role: role || "user"})
        await newUser.save()
        
        if(newUser){
            console.log("user created successfully : ", newUser);
            res.status(200).json({
                success: true,
                message: "user created successfully",
                data: newUser
            })
        }else{
            res.status(400).json({
                success: false,
                message: "failed to create user",
            })
        }
        
    }catch(e){
        console.error("error inserting", e);
        res.status(500).json({
            success: false,
            message: "failed to insert data",
        })
    }
}

const loginController = async(req,res) =>{
    try{
        const {username,password} = req.body
        const usernameExistence = await User.findOne({username})
        if(!usernameExistence){
            console.log("does't exist");
            return res.status(400).json({
                success: false,
                message: "username does not exist"
            })
        }

        const isPassword = await bcrypt.compare(password, usernameExistence.password)
        if(!isPassword){
            console.log("invalid password");
            return res.status(400).json({
                success: false,
                message: "invalid password"
            })
        }

        const token = jwt.sign({
            id: usernameExistence._id,
            username: usernameExistence.username,
            role: usernameExistence.role
        }, process.env.JWT_SECRET_KEY, {expiresIn: "15m"})

        console.log("inserted successfully : ", token);
        res.status(200).json({
            success: true,
            message: "login successfully",
            token
        })

    }catch(e){
        console.error("error inserting", e);
        res.status(500).json({
            success: false,
            message: "failed to insert data",
        })
    }
}

const changePassword = async(req, res) => {
    try {
        const {oldPassword, newPassword} = req.body
        const user = await User.findById(req.userInfo.id)

        if(!user){
            return res.status(404).json({
                success: false,
                message: "user not found"
            })
        }

        const isPassword = await bcrypt.compare(oldPassword, user.password)

        if(!isPassword){
            return res.status(400).json({
                success: false,
                message: "invalid old password"
            })
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10)
        user.password = hashedPassword
        await user.save()

        res.status(200).json({
            success: true,
            message: "password changed successfully"
        })
        
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to change password",
        });
    }
}

module.exports = {
    regidterController,loginController, changePassword
}
