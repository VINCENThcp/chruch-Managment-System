const mongoose = require("mongoose");

const sermonSchema = new mongoose.Schema(
    {
        title: {
            type: String, required: true, trim: true },
        teacher: {
            type: String, required: true, trim: true},
        date: {
            type: Date, required: true},
        summary: {
            type: String},
        link: {
            type: String, required: true},
        isPublished: { type: Boolean, default: false }
    }, 
    { timestamps: true }
);

module.exports = mongoose.model("Sermon", sermonSchema);