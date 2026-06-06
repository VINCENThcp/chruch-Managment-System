const Announcement = require('../models/Announcement');

const createAnnouncement = async (req, res) => {
    try{
        const { title, content, date } = req.body
        if(!title || !content || !date) {
            return res.status(400).json({error: "ALL FIELDS ARE REQUIRED"});
        }

            const announcement = await Announcement.create({ title, content, date });
            res.status(201).json(announcement);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }};

    const getAllAnnouncement = async (req, res) => {
        try{
            const announcement = await Announcement.find({ isPublished: true });
           res.status(200).json(announcement);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }};

        const getAnnouncementById = async (req, res) => {
            try{
                const announcement = await Announcement.findById(req.params.id);
                if(!announcement) {
                    return res.status(400).json({error: "NOT FOUND"})
                };
                res.status(200).json(announcement);
            } catch(error) {
                res.status(500).json({message: error.message});
            }};

            const updateAnnouncement = async (req, res) => {
                try{
                    const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
                    if(!announcement) {
                        return res.status(400).json({error: "INVALID REQUEST"})
                    } res.status(200).json(announcement);
                } catch (error) {
                    res.status(500).json({message: error.message});
                }};

                const deleteAnnouncement = async (req, res) => {
                    try{
                        const announcement = await Announcement.findByIdAndDelete(req.params.id);
                        if(!announcement) {
                            return res.status(400).json({error: "NOT FOUND"})
                        } res.status(200).json("DELETE SUCCESSFUL");
                    } catch (error) {
                        res.status(500).json({message: error.message});
                    }};


module.exports ={ createAnnouncement, getAllAnnouncement, getAnnouncementById, updateAnnouncement, deleteAnnouncement };          