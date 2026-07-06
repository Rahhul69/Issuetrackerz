import React, { useState, useEffect } from "react";
import axios from "axios";

function IssueList() {
    const [issues, setIssues] = useState([]);

    const fetchIssues = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/issues');
            setIssues(res.data);
        } catch (error) {
            alert("Error Fetching Issues");
            console.error(error);
        }
    };

    const deleteIssue = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/issues/${id}`);
            setIssues(prevIssues => prevIssues.filter(issue => issue._id !== id));
            alert("Issue Deleted");
        } catch (error) {
            alert("Error Deleting Issue");
            console.error(error);
        }
    };

    const updateStatus = async (id, newStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/issues/${id}`, { status: newStatus });
            setIssues(prevIssues => prevIssues.map(issue => issue._id === id ? { ...issue, status: newStatus } : issue));
        } catch (error) {
            alert("Error Updating Issue status");
            console.error(error);
        }
    };

    useEffect(() => {
        fetchIssues();

        const handleIssueCreated = () => fetchIssues();
        window.addEventListener('issueCreated', handleIssueCreated);
        
        return () => window.removeEventListener('issueCreated', handleIssueCreated);
    }, []);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px' }}>
            <h2>Issue List</h2>
            {issues.length === 0 ? (
                <p>No issues reported yet.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%', maxWidth: '400px' }}>
                    {issues.map((issue) => (
                        <div key={issue._id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
                            <p><strong>Issue Name: </strong>{issue.title}</p>
                            <p><strong>Issue Description:</strong> {issue.description}</p>
                            <p><strong>Issue Owner:</strong> {issue.ownerName}</p>
                            <p><strong>Issue Due Date:</strong> {issue.dueDate}</p>
                            <p><strong>Issue Priority:</strong> {issue.priority}</p>
                            
                            
                        
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default IssueList;   