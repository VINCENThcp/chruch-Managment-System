const express = require('express');
const router = express.Router();
const protect = require("../middleware/adminMiddleware");
const {createEvent, 
    getAllEvents, 
    getEventById, 
    updateEvent, 
    deleteEvent} = require("../controller/eventController");

    router.post("/", protect, createEvent);
    router.get("/", getAllEvents);
    router.get("/:id", getEventById);
    router.put("/:id", protect, updateEvent);
    router.delete("/:id", protect, deleteEvent);

    module.exports = (router);