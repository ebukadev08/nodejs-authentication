const User = require("../Models/User");
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        const checkExistingUser = await User.findOne({
            $or: [{username}, {email}]
        })
        if(checkExistingUser){
            return res.status(400).json({
                success: false,
                message: "User already exist!"
            }) 
        }
        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)

        const newUser = new User({
            username,
            email,
            password : hashPassword,
            role: role || 'user'
        })

        await newUser.save()
        if(newUser){
            res.status(201).json({
                success: true,
                data: newUser,
                message: "User registered successfully"
            })
        }else{
            res.status(400).json({
                succes: false,
                message: "Unable to register user, please try again"
            })
        }
        
    } catch (e) {
        console.log(e)
        res.status(500).json({ message: "Something went wrong" })
    }
}

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body
        const user = await User.findOne({username})
        if(!user){
            res.status(400).json({
                success: false,
                message: "User doesn't exists"
            })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if(!isPasswordMatch){
            res.status(400).json({
                success: false,
                message: "incorect password"
            })
        }

        const accessToken = jwt.sign({
            userId : user._id,
            username : user.username,
            role: user.role
        }, process.env.JWT_SECRET_KEY, {
            expiresIn: '15m'
        })
        res.status(200).json({
            success: true,
            message: 'Logged in successful',
            accessToken
        })
    } catch (e) {
        console.log(e)
        res.status(500).json({ message: "Something went wrong" })
    }
}

const changePassword = async(req, res) => {
    try {
        const userId = req.userInfo.userId
        const { oldPassword, newPassword } = req.body
        const user = await User.findById(userId)
     if(!user){
        return res.status(400).json({
            success: false,
            message: "User not found"
        })
     }
     
     const isPasswordMatch = await bcrypt.compare(oldPassword, user.password)
     if(!isPasswordMatch){
        return res.status(400).json({
            success: false, message: "Old password is not correct! please try again."
        })
     }
     const salt = await bcrypt.genSalt(10)
     const newHashPassword = await bcrypt.hash(newPassword, salt)

     user.password = newHashPassword
     await user.save()
     res.status(201).json({
        success: true,
        message: 'Password changed successfully'
     })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Something went wrong" })
    }
    
}

module.exports = {
    registerUser,
    loginUser,
    changePassword
}