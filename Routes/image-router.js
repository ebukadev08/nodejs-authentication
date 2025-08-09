const express = require('express')
const authMiddleware = require('../middleware/auth-middleware.js')
const adminMiddleware= require('../middleware/admin-middleware.js')
const uploadMiddleware = require('../middleware/upload-middleware.js')
const {uploadImageController, fetchImageContoller, deleteImageController} = require('../Controller/image-controller.js')

const router = express.Router()


router.post('/upload', 
    authMiddleware, 
    adminMiddleware, 
    uploadMiddleware.single('image'), 
    uploadImageController)

router.get('/get', fetchImageContoller)

router.delete('/:id', adminMiddleware, adminMiddleware, deleteImageController)

module.exports = router