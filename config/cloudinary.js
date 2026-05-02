require("dotenv").config()
const cloudinary = require("cloudinary").v2

const cloudName = process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOAUD_NAME
const apiKey = process.env.CLOUDINARY_API_KEY
const apiSecret = process.env.CLOUDINARY_API_SECRET || process.env.CLOUDINART_API_SECRET

if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
        "Missing Cloudinary config. Required env keys: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET"
    )
}

cloudinary.config(
   { cloud_name : cloudName,
    api_key : apiKey,
    api_secret : apiSecret}
)

module.exports = cloudinary