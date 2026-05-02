const express = require("express")
const {regidterController,loginController, changePassword} = require("../controllers/site-controller")
const {authMiddleware } = require("../middleware/middleware")

const router = express.Router()

router.post("/register", regidterController)
router.post("/login",loginController)
router.put("/change-password",authMiddleware, changePassword)

module.exports = router