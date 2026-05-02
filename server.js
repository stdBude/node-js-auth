require("dotenv").config()
const dns = require("dns")
const express = require("express")
const connectionDB = require("./database/db")
const routes = require("./routes/site-routes")
const homeRoutes = require("./routes/home-route")
const authRoutes = require("./routes/auth-route")
const imageRoutes = require("./routes/image-route")
const path = require("path")
const multer = require("multer")

dns.setServers(["8.8.8.8", "1.1.1.1"])

const app = express()
const port = process.env.Port;

connectionDB()
app.use(express.json())
// app.use((req, res, next) => {
//     console.log(`[REQ] ${req.method} ${req.originalUrl}`)
//     next()
// })
app.use("/api/auth",routes)
app.use("/api/home",homeRoutes)
app.use("/api/admin",authRoutes)
app.use("/api/image",imageRoutes)



app.use((err, req, res, next) => {
    if (!err) {
        return next()
    }

    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            success: false,
            message: err.message
        })
    }

    if (err.message === "Not an image! Please upload only images") {
        return res.status(400).json({
            success: false,
            message: err.message
        })
    }

    console.error(err)
    return res.status(500).json({
        success: false,
        message: "Internal server error"
    })
})

app.listen(port, () =>{
    console.log(`listening to ${port}`);
    
})
