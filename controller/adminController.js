const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Admin = require("../models/Admin");

const registerAdmin = async (req, res) => {
    try {
     const { email, password } = req.body
        if(!email || !password) 
         {return res.status(400).json({error: "EMAIL AND PASSWORD ARE REQUIRED"});}

     const existingAdmin = await Admin.findOne({ email });
        if(existingAdmin) 
         {return res.status(400).json({error: "This email already exist"});}

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await Admin.create({email, password: hashedPassword});
        res.status(201).json({success: "GOOD TO GO, GOOD TO GO"});
} catch(error) {
    res.status(500).json({message: error.message});
}};

const loginAdmin = async (req, res) => {
    try {
        const { email, password} = req.body
       
        const admin = await Admin.findOne({ email });
        if(!admin) 
            { return res.status(401).json({ message: "Invalid email or password" }); }

        const isMatch = await bcrypt.compare(password, admin.password);
        if(!isMatch) 
            { return res.status(401).json({ message: "Invalid email or password" }); }
        const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '1d'});
            res.json({ message: "login successful", token});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }};

    module.exports = { registerAdmin, loginAdmin };