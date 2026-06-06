 const Gallery = require("../models/Gallery");

 const createGallery = async (req, res) => {
    try{
        const { title, imageUrl, description, category } = req.body;
        if(!title || !imageUrl || !description || !category) {
            return res.status(400).json({error: "ALL FIELDS ARE REQUIRED"});
        }
            const gallery = await Gallery.create({ title, imageUrl, description, category });
            res.status(201).json(gallery);
    } catch(error) {
        res.status(500).json({message: error.message});
    }};

    const getAllgallery = async (req, res) => {
        try {
            const gallery = await Gallery.find({ isPublished: true});
            res.status(200).json(gallery);
    } catch(error) {
        res.status(500).json({message: error.message});
    }};

    const getGalleryById = async (req, res) => {
        try{
            const gallery = await Gallery.findById(req.params.id);
            if(!gallery) {return res.status(400).json({error: "NOT FOUND"});
        } res.status(200).json(gallery);
        } catch(error) {
            res.status(500).json({ message: error.message });
        }};

    const updateGallery = async (req, res) => {
        try{
        const gallery = await Gallery.findByIdAndUpdate(req.params.id, req.body, {returnDocument: 'after'});
        if (!gallery) return res.status(404).json({ error: "gallery not found." });
        res.status(200).json(gallery);
    } catch(error) {
        res.status(500).json({message: error.message})
    }};

    const deleteGallery = async (req, res) => {
        try {
            const gallery = await Gallery.findByIdAndDelete(req.params.id);
            if (!gallery) return res.status(404).json({ error: "gallery not found." });
            res.status(200).json({ message: "DELETE DON DON DON"})
        } catch (error) {
            res.status(500).json({message: error.message})
        }};

        module.exports = { createGallery, getAllgallery, getGalleryById, updateGallery, deleteGallery };