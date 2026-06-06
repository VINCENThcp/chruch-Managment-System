const Event = require("../models/Event");

const createEvent = async (req,res) => {
    try {
        const { name, time, date, description, location, image } = req.body
        if(!name || !time || !date || !location || !image) {
            return res.status(400).json({error:"all fields ARE REQUIRED"});
        }

        const event = await Event.create({name, time, date, description, location, image});
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }};

const getAllEvents = async (req, res) => {
    try {
        const events = await Event.find({ isPublished: true})
        res.status(200).json(events);
    } catch(error) {
        res.status(500).json({ message: error.message });;
    }};

const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ error: "event not found." });
        res.status(200).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }};

const updateEvent = async (req, res) => {
    try{
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
        if (!event) return res.status(404).json({ error: "event not found." });
        res.status(200).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message});
    }};

const deleteEvent = async (req, res) => {
    try{
        const event = await Event.findByIdAndDelete(req.params.id);
        if (!event) return res.status(400).json({ error: "event not found." });
        if (event) return res.status(200).json({success: "DELETE SUCCESSFUL"})
    } catch (error) {
        res.status(500).json({ message: error.message});;
    }};

module.exports = {createEvent, getAllEvents, getEventById, updateEvent, deleteEvent};