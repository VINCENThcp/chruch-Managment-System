const express = require('express');
const router = express.Router();
const protect = require("../middleware/adminMiddleware");
const { createDepartment,
    getAllDepartment,
    getDepartmentById,
    updateDepartment,
    deleteDepartment} = require("../controller/departmentController");

    router.post('/', protect, createDepartment);
    router.get('/', getAllDepartment);
    router.get('/:id', getDepartmentById);
    router.put('/:id', protect, updateDepartment);
    router.delete('/:id', protect, deleteDepartment);

    module.exports = (router);