const image = require("../models/image")
const {uploadToCloudinary} = require("../helpers/cloudinaryHelper")
const cloudinary = require("../config/cloudinary");
const fs = require("fs")

const uploadImage= async(req, res) => {
    try {
        if(!req.file){
            return res.status(400).json({
                success: false,
                message: "No file"
            })
        }
        const uploaderId = req.userInfo?.userId || req.userInfo?.id || req.userInfo?._id

        if (!uploaderId) {
            return res.status(401).json({
                success: false,
                message: "User information missing from token"
            })
        }

        const {url, publicId} = await uploadToCloudinary(req.file.path)
        
        const newImage = new image({
            url,
             publicId,
             uploadedBy: uploaderId,
        });
        await newImage.save()
        fs.unlinkSync(req.file.path)

        res.status(201).json({
            success: true,
            message: "Image uploaded successfully",
            data: newImage
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message
        })
    }
}

const fetchImages = async(req, res) => {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 2
        const skip = (page - 1) * limit

        const sortBy = req.query.sortBy || "createdAt"
        const sortOrder = req.query.sortOrder === "asc" ? 1 : -1
        const totalImages = await image.countDocuments()
        const totalPages = Math.ceil(totalImages / limit)

        const sortOBJ = {}
        sortOBJ[sortBy] = sortOrder
        const images = await image.find({}).sort(sortOBJ).skip(skip).limit(limit)

        if(images){
            res.status(200).json({
                success: true,
                message: "Images fetched successfully",
                currentPage: page,
                totalPages: totalPages,
                totalImages: totalImages,
                data: images
            })
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message
        })    
    }
}

const deleteImage = async(req, res) => {
    try {
        const imageId = req.params.id
        const userId = req.userInfo?.userId || req.userInfo?.id || req.userInfo?._id
        const image1 = await image.findById(imageId)

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "User information missing from token"
            })
        }

        if(!image1){
            return res.status(404).json({
                success: false,
                message: "Image not found"
            })
        }

        const isOwner = image1.uploadedBy?.toString() === userId.toString()

        if(!isOwner){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this image"
            })
        }
        try {
            await cloudinary.uploader.destroy(image1.publicId)
        } catch (error) {
            console.error("Error deleting from Cloudinary:", error);
             return res.status(500).json({
                success: false,
                message: "Failed to delete image from Cloudinary",
                error: error.message
            })
        }
        

        await image1.deleteOne()

        res.status(200).json({
            success: true,
            message: "Image deleted successfully"
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message
        })
    }
}
module.exports = {uploadImage, fetchImages, deleteImage}