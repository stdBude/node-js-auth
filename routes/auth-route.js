const express = require("express")
const {authMiddleware ,roleMiddleware} = require("../middleware/middleware")

const router = express.Router()

router.get("/administration", authMiddleware, roleMiddleware,(req, res) => {
    const {username, id, role} = req.userInfo
    
    res.json({
        message: "welcome to administration page",
        user:{  
            user: username,
            id: id,
            role: role
        }
    })
})

module.exports = router