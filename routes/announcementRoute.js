const express = require('express');
const router = express.Router();
const protect = require("../middleware/adminMiddleware");
const { createAnnouncement,
     getAllAnnouncement,
    getAnnouncementById, 
    updateAnnouncement, 
    deleteAnnouncement } = require("../controller/announcementController");

    router.post("/", protect, createAnnouncement);
    router.get("/", getAllAnnouncement);
    router.get("/:id", getAnnouncementById);
    router.put("/:id", protect, updateAnnouncement);
    router.delete("/:id", protect, deleteAnnouncement);

    module.exports = (router);