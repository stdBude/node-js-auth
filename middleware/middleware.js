const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers["authorization"]
    const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null
    console.log("suthentication middleware call");
    
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "access denied, token not found"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
        req.userInfo = decoded
        console.log(decoded)
        next()

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "invalid or expired token"
        })
    }
}

const roleMiddleware = (req, res, next) => {
    
    try{
        const {role} = req.userInfo

        if(role !== "admin"){
            return res.status(403).json({
                success: false,
                message: "access denied, insufficient privileges",
            })
        }
        
        next()
        
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "invalid or expired token"
        })
    }
}

module.exports = { authMiddleware, roleMiddleware }