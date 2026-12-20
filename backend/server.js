
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const Assignment = require('./models/Assignment');

const app = express();

app.use(cors());
app.use(express.json());

// Test API
app.get('/', (req, res) => {
    res.send('Student Assignment Management API is running!');
});

// GET: Retrieve all assignments
app.get('/api/assignments', async (req, res) => {
    try {
        const assignments = await Assignment.find();
        res.json(assignments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Create a new assignment
app.post('/api/assignments', async (req, res) => {
    try {
        const assignment = new Assignment(req.body);
        const savedAssignment = await assignment.save();

        res.status(201).json(savedAssignment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Delete an assignment
app.delete('/api/assignments/:id', async (req, res) => {
    try {
        const deletedAssignment =
            await Assignment.findByIdAndDelete(req.params.id);

        if (!deletedAssignment) {
            return res.status(404).json({
                message: 'Assignment not found'
            });
        }

        res.json({
            message: 'Assignment deleted successfully'
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Connect MongoDB and start server
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB connected successfully!');

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
}

startServer();
