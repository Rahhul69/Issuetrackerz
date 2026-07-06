const express = require('express');
const Issue = require('../models/Issue');
const router = express.Router();


router.post('/', async (req, res) => {
    try {
        const issue = new Issue(req.body);
        await issue.save();
        res.status(201).json(issue);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


router.get('/', async (req, res) => {
    try {
        const issues = await Issue.find();
        res.json(issues);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


router.put('/:id', async (req, res) => {
    try {
        const updatedIssue = await Issue.findByIdAndUpdate(
            req.params.id, 
            { status: req.body.status }, 
            { new: true } 
        );
        if (!updatedIssue) return res.status(404).json({ message: "Issue not found" });
        res.json(updatedIssue);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deletedIssue = await Issue.findByIdAndDelete(req.params.id);
        if (!deletedIssue) return res.status(404).json({ message: "Issue not found" });
        res.json({ message: "Issue deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;