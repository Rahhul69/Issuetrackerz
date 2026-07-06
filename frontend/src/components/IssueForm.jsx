import React, { useState } from 'react';
import axios from 'axios';

function IssueForm() {
    const [form, setForm] = useState({
        title: '',
        description: '',
        ownerName: '',
        dueDate: '',
        priority: 'Low'
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/issues', form);
            alert("Issue Created Successfully!");
            setForm({ title: '', description: '', ownerName: '', dueDate: '', priority: 'Low' });
            window.dispatchEvent(new Event('issueCreated'));
        } catch (error) {
            alert('Error creating Issue');
            console.error(error);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', margin: '20px auto', maxWidth: '400px' }}>
            <h2>Issue Form</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
                <label>Issue Title:</label>
                <input type="text" name="title" value={form.title} onChange={handleChange} required />

                <label>Issue Description:</label>
                <textarea name="description" value={form.description} onChange={handleChange} required />

                <label>Owner Name:</label>
                <input type="text" name="ownerName" value={form.ownerName} onChange={handleChange} required />

                <label>Due Date:</label>
                <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} required />

                <label>Priority:</label>
                <select name="priority" value={form.priority} onChange={handleChange}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>Create Issue</button>
            </form>
        </div>
    );
}

export default IssueForm;   