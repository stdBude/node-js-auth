const express = require("express")
const router = express.Router()
const {uploadImage, fetchImages, deleteImage} = require("../controllers/image-controller")
const {authMiddleware, roleMiddleware} = require("../middleware/middleware")
const multer = require("../middleware/upload-image")


router.post("/upload", authMiddleware, roleMiddleware, multer.single("image"), uploadImage)
router.get("/fetch", authMiddleware, fetchImages)
router.delete("/delete/:id", authMiddleware, roleMiddleware, deleteImage)

module.exports = router