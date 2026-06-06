const Department = require("../models/Department");

const createDepartment = async (req, res) => {
    try {
        const { name, description, departmentLeader } = req.body
        if(!name || !description || !departmentLeader) 
            {return res.status(400).json({error: "ALL FIELDS ARE REQUIRED"});}
        const department = await Department.create({ name, description, departmentLeader });
        res.status(201).json(department);
    } catch (error) {
        res.status(500).json({error: error.message})
    }};

    const getAllDepartment = async (req, res) => {
        try {
            const department = await Department.find({ isPublished: true });
            res.status(200).json(department);
        } catch (error) {
            res.status(500).json({message: error.message});
        }};

    const getDepartmentById = async (req, res) => {
        try {
            const department = await Department.findById(req.params.id);
            if(!department) 
                {return res.status(404).json({error: "NOT FOUND"});}
                res.status(200).json(department);
        } catch(error) {
            res.status(500).json({message: error.message});
        }};

    const updateDepartment = async (req, res) => {
        try {
            const department = await Department.findByIdAndUpdate(req.params.id, req.body, { returnDocument: "after" })
            if(!department) 
                {return res.status(400).json({ error: "NOT FOUND" });}
            res.status(200).json(department);
        } catch(error) {
            res.status(500).json({message: error.message});
        }};

    const deleteDepartment = async (req, res) => {
        try {
        const department = await Department.findByIdAndDelete(req.params.id)
        if(!department) 
            {return res.status(404).json({error: "INVALID COMMAND"});}
            res.status(200).json({ message: "DELETE SUCCESSFUL" });
        } catch(error) {
            res.status(500).json({ message: error.message});
        }};

        module.exports = { createDepartment, getAllDepartment, getDepartmentById, updateDepartment, deleteDepartment };