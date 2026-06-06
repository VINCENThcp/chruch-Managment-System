const express = require('express');
const router = express.Router()
const protect = require("../middleware/adminMiddleware");
 const {createSermon, 
 getAllSermons, 
 getSermonById, 
 updateSermon, 
 deleteSermon} = require("../controller/sermonController");

 router.post("/", protect, createSermon);
 router.get("/", getAllSermons);
 router.get("/:id", getSermonById);
 router.put("/:id", protect, updateSermon);
 router.delete("/:id", protect, deleteSermon);

 module.exports = (router);

