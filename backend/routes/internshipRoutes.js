
const express = require("express");
const router = express.Router();

const Internship = require("../models/Internship");

// 1. Get all internship applications
router.get("/", async (req, res) => {
    try {
        const internships = await Internship.find().sort({ createdAt: -1 });
        res.status(200).json(internships);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch internships" });
    }
});

// 2. Add a new internship application
router.post("/", async (req, res) => {
    try {
        const internship = new Internship(req.body);
        const savedInternship = await internship.save();

        res.status(201).json(savedInternship);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 3. Update an internship application
router.put("/:id", async (req, res) => {
    try {
        const updatedInternship = await Internship.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedInternship) {
            return res.status(404).json({ message: "Internship not found" });
        }

        res.status(200).json(updatedInternship);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 4. Delete an internship application
router.delete("/:id", async (req, res) => {
    try {
        const deletedInternship = await Internship.findByIdAndDelete(req.params.id);

        if (!deletedInternship) {
            return res.status(404).json({ message: "Internship not found" });
        }

        res.status(200).json({ message: "Internship deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
