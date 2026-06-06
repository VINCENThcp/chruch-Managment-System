const Sermon = require('../models/Sermon');
    
const createSermon = async (req, res) => {
    try {
    const { title, teacher, date, summary, link } = req.body;
    if(!title || !teacher || !date || !link) 
        return res.status(400).json({error: "ALL FIELDS ARE REQUIRED"})

    const sermon = await Sermon.create({title, teacher, date, summary, link});
     res.status(201).json(sermon);
} catch (error) {
    res.status(500).json({ message: error.message });
}};

const getAllSermons = async (req, res) => {
    try {
        const sermon = await Sermon.find({isPublished: true});
        res.status(200).json(sermon);
    } catch (error) {
    res.status(500).json({ message: error.message });
}};

const getSermonById = async (req, res) => {
    try {
        const sermon = await Sermon.findById(req.params.id);
        if (!sermon) return res.status(404).json({ error: "sermon not found." });
        res.status(200).json(sermon);
    } catch (error) {
    res.status(500).json({ message: error.message });
}};

const updateSermon = async (req, res) => {
    try {
        const sermon = await Sermon.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
        if (!sermon) return res.status(404).json({ error: "sermon not found." });
        res.status(200).json(sermon);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }};

    const deleteSermon = async (req, res) => {
        try {
            const sermon = await Sermon.findByIdAndDelete(req.params.id);
            if(!sermon) return res.status(404).json({ error: "sermon not found." });
            res.status(200).json({success: "DELETE SUCCESSFUL"});
        } catch (error) {
            res.status(500).json({ message: error.message });
        }};

        module.exports = { createSermon, getAllSermons, getSermonById, updateSermon, deleteSermon };