const express = require("express")
const {authMiddleware} = require("../middleware/middleware")

const router = express.Router()

router.get("/welcome", authMiddleware,(req, res) => {
    const {username, id, role} = req.userInfo
    
    res.json({
        message: "welcome to home page",
        user:{  
            user: username,
            id: id,
            role: role
        }
    })
})

module.exports = router