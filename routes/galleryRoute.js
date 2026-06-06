const express = require('express');
const router = express.Router()
const protect = require("../middleware/adminMiddleware");
const { createGallery, 
    getAllgallery, 
    getGalleryById, 
    updateGallery, 
    deleteGallery} = require("../controller/galleryController");

    router.post("/", protect, createGallery);
    router.get("/", getAllgallery);
    router.get("/:id", getGalleryById);
    router.put("/:id", protect, updateGallery);
    router.delete("/:id", protect, deleteGallery);

    module.exports = (router);