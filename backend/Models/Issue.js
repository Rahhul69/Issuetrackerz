const mongoose = require('mongoose');

const IssueSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    ownerName: { type: String, required: true }, 
    priority: { type: String, default: 'Low' },   
    dueDate: { type: String }  
}); 

module.exports = mongoose.model('Issue', IssueSchema);