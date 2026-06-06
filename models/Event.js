
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
    {
        name: {
            type: String, required: true, trim: true },
        time: {
            type: String, required: true},
        date: {
            type: Date, required: true},
        description: {
            type: String},
        location: {
            type: String},
        image: {
            type: String, required: true},
        isPublished: { type: Boolean, default: false }
    }, 
    { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);