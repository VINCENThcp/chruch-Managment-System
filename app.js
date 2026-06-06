require("dotenv").config();
const express = require("express");
const connectDB = require("./configs/db");
const eventRoutes = require("./routes/eventRoute");
const sermonRoute = require("./routes/sermonRoute");
const announcementRoute = require("./routes/announcementRoute");
const galleryRoute = require("./routes/galleryRoute");
const departmentRoute = require("./routes/departmentRoute");
const adminRoute = require("./routes/adminRoute");

const app = express();

// middlewear
app.use(express.json());

// Routes
app.use("/api/events", eventRoutes);
app.use("/api/sermons", sermonRoute);
app.use("/api/announcements", announcementRoute);
app.use("/api/gallery", galleryRoute);
app.use("/api/departments", departmentRoute);
app.use("/api/admin", adminRoute);

// DB connetion
connectDB();

// server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));