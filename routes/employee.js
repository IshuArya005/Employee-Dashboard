const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const router = express.Router();

const Employee = require("../models/Employee");
const auth = require("../middleware/auth");

const uploadDir = path.join(__dirname, "../public/uploads");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const safeName = `${Date.now()}-${file.fieldname}${ext}`;
        cb(null, safeName);
    }
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowed = ["image/png", "image/jpeg", "image/jpg", "image/gif"];
        cb(null, allowed.includes(file.mimetype));
    }
});

// Create
router.post("/", auth, upload.single("image"), async (req, res) => {
    try {
        const { name, role, salary } = req.body;
        console.log('Create employee request', {
            body: req.body,
            file: req.file ? req.file.filename : null,
            authHeader: req.headers.authorization
        });

        if (!name || !role || !salary) {
            return res.status(400).json({ error: 'Name, role, and salary are required' });
        }

        const emp = new Employee({
            name,
            role,
            salary: Number(salary)
        });

        if (req.file) {
            emp.image = `/uploads/${req.file.filename}`;
        }

        await emp.save();
        res.json(emp);
    } catch (error) {
        console.error('Error creating employee:', error);
        res.status(500).json({ error: error.message || 'Server error while adding employee' });
    }
});

// Read
router.get("/", auth, async (req, res) => {
    const data = await Employee.find().sort({ createdAt: -1 });
    res.json(data);
});

// Update
router.put("/:id", auth, async (req, res) => {
    const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(emp);
});

// Delete
router.delete("/:id", auth, async (req, res) => {
    await Employee.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

module.exports = router;